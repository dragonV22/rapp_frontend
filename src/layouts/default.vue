<script setup>
const { $i18n } = useNuxtApp();
</script>
<template>
  <v-app>
    <Header />
    <slot />
  </v-app>
</template>
