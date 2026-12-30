import assert from "node:assert/strict";
import test from "node:test";
import { createRequire } from "node:module";

const { pageTag } = createRequire(import.meta.url)("../lib.js");

test("the tag renders the page and reads it once", async () => {
  let reads = 0;
  const client = { readPage: async () => { reads++; return { content: "# Hi" }; } };
  const hexo = { render: { render: async ({ text, engine }) => `${engine}:${text}` } };
  const tag = pageTag(hexo, client);
  assert.equal(await tag(["https://example.com"]), "markdown:# Hi");
  await tag(["https://example.com"]);
  assert.equal(reads, 1);
});

test("an address is required", async () => {
  await assert.rejects(pageTag({}, {})([]), /needs an address/);
});
