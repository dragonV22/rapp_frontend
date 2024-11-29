// types/nuxt-i18n.d.ts
import "vue-i18n";

declare module "#app" {
  interface NuxtApp {
    $i18n: VueI18n;
  }
}

declare module "vue" {
  interface ComponentCustomProperties {
    $i18n: VueI18n;
  }
}
