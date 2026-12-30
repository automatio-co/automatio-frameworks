import { Automatio } from "automatio";

const slug = (url) => url.replace(/^https?:\/\//, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase();

function loader(name, apiKey, client, fetchEntries) {
  return {
    name,
    async load({ store, parseData, generateDigest, renderMarkdown, logger }) {
      const automatio = client ?? new Automatio({ apiKey });
      // Every entry is fetched before the store is cleared, so a failed call keeps the last good content.
      const entries = await fetchEntries(automatio);
      store.clear();
      for (const { id, body, data } of entries) {
        store.set({
          id,
          data: await parseData({ id, data }),
          ...(body !== undefined && { body }),
          ...(body !== undefined && renderMarkdown && { rendered: await renderMarkdown(body) }),
          digest: generateDigest({ ...data, body }),
        });
      }
      logger.info(`${entries.length} entries from Automatio`);
    },
  };
}

/** One entry for each address: the main text of the page as Markdown. */
export function automatioPages({ urls, apiKey, client } = {}) {
  if (!Array.isArray(urls) || urls.length === 0) {
    throw new Error("automatioPages needs `urls`, a list of page addresses.");
  }
  return loader("automatio-pages", apiKey, client, async (automatio) => {
    const entries = [];
    for (const url of urls) {
      const page = await automatio.readPage(url);
      entries.push({ id: slug(url), body: page.content, data: { url, title: page.title ?? url } });
    }
    return entries;
  });
}

/** One entry for each result of a web search: title, address, short description. */
export function automatioSearch({ query, country, language, apiKey, client } = {}) {
  if (!query) {
    throw new Error("automatioSearch needs `query`.");
  }
  return loader("automatio-search", apiKey, client, async (automatio) => {
    const results = await automatio.search({ query, ...(country && { country }), ...(language && { language }) });
    return results.map((result, index) => ({ id: slug(result.url), data: { ...result, position: index + 1 } }));
  });
}
