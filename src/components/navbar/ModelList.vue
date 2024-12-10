<script setup lang="ts">
import { ref } from "vue";
import { useIsExpandedStore } from "@/stores/index";
// Router for navigation
const router = useRouter();
const { $t } = useNuxtApp();

// Fetch GPT models from store
const isExpandedStore = useIsExpandedStore();
const deletingModelIndex = ref<number | null>(null);
const models = ref<any[]>([]);

// Fetch models from the API
const fetchModels = async () => {
  try {
    const { data, error } = await useGetAssistantModel();
    if (data) {
      models.value = data;
    } else {
      console.error("Error fetching models:", error);
      alert("Failed to fetch models. Please try again.");
    }
  } catch (error) {
    console.error("Error fetching models:", error);
    alert("Failed to fetch models. Please try again.");
  }
};

// Compute the list to display based on the expansion state
const visibleModels = computed(() => {
  const isExpanded = isExpandedStore.isExpanded;
  return  isExpanded ? models.value : models.value.slice(0, 3);
});
// Navigation functions
const goToExplore = () => {
  router.push("/models");
};

// Toggle the "Show More" state
const toggleShowMore = () => {
  isExpandedStore.setIsExpanded(!isExpandedStore.isExpanded); 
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
    } else {
      console.error(`Failed to delete model ID: ${modelId}`, error);
    }
  } catch (error) {
    console.error(`Failed to delete model ID: ${modelId}`, error);
  } finally {
    deletingModelIndex.value = null;
  }
};

onMounted(fetchModels);
</script>

<template>
  <v-list class="pa-1">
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
          :icon="isExpandedStore.isExpanded ? 'mdi:mdi-chevron-up' : 'mdi:mdi-chevron-down'"
        ></v-icon>
        {{ isExpandedStore.isExpanded ? "Show Less" : "Show More" }}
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
