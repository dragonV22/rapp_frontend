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

// Dummy data fetching function for activity data (replace with real API call)
const fetchDailyActivityData = (year: number, month: number) => {
  const days = getDaysInMonth(year, month);
  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    logins: Math.floor(Math.random() * 50) + 10,
    searches: Math.floor(Math.random() * 80) + 20,
    questions: Math.floor(Math.random() * 40) + 5,
    likes: Math.floor(Math.random() * 100) + 15,
    bats: Math.floor(Math.random() * 20) + 2,
  }));
};

// Define reactive chart data for each activity metric
const loginsChartData = ref<{
  series: { name: string; data: number[] }[];
  options: ApexOptions;
}>({ series: [], options: {} });
const searchesChartData = ref<{
  series: { name: string; data: number[] }[];
  options: ApexOptions;
}>({ series: [], options: {} });
const questionsChartData = ref<{
  series: { name: string; data: number[] }[];
  options: ApexOptions;
}>({ series: [], options: {} });
const likesChartData = ref<{
  series: { name: string; data: number[] }[];
  options: ApexOptions;
}>({ series: [], options: {} });
const batsChartData = ref<{
  series: { name: string; data: number[] }[];
  options: ApexOptions;
}>({ series: [], options: {} });

const updateActivityCharts = () => {
  const data = fetchDailyActivityData(props.year, props.month);
  const days = data.map((item) => `${item.day}`);

  // Logins Chart
  loginsChartData.value.series = [
    { name: "Logins", data: data.map((item) => item.logins) },
  ];
  loginsChartData.value.options = {
    chart: { type: "bar" },
    plotOptions: {
      bar: {
        borderRadius: 5,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: { categories: days, title: { text: "Day of the Month" } },
    yaxis: { title: { text: "Logins Count" } },
    title: { text: `Logins for ${props.year}-${props.month}` },
  };

  // Searches Chart
  searchesChartData.value.series = [
    { name: "Searches", data: data.map((item) => item.searches) },
  ];
  searchesChartData.value.options = {
    chart: { type: "bar" },
    plotOptions: {
      bar: {
        borderRadius: 5,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: { categories: days, title: { text: "Day of the Month" } },
    yaxis: { title: { text: "Searches Count" } },
    title: { text: `Searches for ${props.year}-${props.month}` },
  };

  // Questions Chart
  questionsChartData.value.series = [
    { name: "Questions", data: data.map((item) => item.questions) },
  ];
  questionsChartData.value.options = {
    chart: { type: "bar" },
    plotOptions: {
      bar: {
        borderRadius: 5,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: { categories: days, title: { text: "Day of the Month" } },
    yaxis: { title: { text: "Questions Count" } },
    title: { text: `Questions for ${props.year}-${props.month}` },
  };

  // Likes Chart
  likesChartData.value.series = [
    { name: "Likes", data: data.map((item) => item.likes) },
  ];
  likesChartData.value.options = {
    chart: { type: "bar" },
    plotOptions: {
      bar: {
        borderRadius: 5,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: { categories: days, title: { text: "Day of the Month" } },
    yaxis: { title: { text: "Likes" } },
    title: { text: `Likes for ${props.year}-${props.month}` },
  };

  // Bats Chart
  batsChartData.value.series = [
    { name: "Bats", data: data.map((item) => item.bats) },
  ];
  batsChartData.value.options = {
    chart: { type: "bar" },
    plotOptions: {
      bar: {
        borderRadius: 5,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: { categories: days, title: { text: "Day of the Month" } },
    yaxis: { title: { text: "Bads" } },
    title: { text: `Bads for ${props.year}-${props.month}` },
  };
};

// Watch for changes in year and month to update all charts
watch([() => props.year, () => props.month], updateActivityCharts, {
  immediate: true,
});

onMounted(updateActivityCharts);
</script>

<template>
  <v-row>
    <v-col md="6" sm="12" cols="12">
      <ApexCharts
        v-if="loginsChartData.series.length"
        type="bar"
        :options="loginsChartData.options"
        :series="loginsChartData.series"
        width="100%"
        height="360px"
      />
      <div v-else>
        <p>No data available for Logins.</p>
      </div>
    </v-col>

    <v-col md="6" sm="12" cols="12">
      <ApexCharts
        v-if="searchesChartData.series.length"
        type="bar"
        :options="searchesChartData.options"
        :series="searchesChartData.series"
        width="100%"
        height="360px"
      />
      <div v-else>
        <p>No data available for Searches.</p>
      </div>
    </v-col>

    <v-col md="6" sm="12" cols="12">
      <ApexCharts
        v-if="questionsChartData.series.length"
        type="bar"
        :options="questionsChartData.options"
        :series="questionsChartData.series"
        width="100%"
        height="360px"
      />
      <div v-else>
        <p>No data available for Questions.</p>
      </div>
    </v-col>

    <v-col md="6" sm="12" cols="12">
      <ApexCharts
        v-if="likesChartData.series.length"
        type="bar"
        :options="likesChartData.options"
        :series="likesChartData.series"
        width="100%"
        height="360px"
      />
      <div v-else>
        <p>No data available for Likes.</p>
      </div>
    </v-col>

    <v-col md="6" sm="12" cols="12">
      <ApexCharts
        v-if="batsChartData.series.length"
        type="bar"
        :options="batsChartData.options"
        :series="batsChartData.series"
        width="100%"
        height="360px"
      />
      <div v-else>
        <p>No data available for Bats.</p>
      </div>
    </v-col>
  </v-row>
</template>
