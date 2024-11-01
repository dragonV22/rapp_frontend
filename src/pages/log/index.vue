<script setup lang="ts">
import { logsData } from "@/mockup/logTable";
import { ref, computed } from "vue";
import {logTableHeaders} from "@/configs/tableheaders";

// Define reactive properties
const page = ref(1);
const itemsPerPage = 5;
// Computed property for page count
const pageCount = computed(() => {
  return Math.ceil(logsData.length / itemsPerPage);
});


</script>
<template>
  <v-main>
    <v-sheet color="grey-lighten-5" height="100vh">
      <h2 class="text-h4 my-6 text-center">Log Management</h2>
      <v-data-table
        v-model:page="page"
        :headers="logTableHeaders"
        :items="logsData"
        :items-per-page="itemsPerPage"
        item-value="id"
        class="text-no-wrap text-h6 custom-background text-body-1 border-0"
        color="primary"
      >
        <template v-slot:headers="{ columns }">
          <tr class="bg-blue font-weight-bold">
            <template v-for="column in columns" :key="column.key">
              <td>
                <div class="text-subtitle-1 font-weight-bold">
                  {{ column.title }}
                </div>
              </td>
            </template>
          </tr>
        </template>
        <template v-slot:bottom>
          <div class="text-center pt-2">
            <v-pagination v-model="page" :length="pageCount"></v-pagination>
          </div>
        </template>
      </v-data-table>
    </v-sheet>
  </v-main>
</template>
