import assert from "node:assert/strict";
import test from "node:test";
import automatio from "../index.js";

let reads = 0;
const client = { readPage: async (url) => { reads++; return { url, title: "Terms", content: "# Terms" }; } };

test("a named page becomes a module and is read once", async () => {
  const plugin = automatio({ pages: { terms: "https://example.com/terms" }, client });
  const id = plugin.resolveId("virtual:automatio/terms");
  assert.equal(id, "\0virtual:automatio/terms");
  const code = await plugin.load(id);
  await plugin.load(id);
  assert.match(code, /# Terms/);
  assert.equal(reads, 1);
});

test("other modules are left alone and an unknown name fails", async () => {
  const plugin = automatio({ pages: { a: "https://example.com" }, client });
  assert.equal(plugin.resolveId("./main.js"), null);
  assert.equal(await plugin.load("./main.js"), null);
  const context = { error: (message) => { throw new Error(message); } };
  await assert.rejects(plugin.load.call(context, "\0virtual:automatio/toString"), /No page named/);
});
