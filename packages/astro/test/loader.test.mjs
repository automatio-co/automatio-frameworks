import assert from "node:assert/strict";
import test from "node:test";
import { automatioPages, automatioSearch } from "../index.js";

const client = {
  readPage: async (url) => ({ url, title: "Example", content: "# Example\n\nText." }),
  search: async () => [{ title: "One", url: "https://one.example/a" }],
};

function context() {
  const entries = new Map();
  return {
    entries,
    store: { clear: () => entries.clear(), set: (e) => entries.set(e.id, e) },
    parseData: async ({ data }) => data,
    generateDigest: (v) => JSON.stringify(v),
    renderMarkdown: async (body) => ({ html: body }),
    logger: { info() {} },
  };
}

test("pages become entries with a body", async () => {
  const c = context();
  await automatioPages({ urls: ["https://example.com/a/b"], client }).load(c);
  const entry = c.entries.get("example-com-a-b");
  assert.equal(entry.data.title, "Example");
  assert.match(entry.body, /Text/);
  assert.ok(entry.rendered);
});

test("search results become entries", async () => {
  const c = context();
  await automatioSearch({ query: "x", client }).load(c);
  assert.equal(c.entries.get("one-example-a").data.position, 1);
});

test("a failed read keeps what the store had", async () => {
  const c = context();
  c.entries.set("old", { id: "old" });
  const failing = { readPage: async () => { throw new Error("no credits"); } };
  await assert.rejects(automatioPages({ urls: ["https://example.com"], client: failing }).load(c), /no credits/);
  assert.ok(c.entries.has("old"));
});

test("missing options are refused", () => {
  assert.throws(() => automatioPages({}), /urls/);
  assert.throws(() => automatioSearch({}), /query/);
});
