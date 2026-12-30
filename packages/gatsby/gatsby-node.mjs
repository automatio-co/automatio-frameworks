import { Automatio } from "automatio";

export const pluginOptionsSchema = ({ Joi }) =>
  Joi.object({
    apiKey: Joi.string().description("Automatio API key. Default: AUTOMATIO_API_KEY."),
    urls: Joi.array().items(Joi.string().uri()).default([]).description("Pages to read."),
    queries: Joi.array().items(Joi.string()).default([]).description("Web searches to run."),
  });

export const createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type AutomatioPage implements Node { url: String!, title: String!, markdown: String! }
    type AutomatioResult implements Node { query: String!, position: Int!, title: String!, url: String!, description: String }
  `);
};

export async function sourceNodes(
  { actions, createNodeId, createContentDigest, reporter },
  { apiKey, urls = [], queries = [], client } = {}
) {
  const automatio = client ?? new Automatio({ apiKey });
  const create = (type, id, fields, content) =>
    actions.createNode({
      ...fields,
      id: createNodeId(`${type}-${id}`),
      internal: { type, contentDigest: createContentDigest(fields), ...(content && { content, mediaType: "text/markdown" }) },
    });
  try {
    for (const url of urls) {
      const page = await automatio.readPage(url);
      create("AutomatioPage", url, { url, title: page.title ?? url, markdown: page.content }, page.content);
    }
    for (const query of queries) {
      const results = await automatio.search({ query });
      results.forEach(({ title, url, description }, index) =>
        create("AutomatioResult", `${query}-${url}`, { query, position: index + 1, title, url, description: description ?? null })
      );
    }
  } catch (error) {
    reporter.panic(`gatsby-source-automatio: ${error.message}`);
  }
}
