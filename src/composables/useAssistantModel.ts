import type { AssistantModel } from "@/interfaces/model/assistant";

import { useUserStore } from "../stores/user";
import axios from "axios";

import exp from "constants";
import { apiUrl } from "@/lib/helper";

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
    console.log("HERER", apiUrl);
    const response = await axios.delete(`${apiUrl}/api/assistant/${assistantModelId}/`, {
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAccessToken()}`,
      },
    })
    return {data: response.data, error: null}
  } catch (error) {
    console.error(error);
    return {data:null, error: error}
  }
};
