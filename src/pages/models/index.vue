<script setup lang="ts">
definePageMeta({
  middleware: ["auth"],
  path: "/models/:id?",
  keepalive: true,
  layout: "default",
});

import { ref } from "vue";
import { useAssistantModelsStore } from "@/stores/models";

// Router for navigation
const router = useRouter();
const route = useRoute();

const conversation = ref(getDefaultConversationData());

const modelsStore = useAssistantModelsStore();
const models = ref<any[]>([]); // Replace with your actual data fetching logic
const goToCreate = () => {
  router.push("/models/create");
};

const userStore = useUserStore();

const { t } = useI18n();

const runtimeConfig = useRuntimeConfig();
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

const createNewConversation = () => {
  if (route.path !== "/chat/") {
    return navigateTo("/chat/?new");
  }
  conversation.value = Object.assign(getDefaultConversationData(), {
    topic: t("newConversation"),
  });
};

const navTitle = computed(() => {
  if (conversation.value && conversation.value.topic !== null) {
    return conversation.value.topic === ""
      ? t("defaultConversationTitle")
      : conversation.value.topic;
  }
  return runtimeConfig.public.appName;
});
onMounted(fetchModels);
</script>


<template>
  <NavigationDrawer />
  <v-main>
    <v-container v-if="!route.params.id">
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
    <v-container v-else>
      <v-app-bar>
        <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

        <v-toolbar-title>{{ navTitle }}</v-toolbar-title>

        <v-spacer></v-spacer>

        <v-btn
          :title="$t('newConversation')"
          icon="add"
          @click="createNewConversation"
          class="d-md-none ma-3"
        ></v-btn>
        <v-btn
          variant="outlined"
          class="text-none d-none d-md-block"
          @click="createNewConversation"
        >
          {{ $t("newConversation") }}
        </v-btn>
      </v-app-bar>
      <Conversation :conversation="conversation" />
    </v-container>
  </v-main>
</template>
