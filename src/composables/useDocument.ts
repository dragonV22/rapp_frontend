import type { Document } from "@/interfaces/model/document";
import { apiUrl } from "@/lib/helper";
import { api } from "@/lib/api";
import axios, { AxiosError } from "axios"; // Import Axios for type checking
import { useUserStore } from "@/stores/user";
const getAccessToken = () => {
  const userStore = useUserStore();
  return userStore.user.access_token;
};
export type DocumentResponse = Document[];
export type DocumentError = {
  data: {
    non_field_errors: string[];
  };
};
/**
 * Fetch the list of documents from the API.
 * @returns An object containing either `data` or `error`.
 */
export const useGetDocuments = async (): Promise<{
  data: Document[] | null;
  error: DocumentError | null;
}> => {
  const endpoint = "/api/documents/";
  const url = apiUrl + endpoint;

  try {
    // Send GET request
    const response = await axios.get<DocumentResponse>(url, {
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAccessToken()}`,
      },
    });

    // Return data if successful
    return { data: response.data, error: null };
  } catch (error) {
    // Check if error is an AxiosError and has a response
    if (axios.isAxiosError(error) && error.response) {
      return { data: null, error: error.response.data };
    }

    // Handle unknown errors
    return {
      data: null,
      error: { data: { non_field_errors: ["An unknown error occurred."] } },
    };
  }
};

export interface AddDocumentResponse {
  id: string;
  file_name: string;
  file_url: string;
  file_type: string;
  file_size: string;
  uploaded_by: { id: number; username: string };
  created_at: string;
}

export interface AddDocumentError {
  errors?: string[];
  message?: string;
  status?: string;
}

/**
 * Add a new document by uploading a file to the server.
 * @param file The file to be uploaded.
 * @returns An object containing either `data` or `error`.
 */
export const useAddDocument = async (
  file: File
): Promise<{
  data: AddDocumentResponse | null;
  error: AddDocumentError | null;
}> => {
  const endpoint = "/api/documents/";
  const url = apiUrl + endpoint;

  const formData = new FormData();
  formData.append("file", file);

  try {
    // Send POST request with Authorization and file
    const response = await axios.post<AddDocumentResponse>(url, formData, {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${getAccessToken()}`, // Adjust to your token format
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("Document uploaded successfully:", response.data);

    return { data: response.data, error: null };
  } catch (error) {
    // Check if error is an AxiosError and has a response
    if (axios.isAxiosError(error) && error.response) {
      return { data: null, error: error.response.data as AddDocumentError };
    }

    // Handle unknown errors
    return {
      data: null,
      error: { message: "An unknown error occurred.", status: "error" },
    };
  }
};

export const useDeleteDocument = async (id: string) => {
  const endpoint = `/api/documents/${id}/`;
  const url = apiUrl + endpoint;
  try {
    const response = await axios.delete(url, {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${getAccessToken()}`,
      },
    });
    return { data: response.data, error: null };
  } catch (error) {
    console.error("Error deleting document:", error);
  }
};
