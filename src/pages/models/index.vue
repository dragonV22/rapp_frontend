<script setup lang="ts">
definePageMeta({
  middleware: ["auth"],
  keepalive: true,
  layout: "default",
});

import { ref } from "vue";
import { useAssistantModelsStore } from "@/stores/models";

const { t } = useI18n();
// Router for navigation
const router = useRouter();
const route = useRoute();

const conversation = ref(getDefaultConversationData());

const models = ref<any[]>([]); // Replace with your actual data fetching logic
const goToCreate = () => {
  router.push("/models/create");
};

const drawer = useDrawer();

// Fetch models from the API
const fetchModels = async () => {
  try {
    const { data, error } = await useGetAssistantModel();
    if (data) {
      models.value = data;
    } else {
      console.error("Error fetching models:", error);
      alert("Failed to fetch models. Please try again.");
    }
  } catch (error) {
    console.error("Error fetching models:", error);
    alert("Failed to fetch models. Please try again.");
  }
};

onMounted(fetchModels);
</script>


<template>
  <NavigationDrawer />
  <v-main>
    <v-container>
      <v-row>
        <v-col cols="12">
          <v-btn color="primary" @click="goToCreate">Create Model</v-btn>
        </v-col>
      </v-row>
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
