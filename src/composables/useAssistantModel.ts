import type { AssistantModel } from "@/interfaces/model/assistant";

import { useUserStore } from "../stores/user";
import { AUTH_BASE_URL, CHAT_BASE_URL } from "../settings/siteSettings";
import axios from "axios";
import exp from "constants";
import { api } from "@/lib/api";

const getAccessToken = () => {
  const userStore = useUserStore();
  return userStore.user.access_token;
};

export const useGetAssistantModel = async () => {
  try {
    const response = await axios.get("http://localhost:8000/api/assistant/", {
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAccessToken()}`, // Ensure access_token is defined and accessible
      },
    });
    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const useAddAssistantModel = async (assistantModel: AssistantModel) => {
  try {
    const response = await axios.post(
      "http://localhost:8000/api/models/",
      assistantModel,
      {
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAccessToken()}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const useDeleteAssistantModel = async (assistantModelId: number) => {
  try {
    const response = await api.delete(
     `assistant/${assistantModelId}`
    )
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};
