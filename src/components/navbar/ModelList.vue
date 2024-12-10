<script setup lang="ts">
import { ref } from "vue";
import { useAssistantModelsStore } from "@/stores/models";

// Router for navigation
const router = useRouter();
const { $t } = useNuxtApp();

// Fetch GPT models from store
const assistantModelsStore = useAssistantModelsStore();
const isExpanded = ref(false);
const deletingModelIndex = ref<number | null>(null);

// Fetch models during SSR or client-side rendering
onServerPrefetch(async () => {
  await assistantModelsStore.fetchModels();
});

const fetchAssistants = async () => {
  const { data, error } = await useGetAssistantModel();
  if (data) {
    assistantModelsStore.value = data;
  } else {
    console.error("Error fetching documents:", error);
    alert("Failed to fetch documents. Please try again.");
  }
};

// Access models from the store
// Access models from the store
const models = computed(() => assistantModelsStore.models);

// Compute the list to display based on the expansion state
const visibleModels = computed(() => {
  return isExpanded.value ? models.value : models.value.slice(0, 3);
});
// Navigation functions
const goToExplore = () => {
  router.push("/models");
};

// Toggle the "Show More" state
const toggleShowMore = () => {
  isExpanded.value = !isExpanded.value;
};

// Delete model handler
const deleteModel = async (index: number) => {
  deletingModelIndex.value = index;
  const modelId = models.value[index].id;

  try {
    // Simulate API deletion
    const { data, error } = await useDeleteAssistantModel(modelId);

    if (!error) {
      models.value.splice(index, 1);
    }
  } catch (error) {
    console.error(`Failed to delete model ID: ${modelId}`, error);
  } finally {
    deletingModelIndex.value = null;
  }
};

onMounted(onServerPrefetch);
</script>

<template>
  <v-list class="pa-0">
    <!-- List of GPT Models -->
    <template v-for="(model, index) in visibleModels" :key="model.id">
      <v-hover v-slot="{ isHovering, props }">
        <v-list-item
          base-color="primary"
          rounded="xl"
          v-bind="props"
          :to="model.id ? `/models/${model.id}` : '/'"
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

    <!-- Show More Button -->
    <v-list-item v-if="models.length > 3" class="pa-0">
      <v-btn block color="primary" variant="text" @click="toggleShowMore">
        <v-icon
          :icon="isExpanded ? 'mdi:mdi-chevron-up' : 'mdi:mdi-chevron-down'"
        ></v-icon>
        {{ isExpanded ? "Show Less" : "Show More" }}
      </v-btn>
    </v-list-item>

    <!-- Create Button -->
    <v-list-item class="m-0">
      <v-btn block color="primary" variant="outlined" @click="goToExplore">
        <v-icon icon="mdi:mdi-plus"></v-icon>
        Explore Models
      </v-btn>
    </v-list-item>
  </v-list>

  <v-divider></v-divider>
</template>
