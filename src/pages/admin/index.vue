<script setup lang="ts">
import PdfLogo from "@images/pdf.png";
import DocLogo from "@images/doc.png";
import XlsxLogo from "@images/Xlsx.png";
import PptxLogo from "@images/Pptx.png";
import { documentsData } from "@/mockup/document";
import {documentHeaders} from "@/configs/tableheaders";

import { ref, computed } from "vue";
// Define reactive properties
const page = ref(1);
const itemsPerPage = 5;
// Computed property for page count
const pageCount = computed(() => {
  return Math.ceil(documentsData.length / itemsPerPage);
});

const getLogo = (type: string) => {
  type = type.toUpperCase();
  switch (type) {
    case "PDF":
      return PdfLogo;
    case "DOC":
      return DocLogo;
    case "XLSX":
      return XlsxLogo;
    case "DOCX":
      return DocLogo;
    case "PPTX":
      return PptxLogo;
    default:
      return DocLogo;
  }
};
</script>
<template>
  <v-main class="bg-grey-lighten-5">
    <v-sheet height="100vh" class="ma-6">
      <h2 class="text-h4 my-6 text-center">Document Management</h2>
      <v-data-table
        v-model:page="page"
        :headers="documentHeaders"
        :items="documentsData"
        :items-per-page="itemsPerPage"
        item-value="id"
        class="text-no-wrap text-h6 custom-background text-body-1 border-0"
        color="primary"
      >
        <template v-slot:headers="{ columns }">
          <tr class="bg-blue text-subtitle-1 font-weight-bold">
            <template v-for="column in columns" :key="column.key">
              <td>
                {{ column.title }}
              </td>
            </template>
          </tr>
        </template>
        <template #item.type="{ item }">
          <v-card
            variant="text"
            rounded="sm"
            height="100%"
            class="pa-0 d-flex align-center gap-x-4"
          >
            <v-avatar>
              <v-img :src="getLogo(item.type)" width="40" height="40"></v-img>
            </v-avatar>
            <div class="text-capitalize">{{ item.type }}</div>
          </v-card>
        </template>
        <template #item.size="{ item }">
          <div>{{ item.size }}MB</div>
        </template>
        <template v-slot:bottom>
          <div class="text-center pt-2">
            <v-pagination v-model="page" :length="pageCount"></v-pagination>
          </div>
        </template>
      </v-data-table>
      <VBtn class="bg-green my-4" rounded="sm">Upload Document</VBtn>
      <AdminDocumentChart />
    </v-sheet>
  </v-main>
</template>
