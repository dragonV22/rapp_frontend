<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import ApexCharts from "vue3-apexcharts";
import type { ApexOptions } from "apexcharts";
import { defineProps } from "vue";

const props = defineProps<{
  year: number;
  month: number;
}>();

// Helper function to calculate the number of days in a given month/year
const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month, 0).getDate(); // Adjust month for JS Date (0-indexed)
};

// Dummy data fetching function for fee chart (replace with real API call)
const fetchFeeChartData = (year: number, month: number) => {
  const days = getDaysInMonth(year, month);
  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    cost: (Math.floor(Math.random() * 100) + 20) / 100.0,
  }));
};

// Dummy data fetching function for token usage chart (replace with real API call)
const fetchTokenUsageData = (year: number, month: number) => {
  const days = getDaysInMonth(year, month);
  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    tokens: Math.floor(Math.random() * 500) + 100,
  }));
};

// Chart data and options for fee chart
const feeChartData = ref<{
  series: { name: string; data: number[] }[];
  options: ApexOptions;
}>({
  series: [],
  options: {},
});

// Chart data and options for token usage chart
const tokenUsageChartData = ref<{
  series: { name: string; data: number[] }[];
  options: ApexOptions;
}>({
  series: [],
  options: {},
});

const updateFeeChart = () => {
  const data = fetchFeeChartData(props.year, props.month);
  feeChartData.value.series = [
    {
      name: "Cost",
      data: data.map((item) => item.cost),
    },
  ];
  feeChartData.value.options = {
    chart: {
      type: "bar",
    },
    plotOptions: {
      bar: {
        borderRadius: 5,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: data.map((item) => `${item.day}`),title: { text: "Day of the Month" }
    },
    title: {
      text: `API Fee for ${props.year}-${props.month}`,
    },
  };
};

const updateTokenUsageChart = () => {
  const data = fetchTokenUsageData(props.year, props.month);
  tokenUsageChartData.value.series = [
    {
      name: "Token Usage",
      data: data.map((item) => item.tokens),
    },
  ];
  tokenUsageChartData.value.options = {
    chart: {
      type: "bar",
    },
    plotOptions: {
      bar: {
        borderRadius: 5,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: data.map((item) => `${item.day}`),title: { text: "Day of the Month" }
    },
    title: {
      text: `Token Usage for ${props.year}-${props.month}`,
    },
  };
};

watch([() => props.year, () => props.month], () => {
  updateFeeChart();
  updateTokenUsageChart();
}, { immediate: true });

onMounted(() => {
  updateFeeChart();
  updateTokenUsageChart();
});
</script>

<template>
  <v-row>
    <v-col md="6" sm="12" cols="12">
      <ApexCharts
        v-if="feeChartData.series.length"
        type="bar"
        :options="feeChartData.options"
        :series="feeChartData.series"
        width="100%"
        height="360px"
      />
      <div v-else>
        <p>No data available for the selected month.</p>
      </div>
    </v-col>

    <v-col md="6" sm="12" cols="12">
      <ApexCharts
        v-if="tokenUsageChartData.series.length"
        type="bar"
        :options="tokenUsageChartData.options"
        :series="tokenUsageChartData.series"
        width="100%"
        height="360px"
      />
      <div v-else>
        <p>No data available for the selected month.</p>
      </div>
    </v-col>
  </v-row>
</template>
