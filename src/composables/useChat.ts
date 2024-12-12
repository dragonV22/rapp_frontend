import axios from "axios";
import { apiUrl } from "@/lib/helper";
import { getAccessToken } from "@/lib/helper";

export const useChatEmbeddingDocument = async () => {
  try {
    const endpoint = "/api/chat/embedding_document/";
    const url = apiUrl + endpoint;
    const response = await axios.post(url, {
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAccessToken()}`, // Ensure access_token is defined and accessible
      },
    });
    return { data: response.data, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: error };
  }
};
