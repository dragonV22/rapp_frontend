import { defineStore } from "pinia";

export const useIsExpandedStore = defineStore(
  "isExpanded",
  () => {
    const isExpanded = ref<boolean>(false);
    function setIsExpanded(isExpandedValue: boolean) {
      isExpanded.value = isExpandedValue;
    }

    // Resetting State
    function $reset() {
      isExpanded.value = false;
    }

    return { isExpanded, setIsExpanded, $reset };
  },
  {
    persist: {
      storage: piniaPluginPersistedstate.cookies()
    }
  }
);
