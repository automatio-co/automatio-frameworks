import type { Automatio } from "automatio";
import type { MiddlewareHandler } from "hono";

export declare function automatio(options?: { apiKey?: string; fetch?: typeof globalThis.fetch }): MiddlewareHandler<{
  Variables: { automatio: Automatio };
}>;
