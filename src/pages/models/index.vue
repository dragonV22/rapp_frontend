<script setup lang="ts">
definePageMeta({
  middleware: ["auth"],
  path: "/:id?",
  keepalive: true,
  layout: "default",
});

import { ref } from "vue";
import { useModelsStore } from "@/stores/models";

const modelsStore = useModelsStore();
const models = ref(modelsStore.models || []); // Replace with your actual data fetching logic


</script>

<template>
  <v-main>
    <v-container>
      <v-row>
        <v-col
          v-for="model in models"
          :key="model.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <v-card>
            <v-card-title>{{ model.name }}</v-card-title>
            <v-card-actions>
              <v-btn variant="text"></v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>
