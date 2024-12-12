<script setup lang="ts">
definePageMeta({
  middleware: ["auth"],
  keepalive: true,
  layout: "default",
});

import { ref } from "vue";
import { useAssistantModelsStore } from "@/stores/models";
import { AssistantModel } from "@/types/assistantModel";

const { t } = useI18n();
// Router for navigation
const router = useRouter();
const route = useRoute();

const conversation = ref(getDefaultConversationData());
const currentModel = ref<AssistantModel>(null);
const goToCreate = () => {
  router.push("/models/create");
};

const drawer = useDrawer();
const loadAssistantModel = async () => {
  const { data, error } = await useLoadAssistantModel(String(route.params.modelId));
  if (data) {
    currentModel.value = data;
  }else {
    console.error("Error fetching a model:", error);
    alert("Failed to fetch a model. Please try again.");
  }
};

onMounted(loadAssistantModel);
</script>


<template>
  <NavigationDrawer />
  <v-main>

    <v-container>
      <v-app-bar>
        <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
        <v-toolbar-title>{{ currentModel?.name || "ChatGPT" }}</v-toolbar-title>
        <v-spacer></v-spacer>
      </v-app-bar>
      <Conversation :conversation="conversation" />
    </v-container>
  </v-main>
</template>
