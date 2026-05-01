import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useAuthModalStore = defineStore("auth", () => {
  const isAuthModalOpen = ref(false);

  function showAuthModal() {
    isAuthModalOpen.value = true;
  }

  function hideAuthModal() {
    isAuthModalOpen.value = false;
  }

  function handleLoginClick(auth: boolean) {
    if (!auth) {
      showAuthModal();
    }
  }

  const getAuthModalState = computed(() => isAuthModalOpen.value);

  return {
    isAuthModalOpen,
    getAuthModalState,
    showAuthModal,
    handleLoginClick,
    hideAuthModal,
  };
});
