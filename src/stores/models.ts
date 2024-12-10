import { defineStore } from "pinia";
import type { AssistantModel } from "@/interfaces/model/assistant"; // Adjust the path if needed
import { apiUrl } from "@/lib/helper";
import axios, { AxiosError } from "axios"; // Import Axios for type checking
import { getAccessToken } from "@/lib/helper";

export const useAssistantModelsStore = defineStore(
  "assistantModels",
  () => {
    // State
    const models = ref<AssistantModel[]>([]); // Array of AssistantModel
    const hasFetched = ref(false); // Flag to prevent redundant API calls

    // Actions

    /**
     * Fetches assistant models from the API.
     * @param force - Whether to force-fetch the models even if they are already fetched.
     */
    async function fetchModels(force = false) {
      if (hasFetched.value && !force) return; // Skip redundant fetches
      try {
        const endpoint = "/api/assistant/";
        const url = apiUrl + endpoint;
        const response = await axios.get(url, {
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAccessToken()}`,
          },
        });
        models.value = response.data;
        hasFetched.value = true;
        console.log("Fetched assistant models", response.data);
      } catch (error) {
        console.error(error);
      }
    }

    /**
     * Adds a new assistant model to the store.
     * @param newModel - The AssistantModel to add.
     */
    function addModel(newModel: AssistantModel) {
      models.value.push(newModel);
    }

    /**
     * Updates an existing assistant model by ID.
     * @param updatedModel - The updated AssistantModel.
     */
    function updateModel(updatedModel: AssistantModel) {
      const index = models.value.findIndex(
        (model) => model.id === updatedModel.id
      );
      if (index !== -1) {
        models.value[index] = updatedModel;
      } else {
        console.warn(`Model with ID ${updatedModel.id} not found`);
      }
    }

    /**
     * Deletes an assistant model by ID.
     * @param modelId - The ID of the model to delete.
     */
    function deleteModel(modelId: number) {
      models.value = models.value.filter((model) => model.id !== modelId);
    }

    /**
     * Resets the store to its initial state.
     */
    function $reset() {
      models.value = [];
      hasFetched.value = false;
    }

    // Return state and actions
    return {
      models,
      hasFetched,
      fetchModels,
      addModel,
      updateModel,
      deleteModel,
      $reset,
    };
  },
  {
    persist: {
      key: "assistantModels", // Unique key for persistence
      storage: piniaPluginPersistedstate.cookies(), // Use localStorage for persistence
    },
  }
);
