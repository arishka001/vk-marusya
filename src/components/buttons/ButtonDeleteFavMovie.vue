<script setup lang="ts">
import { useAuthStore } from "../../stores/authorizedUser";
const userStore = useAuthStore();

defineProps<{
  movieId: number;
}>();
</script>

<template>
  <button
    class="delete-button"
    @click.stop.prevent="userStore.deleteFavoriteMovie(movieId)"
    title="Удалить"
  >
    &times;
  </button>
</template>

<style scoped>
.delete-button {
  z-index: 10;
  position: absolute;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease-in-out, visibility 0.3s ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  right: -20px;
  top: -20px;
  text-align: center;
  border-radius: 50px;
  background-color: white;
  color: black;
  font-size: 20px;
  font-weight: 700;
}
</style>
