# hono-automatio

A Hono middleware for [Automatio](https://automatio.ai). Your handlers get a client that searches the web, reads a page as Markdown, takes a screenshot or gives an AI agent a task.

```sh
npm install hono-automatio
```

```ts
import { Hono } from "hono";
import { automatio } from "hono-automatio";

const app = new Hono();
app.use(automatio());

app.get("/read", async (c) => {
  const page = await c.var.automatio.readPage("https://example.com");
  return c.text(page.content);
});

export default app;
```

The client has `search`, `readPage`, `screenshot`, `startTask`, `getTask` and `waitForTask`. A task can take minutes: start it and read it in a later request.

Do not pass an address a visitor typed to these calls without your own check: each call spends your credits.

## Key

Make a key at https://automatio.ai/integrations?tab=api-keys and set it as `AUTOMATIO_API_KEY` on the server. Free to start: 1,000 credits, no card. Calls cost credits.
