import { Automatio } from "automatio";
import { env } from "hono/adapter";

/** Puts an Automatio client on the context: `c.var.automatio`. */
export function automatio(options = {}) {
  return async (c, next) => {
    // env() reads the bindings on Workers and process.env on Node, Bun and Deno.
    const apiKey = options.apiKey ?? env(c).AUTOMATIO_API_KEY;
    c.set("automatio", new Automatio({ apiKey, fetch: options.fetch }));
    await next();
  };
}
