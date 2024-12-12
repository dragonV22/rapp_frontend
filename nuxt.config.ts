// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from "node:url";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
  srcDir: "src/",
  ssr:true,
  

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_URL || "http://localhost:8000/api/",
    },
  },
  compatibilityDate: "2024-10-17",
  devtools: {
    enabled: true,
  },

  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
    },
  },

  css: [
    "vuetify/styles",
    // 'material-design-icons-iconfont/dist/material-design-icons.css',
    "highlight.js/styles/panda-syntax-dark.css",
  ],

  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@layouts": fileURLToPath(new URL("./src/@layouts", import.meta.url)),
        "@images": fileURLToPath(
          new URL("./src/assets/images/", import.meta.url)
        ),
      },
    },
    build: {
      target: "esnext",
    },
    plugins: [vuetify()], // vite-plugin-vuetify
    vue: {
      template: {
        transformAssetUrls,
      },
    },
    vueJsx: {
      mergeProps: true,
    },
  },

  svgo: {
    autoImportPath: "assets/images/",
  },
  // plugins:[{src: "~/plugins/apexchart.ts", mode: 'client' }],

  build: {
    transpile: ["vuetify"],
  },

  modules: [
    "@nuxtjs/i18n",
    "@nuxtjs/color-mode",
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    "nuxt-svgo",
  ],
  i18n: {
    strategy: "no_prefix",
    locales: [
      {
        code: "en",
        language: "en-US",
        name: "English",
        file: "en.json",
      },
      {
        code: "jp",
        language: "ja-JP",
        name: "日本語",
        file: "ja.json",
      },
    ],
    lazy: true,
    langDir: "lang",
    defaultLocale: process.env.DEFAULT_LOCALE || "en",
  },
});