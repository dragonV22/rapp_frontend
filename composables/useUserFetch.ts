import type {
  Conversation,
  Message,
  ConversationListResponse,
  ConversationListParams,
} from "../types/chat";
import { useUserStore } from "../stores/user";
import { AUTH_BASE_URL, CHAT_BASE_URL } from "../settings/siteSettings";
import axios from "axios";

const getAccessToken = () => {
  const userStore = useUserStore();
  return userStore.user.access_token;
};

const onLogout = async () => {
  await useLogout();
  await navigateTo("/account/login", { replace: true });
};

type err = {
  detail: string;
};

type UseAddConversationResult = {
  error?: err | null;
  data?: Conversation | null;
};

type UseAddMessageResult = {
  error?: err | null;
  data?: Message | null;
};

const getHeaders = async () => {
  let csrfToken = useCookie("csrftoken");
  if (!csrfToken.value) {
    await useFetch(AUTH_BASE_URL + "account/csrf_cookie/", {
      credentials: "include",
    });
  }
  csrfToken = useCookie("csrftoken");
  if (!csrfToken.value) {
    throw new Error("CSRF token is missing!");
  }
  return {
    "Content-Type": "application/json",
    "X-CSRFToken": csrfToken.value,
    Authorization: `Token ${getAccessToken()}`,
  };
};

export const useGetConversations = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8000/api/chat/conversations/",
      {
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAccessToken()}`, // Ensure access_token is defined and accessible
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const useLoadConversation = async (conversationId: string) => {
  try {
    const response = await axios.get(
      `http://localhost:8000/api/chat/conversations/${conversationId}`,
      {
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAccessToken()}`,
        },
      }
    );
    // conversation.value = Object.assign(conversation.value, response.data);

    return { data: response.data, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: error };
  }
};

export const useLoadMessage = async (conversationId: string) => {
  try {
    const response = await axios.get(
      `http://localhost:8000/api/chat/messages/?conversationId=${conversationId}`,
      {
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAccessToken()}`,
        },
      }
    );

    return { data: response.data, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: error };
  }
};

export const useUpdateConverstaion = async (index: number, topic: string) => {
  try {
    const response = await axios.put(
      `http://localhost:8000/api/chat/conversations/${index}/`,
      {
        topic: topic,
      },
      {
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAccessToken()}`,
        },
      }
    );
    return { data: response.data, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: error };
  }
};

export const useDeleteConversation = async (index: number) => {
    try {
      const response = await axios.delete(
        `http://localhost:8000/api/chat/conversations/${index}/`,
        {
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAccessToken()}`,
          },
        }
      );
      return { data: response.data, error: null };
    } catch (error) {
      console.error(error);
      return { data: null, error: error };
    }
}

export const useUploadConversations = async (conversations: Conversation[]) => {
    try {
      const response = await axios.post(
        `http://localhost:8000/api/chat/conversations/upload/`,
        conversations,
        {
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAccessToken()}`,
          },
        }
      );
      return { data: response.data, error: null };
    }catch (error) {
      console.error(error);
      return { data: null, error: error };
    }
}

export const  useClearConversations = async () => {
    try {
      const response = await axios.delete(
        `http://localhost:8000/api/chat/conversations/delete_all/`,
        {
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAccessToken()}`,
          },
        }
      );
      return { data: response.data, error: null };
    } catch (error) {
      console.error(error);
      return { data: null, error: error };
    }
}
//////////////////////////////////////////////////
export const useAddConversation = async (
  prompt: string,
  aires: string
): Promise<UseAddConversationResult> => {
  const url = CHAT_BASE_URL + "conversations/create/";
  const body = {
    prompt: prompt,
    ai_res: aires,
  };
  const headers = await getHeaders();
  const { data, error } = await useFetch<Conversation>(url, {
    method: "POST",
    headers: headers,
    body: body,
    credentials: "include",
  });
  if (error.value) {
    const ret = { error: error.value.data, data: null };
    if (error.value.statusCode == 403) {
      console.log(error.value);
      await onLogout();
      return ret;
    }
    return ret;
  }
  return { data: data.value };
};

export const useAddMessage = async (
  conversationId: string,
  prompt: string,
  isBot: boolean
): Promise<UseAddMessageResult> => {
  const url =
    CHAT_BASE_URL + "conversations/" + conversationId + "/messages/create/";
  const body = {
    message: prompt,
    is_bot: isBot,
  };
  const headers = await getHeaders();
  const { data, error } = await useFetch<Message>(url, {
    method: "POST",
    headers: headers,
    body: body,
    credentials: "include",
  });
  if (error.value) {
    const ret = { error: error.value.data, data: null };
    if (error.value?.statusCode == 403) {
      console.log(error.value);
      await onLogout();
      return ret;
    }
    return ret;
  }
  return { data: data.value };
};
