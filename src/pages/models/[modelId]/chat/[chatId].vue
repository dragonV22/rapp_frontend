<script setup lang="ts">
import { useUserStore } from "@/stores/user";
import type { AssistantModel } from "@/interfaces/model/assistant";

const userStore = useUserStore();
const token = userStore.user.access_token;
const { t } = useI18n();
const runtimeConfig = useRuntimeConfig();
const appConfig = useAppConfig();
const drawer = useDrawer();
const route = useRoute();
const conversation = ref(getDefaultConversationData());
const currentModel = ref<AssistantModel | null>(null);

const loadAssistantModel = async () => {
  const { data, error } = await useLoadAssistantModel(
    String(route.params.modelId)
  );
  if (data) {
    currentModel.value = data;
  } else {
    console.error("Error fetching a model:", error);
    alert("Failed to fetch a model. Please try again.");
  }
};

const loadConversation = async () => {
  const { data, error } = await useLoadConversation(
    String(route.params.chatId)
  );
  if (!error) {
    conversation.value = Object.assign(conversation.value, data);
  }
};

const loadMessage = async () => {
  const { data, error } = await useLoadMessage(String(route.params.chatId));
  if (!error) {
    conversation.value.messages = data;
    conversation.value.id = route.params.chatId;

    if (conversation.value.assistant_model) {
      navigateTo(
        `/models/${conversation.value.assistant_model}/chat/${route.params.chatId}?`
      );
    } else {
      conversation.value.assistant_model = null;
    }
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

onMounted(async () => {
  if (route.params.chatId) {
    conversation.value.loadingMessages = true;
    await loadConversation();
    await loadMessage();
    await loadAssistantModel();
    // await useLoadConversation(route.params.chatId)
    conversation.value.loadingMessages = false;
  }
});

const navTitle = computed(() => {
  if (conversation.value && conversation.value.topic !== null) {
    return conversation.value.topic === ""
      ? t("defaultConversationTitle")
      : conversation.value.topic;
  }
  return runtimeConfig.public.appName;
});

onActivated(async () => {
  if (route.path === "/" && route.query.new !== undefined) {
    createNewConversation();
  }
});
</script>

<template>
  <NavigationDrawer />
  <v-app-bar>
    <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

    <v-toolbar-title>{{ currentModel?.name || "ChatGPT" }}</v-toolbar-title>

    <v-spacer></v-spacer>
  </v-app-bar>

  <v-main>
    <Welcome
      v-if="!route.params.chatId && conversation.messages.length === 0"
    />
    <Conversation :conversation="conversation" />
  </v-main>
</template>
