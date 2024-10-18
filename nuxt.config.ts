// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: {
    enabled: true,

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
  build: {
    transpile: ["vuetify"],
  },

  css: [
    'vuetify/styles',
    // 'material-design-icons-iconfont/dist/material-design-icons.css',
    'highlight.js/styles/panda-syntax-dark.css',
],

  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },

  modules: [
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }));
      });
    },
    "@nuxtjs/i18n",
    "@nuxtjs/color-mode",
  ],
  i18n: {
    strategy: "no_prefix",
    locales: [
      {
        code: "en",
        iso: "en-US",
        name: "English",
        file: "en-US.json",
      },
      {
        code: "jp",
        iso: "ja-JP",
        name: "日本語",
        file: "ja-JP.json",
      },
    ],
    lazy: true,
    langDir: "lang",
    defaultLocale: process.env.DEFAULT_LOCALE || "en",
  },
});