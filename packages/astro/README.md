# astro-automatio

A content loader for Astro, from [Automatio](https://automatio.ai). At build time it reads web pages as Markdown, or searches the web, and puts the result into a content collection.

```sh
npm install astro-automatio
```

```ts
// src/content.config.ts
import { defineCollection } from "astro:content";
import { automatioPages, automatioSearch } from "astro-automatio";

export const collections = {
  pages: defineCollection({ loader: automatioPages({ urls: ["https://example.com"] }) }),
  news: defineCollection({ loader: automatioSearch({ query: "static site generators", country: "us" }) }),
};
```

```astro
---
import { getCollection, render } from "astro:content";
const [page] = await getCollection("pages");
const { Content } = await render(page);
---
<h1>{page.data.title}</h1>
<Content />
```

`automatioPages` gives `data.url` and `data.title`, with the text as the body. `automatioSearch` gives `data.title`, `data.url`, `data.description` and `data.position`.

## Key

Make a key at https://automatio.ai/integrations?tab=api-keys and set it as `AUTOMATIO_API_KEY` in the environment of the build. Free to start: 1,000 credits, no card. A page read or a search costs 1 credit on each build.

The key is used on the build machine only. It is not written into the built site.

The text of a page belongs to its owner. Publish only text you have the right to publish.
