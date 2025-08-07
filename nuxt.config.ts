import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css", "primeicons/primeicons.css"],
  modules: ["@pinia/nuxt", "@primevue/nuxt-module"],
  primevue: {
    importTheme: { from: "~/assets/css/myPreset.ts" },
    options: {
      ripple: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
