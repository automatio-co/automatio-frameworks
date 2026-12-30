import type { Loader } from "astro/loaders";
import type { Automatio } from "automatio";

export declare function automatioPages(options: { urls: string[]; apiKey?: string; client?: Automatio }): Loader;
export declare function automatioSearch(options: {
  query: string;
  country?: string;
  language?: string;
  apiKey?: string;
  client?: Automatio;
}): Loader;
