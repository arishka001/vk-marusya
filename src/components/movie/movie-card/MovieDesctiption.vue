<script setup lang="ts">
import type { Movie } from "../../../types/movie";
defineProps<{
  movie: Movie;
}>();
</script>

<template>
  <div class="block-title-descr">
    <h2 class="main-title movie-name">{{ movie.title }}</h2>
    <p class="movie-descr">
      {{ movie.plot }}
    </p>
  </div>
</template>

<style scoped>
.movie-name {
  padding-bottom: 12px;
}

.movie-descr {
  font-size: 18px;
  line-height: 24px;
}

@media (min-width: 768px) {
  .movie-descr {
    max-width: 80%;
  }
}

@media (min-width: 1024px) {
  .movie-descr {
    max-width: 100%;
  }
}

@media (min-width: 1280px) {
  .movie-descr {
    font-size: 24px;
    line-height: 32px;
  }
}
</style>
