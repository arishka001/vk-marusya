<script setup lang="ts">
import { computed } from "vue";
import { useAuthStore } from "../../stores/authorizedUser";
import LikeIcon from "../icons/LikeIcon.vue";
import type { Movie } from "../../types/movie";

const props = defineProps<{
  movie: Movie;
}>();
const userStore = useAuthStore();

const emit = defineEmits(["like-movie"]);

const isFavorite = computed(() => {
  if (!props.movie) return false;
  return userStore.isMovieInFavorites(props.movie.id);
});
</script>

<template>
  <button
    class="btn-like-movie"
    @click="emit('like-movie', movie.id)"
    title="Добавить в 'Избранное'"
  >
    <like-icon
      class="like-icon"
      :color="isFavorite ? '#b4a9ff' : 'none'"
      :stroke="isFavorite ? 'none' : 'white'"
    ></like-icon>
  </button>
</template>

<style scoped>
.btn-like-movie {
  display: flex;
  align-items: center;
  justify-items: center;
  padding: 16px 22px;
  background-color: #393b3c;
  transition: background-color 0.3s ease;
  border: 1px solid #00000066;
  text-align: center;
  white-space: nowrap;
}

.btn-like-movie:hover {
  background-color: #202222;
}

.like-icon {
  width: 25px;
  height: 25px;
}
</style>
