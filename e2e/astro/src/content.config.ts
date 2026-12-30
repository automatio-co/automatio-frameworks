import { defineCollection } from "astro:content";
import { automatioPages, automatioSearch } from "astro-automatio";

export const collections = {
  pages: defineCollection({ loader: automatioPages({ urls: ["https://example.com"] }) }),
  news: defineCollection({ loader: automatioSearch({ query: "example domain" }) }),
};
