<script setup lang="ts">
import type { Movie } from "../../../types/movie";
import {
  formatRuntime,
  getNumberWithOneDecimal,
  getRatingClass,
} from "../../../utils/formatters";
import StarIcon from "../../icons/StarIcon.vue";

defineProps<{
  movie: Movie;
}>();
</script>

<template>
  <div class="meta-block">
    <div class="rating-block" :class="getRatingClass(movie.tmdbRating)">
      <star-icon class="star-svg"></star-icon>
      <span>{{ getNumberWithOneDecimal(movie.tmdbRating) }}</span>
    </div>
    <span>{{ movie.releaseYear }}</span>
    <span>{{ movie.genres.join(", ") }} </span>
    <span class="movie-runtime">{{ formatRuntime(movie.runtime) }}</span>
  </div>
</template>

<style scoped>
.meta-block {
  display: flex;
  place-items: center;
  gap: 16px;
  font-size: 14px;
  color: #ffffffb2;
}

.movie-runtime {
  white-space: nowrap;
}

.rating-block {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 16px;
  color: white;
  font-size: 18px;
  font-weight: 700;
}

.rating-excellent {
  background-color: #4caf50;
}
.rating-good {
  background-color: #8bc34a;
}
.rating-average {
  background-color: #ffc04c;
}
.rating-below-average {
  background-color: #ff9800;
}
.rating-poor {
  background-color: #f44336;
}

@media (min-width: 1280px) {
  .meta-block {
    font-size: 18px;
  }
}
</style>
