<script setup>
const { $i18n } = useNuxtApp();
</script>
<template>
  <v-app :theme="$colorMode.value">
    <Header />
    <NavigationDrawer />
    <slot />
  </v-app>
</template>
