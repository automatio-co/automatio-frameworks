import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// The module is built and run inside Nuxt by e2e/run.sh nuxt. Here: the key stays private.
test("the key is never put into the public runtime config", async () => {
  const source = await readFile(new URL("../module.mjs", import.meta.url), "utf8");
  assert.ok(!source.includes("runtimeConfig.public"));
});
