<script setup lang="ts">
import TheHeader from "./components/TheHeader.vue";
import TheFooter from "./components/TheFooter.vue";
import AuthModal from "./components/modals/AuthModal.vue";
import { useAuthModalStore } from "./stores/authStore";

const authModalStore = useAuthModalStore();
</script>

<template>
  <TheHeader />
  <main>
    <div class="container">
      <RouterView />
    </div>
    <AuthModal
      :is-open="authModalStore.isAuthModalOpen"
      @close="authModalStore.hideAuthModal"
    />
  </main>
  <TheFooter />
</template>

<style scoped></style>
