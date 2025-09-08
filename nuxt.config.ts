// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/eslint",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/fonts",
    "@pinia/nuxt"
  ],
  css: ["assets/css/globals.css"],
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => tag.includes("-")
    }
  }
});