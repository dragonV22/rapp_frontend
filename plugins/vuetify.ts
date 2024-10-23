// import this after install `@mdi/font` package
import "@mdi/font/css/materialdesignicons.css";
import 'material-design-icons-iconfont/dist/material-design-icons.css' // Ensure your project is capable of handling css files

import "vuetify/styles";
import { createVuetify } from "vuetify";
import { aliases, md } from "vuetify/iconsets/md";
// import * as components from "vuetify/components";
import { md3 } from "vuetify/blueprints";

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    ssr: true,
    blueprint: md3,
    icons: {
      defaultSet: "md",
      aliases,
      sets: {
        md,
      },
    },
    // components,
    // ... your configuration
  });
  app.vueApp.use(vuetify);
});
