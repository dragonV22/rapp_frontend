<script setup>
const { $i18n } = useNuxtApp();
</script>
<template>
  <v-app>
    <Header />
    <NavigationDrawer />
    <slot />
  </v-app>
</template>
