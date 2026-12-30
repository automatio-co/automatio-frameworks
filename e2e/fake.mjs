// Answers for automatio.ai when a build runs without a key (CI).
const real = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = String(input.url ?? input);
  if (!url.startsWith("https://automatio.ai/api/v1/tools/")) return real(input, init);
  const body = JSON.parse(init.body);
  const data = url.endsWith("web_read_url")
    ? { url: body.url, title: "Example Domain", content: "# Example Domain\n\nThis domain is for use in examples." }
    : { results: [{ title: "Example Domain", url: "https://example.com", description: "An example." }] };
  return new Response(JSON.stringify({ success: true, data }), { headers: { "content-type": "application/json" } });
};
