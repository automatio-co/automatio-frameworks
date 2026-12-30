import assert from "node:assert/strict";
import test from "node:test";
import { Hono } from "hono";
import { automatio } from "../index.js";

const fake = async (url, init) => {
  assert.equal(init.headers.authorization, "Bearer from-env");
  return Response.json({ success: true, data: { url, title: "T", content: "# T" } });
};

test("a handler reads a page with the key from the environment", async () => {
  process.env.AUTOMATIO_API_KEY = "from-env";
  const app = new Hono();
  app.use(automatio({ fetch: fake }));
  app.get("/", async (c) => c.text((await c.var.automatio.readPage("https://example.com")).content));
  assert.equal(await (await app.request("/")).text(), "# T");
});
