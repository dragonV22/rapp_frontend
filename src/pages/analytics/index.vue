<script setup lang="ts">
import { ref } from "vue";

// Toggle state (true for "Cost", false for "Activity")
const selected = ref(false);

// State for year and month selection
const selectedYear = ref(new Date().getFullYear());
const selectedMonth = ref(new Date().getMonth() + 1); // Default to current month

// Month names array for display
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Function to go to the previous month
const previousMonth = () => {
  if (selectedMonth.value === 1) {
    selectedMonth.value = 12;
    selectedYear.value -= 1;
  } else {
    selectedMonth.value -= 1;
  }
};

// Function to go to the next month
const nextMonth = () => {
  if (selectedMonth.value === 12) {
    selectedMonth.value = 1;
    selectedYear.value += 1;
  } else {
    selectedMonth.value += 1;
  }
};
</script>

<template>
  <v-main>
    <v-sheet color="grey-lighten-5" height="100vh">
      <h2 class="text-h4 py-6 text-center">Analytics</h2>
      <v-container>
        <v-row>
          <v-col cols="12" md="4" class="text-center">
            <v-card title="Total Question" color="white" class="text-h4">
              <v-card-text class="text-h4 font-weight-black text-primary">
                4564875
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4" class="text-center">
            <v-card title="Total logins" color="white" class="text-h4">
              <v-card-text class="text-h4 font-weight-black text-primary">
                654
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" md="4" class="text-center">
            <v-card title="Total Searches" color="white" class="text-h4">
              <v-card-text class="text-h4 font-weight-black text-primary">
                234
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" md="6" class="text-center">
            <v-card title="Total API Fees" color="white" class="text-h4">
              <v-card-text class="text-h4 font-weight-black text-primary">
                $ 0.00
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="6" class="text-center">
            <v-card title="Total Token Usage" color="white" class="text-h4">
              <v-card-text class="text-h4 font-weight-black text-primary">
                453456
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" md="6" class="text-center">
            <v-card title="Total Likes" color="white" class="text-h4">
              <v-card-text class="text-h4 font-weight-black text-primary">
                904
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="6" class="text-center">
            <v-card title="Total number of bats" color="white" class="text-h4">
              <v-card-text class="text-h4 font-weight-black text-primary">
                24564
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>

      <!-- Toggle for Cost and Activity -->
      <v-container>
        <v-row justify="space-between" align="center">
          <v-col sm="6" >
            <v-btn-toggle v-model="selected" color="primary">
              <v-btn :value="true" class="w-50">Cost</v-btn>
              <v-btn :value="false" class="w-50">Activity</v-btn>
            </v-btn-toggle>
          </v-col>
          <v-col sm="6">
            <v-row class="text-center" align="center">
              <v-btn icon="" @click="previousMonth" color="white" class="mr-4">
                <v-icon icon="mdi:mdi-chevron-left"></v-icon>
              </v-btn>
              <v-btn icon="" @click="nextMonth" color="white">
                <v-icon icon="mdi:mdi-chevron-right"></v-icon>
              </v-btn>
              <div class="text-body1 mx-4">
                {{ monthNames[selectedMonth - 1] }} {{ selectedYear }}
              </div>
            </v-row>
          </v-col>
        </v-row>
      </v-container>

      <!-- Year and Month Navigation -->
      <template v-if="selected">
        <v-container>
          <AnalyticsCost :year="selectedYear" :month="selectedMonth" />
        </v-container>
      </template>

      <template v-else>
        <v-container>
          <AnalyticsActivity :year="selectedYear" :month="selectedMonth" />
        </v-container>
      </template>
    </v-sheet>
  </v-main>
</template>
