import type { Plugin } from "vite";
import type { Automatio } from "automatio";

export default function automatio(options: { pages: Record<string, string>; apiKey?: string; client?: Automatio }): Plugin;
