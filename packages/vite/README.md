# vite-plugin-automatio

A Vite plugin from [Automatio](https://automatio.ai). Name some web pages in the config and import their text as Markdown. Each page is read at build time, or on first use in the dev server.

```sh
npm install -D vite-plugin-automatio
```

```js
// vite.config.js
import { defineConfig } from "vite";
import automatio from "vite-plugin-automatio";

export default defineConfig({
  plugins: [automatio({ pages: { terms: "https://example.com/terms" } })],
});
```

```js
import terms from "virtual:automatio/terms";
console.log(terms.title, terms.markdown);
```

For TypeScript add `"vite-plugin-automatio/client"` to `compilerOptions.types`.

## Key

Make a key at https://automatio.ai/integrations?tab=api-keys and set it as `AUTOMATIO_API_KEY` in the environment of the build. Free to start: 1,000 credits, no card. A page read or a search costs 1 credit on each build.

The key is used on the build machine only. It is not written into the bundle.

The text of a page belongs to its owner. Publish only text you have the right to publish.
