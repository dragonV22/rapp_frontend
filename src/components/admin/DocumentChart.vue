<script setup lang="ts">
import { ref } from "vue";
import VueApexCharts from "vue3-apexcharts";

const chartOptions = ref({
  chart: {
    id: "basic-bar",
  },
  xaxis: {
    categories: ["PDF", "DOCX", "XLSX", "PPTX", "MD", "CSV", "DOC"],
  },
});

const chartSeries = ref([
  {
    name: "series-1",
    data: [30, 40, 45, 50, 49, 60, 70],
  },
]);
</script>
<template>
  <VCard>
    <VCardText>
      <h4 class="text-h5">Document Type Distribution</h4>

      <VueApexCharts
        width="500"
        type="bar"
        :options="chartOptions"
        :series=chartSeries
      />
      <h6 class="text-h6 text-center">Sessions</h6>
    </VCardText>
  </VCard>
</template>
