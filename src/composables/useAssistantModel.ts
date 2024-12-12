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
    const endpoint = "/api/assistant/";
    const url = apiUrl + endpoint;
    const response = await axios.get(url, {
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAccessToken()}`, // Ensure access_token is defined and accessible
      },
    });
    return {data: response.data, error: null};
  } catch (error) {
    console.error(error);
    return {data: null, error: error};
  }
};

export const useLoadAssistantModel = async (modelId: string) => {
  try {
    const endpoint = `/api/assistant/${modelId}/`;
    const url = apiUrl + endpoint;
    const response = await axios.get(url, {
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAccessToken()}`,
      },
    });
    return {data: response.data, error: null};
  } catch (error) {
    console.error(error);
    return {data: null, error: error};
  }
};

export const useAddAssistantModel = async (assistantModel: FormData) => {
  try {
    const endpoint = "/api/assistant/";
    const  url = apiUrl + endpoint;
    const response = await axios.post(
      url,
      assistantModel,
      {
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAccessToken()}`,
        },
      }
    );
    
    return {data: response.data, error: null};
  } catch (error) {
    console.error(error);
    return {data: null, error: error};
  }
};

export const useDeleteAssistantModel = async (assistantModelId: number) => {
  try {
    const endpoint = `/api/assistant/${assistantModelId}/`;
    const  url = apiUrl + endpoint;
    const response = await axios.delete(url, {
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAccessToken()}`,
      },
    })
    return {data: response.data, error: null}
  } catch (error) {
    console.error(error);
    return {data: null, error: error}
  }
};
