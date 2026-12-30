"use strict";

// The client is an ES module. Hexo runs plugins in a context without dynamic import, so it is
// loaded with require(), which Node 20.19 and 22.12 can do.
const { Automatio } = require("automatio");

/** The tag `{% automatio_page <address> %}`: the main text of that page, rendered from Markdown. */
exports.pageTag = (hexo, client) => {
  const reads = new Map();
  let api = client;
  return async (args) => {
    const url = args[0];
    if (!url) {
      throw new Error("automatio_page needs an address: {% automatio_page https://example.com %}");
    }
    if (!reads.has(url)) {
      api ??= new Automatio();
      const read = api.readPage(url);
      reads.set(url, read);
      read.catch(() => reads.delete(url));
    }
    const page = await reads.get(url);
    return hexo.render.render({ text: page.content, engine: "markdown" });
  };
};
