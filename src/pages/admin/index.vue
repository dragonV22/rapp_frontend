<script setup lang="ts">
import { documentsData } from "~/mockup/document";
import { documentHeaders } from "~/config";

import { ref } from "vue";
import { VDataTableHeaders } from "vuetify/components";
// Define reactive properties
const page = ref(1);
const itemsPerPage = 5;
// Computed property for page count
const pageCount = computed(() => {
  return Math.ceil(documentsData.length / itemsPerPage);
});
</script>
<template>
  <v-main>
    <v-sheet color="grey-lighten-5" height="100vh">
      <h2 class="text-h4 my-6 text-center">Document Management</h2>
      <VDataTable
        :header-color="red"
        v-model:page="page"
        :headers="documentHeaders"
        :items="documentsData"
        :items-per-page="itemsPerPage"
        item-value="id"
        class="text-no-wrap text-h6"
      >
        <template #header.id>
          <div class="text-h6 text-capitalize">ID</div>
        </template>
        <template #header.title>
          <div class="text-h6 text-capitalize">Title</div>
        </template>
        <template #header.type>
          <div class="text-h6 text-capitalize">Type</div>
        </template>
        <template #header.size>
          <div class="text-h6 text-capitalize">Size</div>
        </template>

        <template v-slot:bottom>
          <div class="text-center pt-2">
            <v-pagination v-model="page" :length="pageCount"></v-pagination>
          </div>
        </template>
      </VDataTable>
    </v-sheet>
  </v-main>
</template>
