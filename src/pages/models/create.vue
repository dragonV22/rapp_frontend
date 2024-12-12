<script setup lang="ts">
import { ref } from "vue";
import { useAssistantModelsStore } from "@/stores/models";
import { useRouter } from "vue-router";
import type { Document } from "@/interfaces/model/document";

// Router and Store
const router = useRouter();
const modelsStore = useAssistantModelsStore();
const { t } = useI18n();
// Form Fields
const name = ref("");
const description = ref("");
const instruction = ref("");
const selectedDocuments = ref<number[]>([]); // IDs of selected documents
const modelType = ref("None");

// Modal State
const uploadModal = ref(false);
const newDocument = ref<File | null>(null);

// Document List (Mock Data, Replace with API Call)
const uploadedDocuments = ref<Document[]>([]);

// Character Limits
const maxNameLength = 70;
const maxDescriptionLength = 200;
const maxInstructionLength = 2000;

// Model Type Options

const modelTypeOptions = computed(() => {
  const modelTypes = [
    "gpt",
    "summary_of_minute",
    "accounting_receipts",
    "new_product_ideas",
    "proposing_manuals",
  ];
  return modelTypes.map((value) => t(`modelType.${value}`));
});

// Reactive data for managing alerts
const alertMessage = ref<string | null>(null);
const alertType = ref<"success" | "error" | "warning" | "info">("info");

// Fetch Documents from Composable
const fetchDocuments = async () => {
  const { data, error } = await useGetDocuments();
  if (data) {
    uploadedDocuments.value = data;
  } else {
    console.error("Error fetching documents:", error);
    alert("Failed to fetch documents. Please try again.");
  }
};

// Handle File Selection in Modal
const handleFileSelection = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    newDocument.value = target.files[0];
  }
};

// Upload Document to Server
const uploadDocument = async () => {
  if (!newDocument.value) {
    alertMessage.value = "Please select a document to upload.";
    alertType.value = "warning";
    return;
  }

  const { data, error } = await useAddDocument(newDocument.value);

  if (data) {
    uploadedDocuments.value.push(data); // Add the uploaded document to the list
    alertMessage.value = `Document "${data.file_name}" uploaded successfully.`;
    alertType.value = "success";
    newDocument.value = null; // Clear the selected file
    uploadModal.value = false; // Close the modal
  } else {
    console.error("Error uploading document:", error);
    alertMessage.value =
      error?.message || "Failed to upload document. Please try again.";
    alertType.value = "error";
  }
};

// Handle Form Submission
const createModel = async () => {
  if (!name.value || !description.value || !instruction.value) {
    alertMessage.value = `Please fill out all required fields.`;
    alertType.value = "warning";
    return;
  }

  const formData = new FormData();
  formData.append("name", name.value);
  formData.append("description", description.value);
  formData.append("instruction", instruction.value);
  formData.append("model_type", modelType.value);
  selectedDocuments.value.forEach((id) =>
    formData.append("documents", id.toString())
  );

  try {
    const { data, error } = await useAddAssistantModel(formData);
    console.log("DATA", data);
    if (data) {
      await modelsStore.addModel(formData); // Simulated API call in store
      alertMessage.value = `Model created successfully!`;
      alertType.value = "success";
      router.push("/models");
    } else {
      console.error("Error creating model:", error);
      alertMessage.value = `Failed to create model. Please try again.`;
      alertType.value = "error";
      return;
    }
  } catch (error) {
    console.error("Error creating model:", error);
    alertMessage.value = `Unexpected Error. Please try again.`;
    alertType.value = "error";
    return;
  }
};

// Fetch documents on component mount
onMounted(fetchDocuments);
</script>

<template>
  <VMain>
    <v-sheet color="grey-lighten-5" height="100vh">
      <v-container>
        <!-- Alert for Success/Error Messages -->
        <v-alert
          v-if="alertMessage"
          :type="alertType"
          dismissible
          @click:close="alertMessage = null"
          closable
        >
          {{ alertMessage }}
        </v-alert>

        <VCard>
          <VCardItem>
            <VCardTitle>New Assistant Model</VCardTitle>
          </VCardItem>
        </VCard>
        <v-row justify="center" class="mt-1">
          <v-col cols="12" md="8" lg="8">
            <v-form>
              <!-- Name Field -->
              <v-text-field
                label="Name"
                v-model="name"
                :counter="`${maxNameLength}`"
                :rules="[
                  (v) =>
                    v.length <= maxNameLength ||
                    `Max ${maxNameLength} characters allowed.`,
                ]"
                outlined
                required
                placeholder="Enter the model name"
              ></v-text-field>

              <!-- Name Field -->
              <v-text-field
                label="Description"
                v-model="description"
                :counter="`${maxDescriptionLength}`"
                :rules="[
                  (v) =>
                    v.length <= maxDescriptionLength ||
                    `Max ${maxDescriptionLength} characters allowed.`,
                ]"
                outlined
                required
                placeholder="Enter the model name"
              ></v-text-field>

              <!-- Description Field -->
              <v-textarea
                label="Instruction"
                v-model="instruction"
                :counter="`${maxInstructionLength}`"
                :rules="[
                  (v) =>
                    v.length <= maxInstructionLength ||
                    `Max ${maxInstructionLength} characters allowed.`,
                ]"
                outlined
                required
                rows="4"
                placeholder="Enter the model description"
              ></v-textarea>

              <!-- Model Type Selection -->
              <v-select
                label="Model Type"
                v-model="modelType"
                :items="modelTypeOptions"
                item-text="label"
                item-value="value"
                required
                outlined
              ></v-select>
            </v-form>
          </v-col>
          <v-col cols="12" md="4" lg="4">
            <!-- Upload Document Button -->
            <v-btn color="primary" @click="uploadModal = true"
              >Upload Document</v-btn
            >

            <!-- Uploaded Documents -->
            <v-list>
              <v-subheader>Select the documents.</v-subheader>
              <v-list-item v-for="doc in uploadedDocuments" :key="doc.id">
                <v-list-item-action>
                  <v-checkbox
                    v-model="selectedDocuments"
                    :value="doc.id"
                    :label="doc.file_name"
                  ></v-checkbox>
                </v-list-item-action>
                <v-divider></v-divider>
              </v-list-item>
            </v-list>
          </v-col>
        </v-row>
        <v-btn @click="$router.back()" class="mr-3">Cancel</v-btn>
        <v-btn color="primary" @click="createModel">Create</v-btn>

        <!-- Upload Modal -->
        <v-dialog v-model="uploadModal" max-width="500">
          <v-card>
            <v-card-title>Upload Document</v-card-title>
            <v-card-text>
              <v-file-input
                label="Select Document"
                @change="handleFileSelection"
                accept=".pdf,.doc,.docx,.txt"
                outlined
              ></v-file-input>
            </v-card-text>
            <v-card-actions>
              <v-btn color="primary" @click="uploadDocument">Confirm</v-btn>
              <v-btn @click="uploadModal = false">Cancel</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-container>
    </v-sheet>
  </VMain>
</template>
