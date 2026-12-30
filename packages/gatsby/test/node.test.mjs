import assert from "node:assert/strict";
import test from "node:test";
import { sourceNodes } from "../gatsby-node.mjs";

const client = {
  readPage: async (url) => ({ url, title: "Example", content: "# Example\n\nText." }),
  search: async () => [{ title: "One", url: "https://one.example/a" }],
};

test("pages and results become nodes", async () => {
  const nodes = [];
  await sourceNodes(
    { actions: { createNode: (n) => nodes.push(n) }, createNodeId: (s) => s, createContentDigest: JSON.stringify, reporter: {} },
    { urls: ["https://example.com"], queries: ["x"], client }
  );
  assert.deepEqual(nodes.map((n) => n.internal.type), ["AutomatioPage", "AutomatioResult"]);
  assert.equal(nodes[1].position, 1);
});

test("a refusal stops the build with its message", async () => {
  let said;
  await sourceNodes(
    { actions: {}, createNodeId: (s) => s, createContentDigest: JSON.stringify, reporter: { panic: (m) => (said = m) } },
    { urls: ["https://example.com"], client: { readPage: async () => { throw new Error("Automatio (402): no credits"); } } }
  );
  assert.match(said, /402/);
});
