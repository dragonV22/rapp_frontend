// import this after install `@mdi/font` package
import "@mdi/font/css/materialdesignicons.css";
import 'material-design-icons-iconfont/dist/material-design-icons.css' // Ensure your project is capable of handling css files

import "vuetify/styles";
import { createVuetify } from "vuetify";
import { aliases, md } from "vuetify/iconsets/md";
// import * as components from "vuetify/components";
import { md3 } from "vuetify/blueprints";
import { VCalendar } from "vuetify/labs/components";
import { mdi } from 'vuetify/iconsets/mdi'


export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    ssr: true,
    blueprint: md3,
    icons: {
      defaultSet: "md",
      aliases,
      sets: {
        md,
        mdi,
      },
    },
    theme: {
      defaultTheme: 'light', // Ensure this matches on both server and client
      themes: {
        light: {
          colors: {
            primary: '#1976D2',
            secondary: '#424242',
            accent: '#82B1FF',
            error: '#FF5252',
            info: '#2196F3',
            success: '#4CAF50',
            warning: '#FFC107',
          },
        },
        dark: {
          colors: {
            primary: '#2196F3',
            secondary: '#424242',
            accent: '#82B1FF',
            error: '#FF5252',
            info: '#2196F3',
            success: '#4CAF50',
            warning: '#FFC107',
          },
        },
      }
    },
    // components,
    // ... your configuration
  });
  app.vueApp.use(vuetify);
});
