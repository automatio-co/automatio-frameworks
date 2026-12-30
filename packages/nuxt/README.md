# nuxt-automatio

[Automatio](https://automatio.ai) in your Nuxt server routes: search the web, read a page as Markdown, take a screenshot, or give an AI agent a task.

```sh
npx nuxi module add nuxt-automatio
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({ modules: ["nuxt-automatio"] });
```

```ts
// server/api/read.get.ts
export default defineEventHandler(async (event) => {
  return useAutomatio(event).readPage("https://example.com");
});
```

The key comes from `NUXT_AUTOMATIO_API_KEY` (runtime config, server only) or `AUTOMATIO_API_KEY`. Do not pass an address a visitor typed to these calls without your own check: each call spends your credits.

## Key

Make a key at https://automatio.ai/integrations?tab=api-keys and set it as `NUXT_AUTOMATIO_API_KEY` on the server. Free to start: 1,000 credits, no card. Calls cost credits.
