import { Automatio } from "automatio";

const PREFIX = "virtual:automatio/";

/** `pages` maps a name to an address. `import page from "virtual:automatio/<name>"` gives `{ url, title, markdown }`. */
export default function automatio({ pages, apiKey, client } = {}) {
  if (!pages || Object.keys(pages).length === 0) {
    throw new Error("vite-plugin-automatio needs `pages`, for example { pages: { pricing: 'https://example.com/pricing' } }.");
  }
  // One read for each page, also when many modules import it.
  const reads = new Map();
  let api = client;
  return {
    name: "vite-plugin-automatio",
    resolveId(id) {
      return id.startsWith(PREFIX) ? `\0${id}` : null;
    },
    async load(id) {
      if (!id.startsWith(`\0${PREFIX}`)) {
        return null;
      }
      const name = id.slice(PREFIX.length + 1);
      if (!Object.hasOwn(pages, name)) {
        this.error(`No page named "${name}" in the options of vite-plugin-automatio.`);
      }
      if (!reads.has(name)) {
        api ??= new Automatio({ apiKey });
        const read = api.readPage(pages[name]);
        reads.set(name, read);
        read.catch(() => reads.delete(name));
      }
      const page = await reads.get(name);
      const value = { url: pages[name], title: page.title ?? pages[name], markdown: page.content };
      return `export default ${JSON.stringify(value)};`;
    },
  };
}
