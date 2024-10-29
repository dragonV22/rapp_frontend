<template>
  <v-dialog v-model="dialog" max-width="600px">
    <v-card>
      <v-card-title>
        <span class="headline">Upload File</span>
      </v-card-title>
      <v-card-text>
        <v-file-input
          v-model="file"
          label="Select file"
          prepend-icon="mdi-paperclip"
          @change="onFileChange"
        ></v-file-input>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="blue darken-1" text @click="closeDialog">Cancel</v-btn>
        <v-btn color="blue darken-1" text @click="uploadFile">Upload</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "UploadDialog",
  props: {
    dialog: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["update:dialog", "file-uploaded"],
  setup(props, { emit }) {
    const file = ref<File | null>(null);

    const closeDialog = () => {
      emit("update:dialog", false);
    };

    const onFileChange = (newFile: File) => {
      file.value = newFile;
    };

    const uploadFile = () => {
      if (file.value) {
        // Handle file upload logic here
        console.log("File uploaded:", file.value);
        emit("file-uploaded", file.value);
        closeDialog();
      }
    };

    return {
      file,
      closeDialog,
      onFileChange,
      uploadFile,
    };
  },
});
</script>

<style scoped>
/* Add your styles here */
</style>
