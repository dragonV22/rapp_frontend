<template>
  <v-app-bar color="primary">
    <v-app-bar-title>{{ $t("appBar.title") }}</v-app-bar-title>
    <v-btn href="/chat"> {{ $t("appBar.chat") }} </v-btn>
    <v-btn href="/admin">{{ $t("appBar.admin") }} </v-btn>
    <v-btn href="/log">
      {{ $t("appBar.log") }}
    </v-btn>
    <v-btn href="/analytics"> {{ $t("appBar.analytics") }} </v-btn>
  </v-app-bar>
</template>
