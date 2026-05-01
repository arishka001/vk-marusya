<script setup lang="ts">
import { useAuthStore } from "../../stores/authorizedUser";
import { onMounted } from "vue";
import BaseMovieList from "./BaseMovieList.vue";

const userStore = useAuthStore();

onMounted(async () => {
  await userStore.getFavoritesMovie();
});
</script>

<template>
  <BaseMovieList
    :list="userStore.favoriteMovie"
    :show-delete-button="true"
  ></BaseMovieList>
</template>
