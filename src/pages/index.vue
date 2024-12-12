<script setup>
definePageMeta({
  middleware: ["auth"],
  path: "/chat/:chatId?",
  keepalive: true,
  layout: "default",
});

import { useUserStore } from "../stores/user";
const userStore = useUserStore();
const token = userStore.user.access_token;

const { $i18n } = useNuxtApp();
const runtimeConfig = useRuntimeConfig();
const appConfig = useAppConfig();
const drawer = useDrawer();
const route = useRoute();
const conversation = ref(getDefaultConversationData());

const loadConversation = async () => {
  const { data, error } = await useLoadConversation(route.params.chatId);
  if (!error) {
    conversation.value = Object.assign(conversation.value, data);
  }
};

const loadMessage = async () => {
  const { data, error } = await useLoadMessage(route.params.chatId);
  if (!error) {
    conversation.value.messages = data;
    conversation.value.id = route.params.chatId;
    console.log("MODEL ID", route.params.modelId, conversation.value.assistant_model);
    if (conversation.value.assistant_model) {
      navigateTo(`/models/${conversation.value.assistant_model}/chat/${route.params.chatId}?`);
    }else{
      conversation.value.assistant_model = null;
    }
  }
};

const createNewConversation = () => {
  if (route.path !== "/chat/") {
    return navigateTo("/chat/?new");
  }
  conversation.value = Object.assign(getDefaultConversationData(), {
    topic: $i18n.t("newConversation"),
  });
};

onMounted(async () => {
  if (route.params.chatId) {
    conversation.value.loadingMessages = true;
    await loadConversation();
    await loadMessage();
    // await useLoadConversation(route.params.chatId)
    conversation.value.loadingMessages = false;
  }
});

const navTitle = computed(() => {
  if (conversation.value && conversation.value.topic !== null) {
    return conversation.value.topic === ""
      ? $i18n.t("defaultConversationTitle")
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
  <NavigationDrawer/>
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

  <v-main>
    <Welcome v-if="!route.params.chatId && conversation.messages.length === 0" />
    <Conversation :conversation="conversation" />
  </v-main>
</template>
