import { defineConfig } from "vite";
import automatio from "vite-plugin-automatio";

export default defineConfig({ plugins: [automatio({ pages: { example: "https://example.com" } })] });
