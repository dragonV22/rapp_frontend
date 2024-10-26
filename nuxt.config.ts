// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
  srcDir: 'src/',
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_URL || 'http://localhost:8000/api/'
    }
  },
  compatibilityDate: "2024-04-03",
  devtools: {
    enabled: false,
    // timeline: {
    //   enabled: true,
    // },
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
    vue: {
      customElement: true,
      template: {
        transformAssetUrls,
      },
    },
    vueJsx: {
      mergeProps: true
    }
  },
  modules: ["@nuxtjs/i18n", "@nuxtjs/color-mode", "@pinia/nuxt", "pinia-plugin-persistedstate/nuxt"],
  hooks: {
    'vite:extendConfig': (config) => {
      config.plugins!.push(vuetify())
    },
  },
  build: {
    transpile: ["vuetify"],
  },
  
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