<script setup lang="ts">
import { ref } from "vue";
import { useAssistantModelsStore } from "@/stores/models";

// Router for navigation
const router = useRouter();
const { $t } = useNuxtApp();

// Fetch GPT models from store
const assistantModelsStore = useAssistantModelsStore();

// Fetch models during SSR or client-side rendering
onServerPrefetch(async () => {
  await assistantModelsStore.fetchModels();
});

// Access models from the store
const models = computed(() => assistantModelsStore.models);

// Navigation functions
const goToExplore = () => {
  router.push("/models");
};

const goToCreate = () => {
  router.push("/models/create");
};

const deletingModelIndex = ref<number | null>(null);

// Delete model handler
const deleteModel = async (index: number) => {
  deletingModelIndex.value = index;
  const modelId = models.value[index].id;

  try {
    // Simulate API deletion
    const response = useDeleteAssistantModel(modelId);
    models.value.splice(index, 1);
    console.log(`Deleted model ID: ${modelId}`);
  } catch (error) {
    console.error(`Failed to delete model ID: ${modelId}`, error);
  } finally {
    deletingModelIndex.value = null;
  }
};
</script>

<template>
  <v-list>
    <!-- List of GPT Models -->
    <template v-for="(model, index) in models" :key="model.id">
      <v-hover v-slot="{ isHovering, props }">
        <v-list-item
          base-color="primary"
          rounded="xl"
          v-bind="props"
          :to="model.id ? `/${model.id}` : '/'"
        >
          <v-list-item-title>{{ model.name }}</v-list-item-title>
          <template v-slot:append>
            <div v-show="isHovering">
              <v-btn
                icon="delete"
                size="small"
                variant="text"
                :loading="deletingModelIndex === index"
                @click="deleteModel(index)"
              />
            </div>
          </template>
        </v-list-item>
      </v-hover>
    </template>

    <!-- Create Button -->
    <v-list-item class="m-0">
      <v-btn block color="primary" variant="outlined" @click="goToCreate">
        <v-icon icon="mdi:mdi-plus"></v-icon>
        Create
      </v-btn>
    </v-list-item>
  </v-list>

  <v-divider></v-divider>
</template>
