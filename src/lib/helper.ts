import { useUserStore } from "~/src/stores/user";
import type { Conversation } from "~/src/types/chat";

export const getAccessToken = () => {
  const userStore = useUserStore();
  return userStore.user.access_token;
};

export const addConversation = (conversation: Conversation) => {
  const conversations = useConversations();
  conversations.value = [conversation, ...conversations.value];
};
