import { addServerImports, createResolver, defineNuxtModule } from "@nuxt/kit";

export default defineNuxtModule({
  meta: { name: "nuxt-automatio", configKey: "automatio", compatibility: { nuxt: ">=3.13.0" } },
  defaults: {},
  setup(_options, nuxt) {
    const { resolve } = createResolver(import.meta.url);
    // Private runtime config: it stays on the server. NUXT_AUTOMATIO_API_KEY fills it at run time.
    nuxt.options.runtimeConfig.automatio = { apiKey: "", ...nuxt.options.runtimeConfig.automatio };
    nuxt.options.build.transpile.push(resolve("./runtime"));
    addServerImports([{ name: "useAutomatio", from: resolve("./runtime/server.js") }]);
  },
});
