<script setup lang="ts">
import { ref } from "vue";

const chartOptions = ref({
  chart: {
    id: "document-type",
  },
  plotOptions: {
    bar: {
      borderRadius: 10,
      borderRadiusApplication: "around",
    },
  },
  xaxis: {
    categories: ["PDF", "DOCX", "XLSX", "PPTX", "MD", "CSV", "DOC"],
    title: {
      text: "Types of Documents",
      style: {
        color: "#7c97bb",
        fontSize: "1rem",
      },
    },
  },
  yaxis: {
    title: {
      text: "Number of Documents",
      style: {
        color: "#7c97bb",
        fontSize: "1rem",
      },
    },
    fill: {
      opacity: 1,
    },
    legend: {
      position: "top",
      horizontalAlign: "left",
      offsetX: 40,
    },
  },
});

const chartSeries = ref([
  {
    name: "document-stats",
    data: [30, 40, 45, 50, 49, 60, 70],
  },
]);

</script>
<template>
  <VCard>
    <VCardText>
      <h4 class="text-h5">Document Type Distribution</h4>
      <ClientOnly>
        <apexchart
          type="bar"
          :key="chartOptions"
          height="400"
          width="50%"
          :options="chartOptions"
          :series="chartSeries"
        ></apexchart>
      </ClientOnly>
    </VCardText>
  </VCard>
</template>
