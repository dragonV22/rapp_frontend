<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const file = ref<File | null>(null);
const instructions = ref("");
const isLoading = ref(false);

// Handle file upload
const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  file.value = target.files ? target.files[0] : null;
};

// Create new model
const createModel = async () => {
  if (!file.value || !instructions.value) {
    alert("Please provide a document and instructions.");
    return;
  }
  isLoading.value = true;
  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    alert("Model created successfully!");
    router.push("/models"); // Navigate to models page
  } catch (error) {
    console.error(error);
    alert("Failed to create model.");
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <v-main>
    <v-container>
      <v-row>
        <v-col cols="12">
          <v-file-input
            label="Upload Document"
            accept=".pdf,.doc,.txt"
            prepend-icon="mdi:mdi-upload"
            @change="handleFileChange"
          />
        </v-col>

        <v-col cols="12">
          <v-textarea
            label="Additional Instructions (max 2000 characters)"
            maxlength="2000"
            v-model="instructions"
          />
        </v-col>

        <v-col cols="12" class="d-flex justify-end">
          <v-btn :loading="isLoading" color="primary" @click="createModel">
            Create Model
          </v-btn>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>
