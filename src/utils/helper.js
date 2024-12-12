import { useAuthStore } from "../stores/auth";
import { useUserStore } from "../stores/user";
const getAccessToken = () => {
  const userStore = useUserStore();
  return userStore.user.access_token;
};

export const getDefaultConversationData = () => {
  const { $i18n } = useNuxtApp();
  return {
    id: null,
    topic: null,
    assistant_model: null,
    messages: [],
    loadingMessages: false,
  };
};

export const addConversation = (conversation) => {
  const conversations = useConversations();
  conversations.value = [conversation, ...conversations.value];
};

export const genTitle = async (conversationId) => {
  const { $i18n, $settings } = useNuxtApp();
  const openaiApiKey = useApiKey();
  const { data, error } = await useAuthFetch(
    "http://localhost:8000/api/gen_title/",
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAccessToken()}`,
      },
      body: {
        conversationId: conversationId,
        prompt: $i18n.t("genTitlePrompt"),
        openaiApiKey:
          $settings.open_api_key_setting === "True" ? openaiApiKey.value : null,
      },
    }
  );
  if (!error.value) {
    const conversations = useConversations();
    let index = conversations.value.findIndex(
      (item) => item.id === conversationId
    );
    if (index === -1) {
      index = 0;
    }
    conversations.value[index].topic = data.value.title;
    return data.value.title;
  }
  return null;
};

export const fetchUser = async () => {
  return useMyFetch("http://localhost:8000/api/account/user/");
};

export const setUser = (userData) => {
  const user = useUser();
  user.value = userData;
};

export const logout = () => {
  const user = useUser();
  user.value = null;
  return navigateTo("/account/signin");
};
