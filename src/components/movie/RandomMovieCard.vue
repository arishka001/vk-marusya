<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import type { Movie } from "../../types/movie";
import { useMovieStore } from "../../stores/movieStore";
import MovieInfoCard from "./MovieInfoCard.vue";
import { useRandomMovie } from "../../composables/useRandomMovie";

const { randomMovie, fetchRandomMovie } = useRandomMovie();
const movieStore = useMovieStore();
const router = useRouter();

function handleViewMovieDetails(movie: Movie) {
  movieStore.setSelectedMovie(movie);
  router.push({ name: "movie-detail", params: { id: movie.id } });
}

onMounted(() => {
  fetchRandomMovie();
});
</script>

<template>
  <section id="random-movie">
    <MovieInfoCard
      :movie="randomMovie"
      :show-details-button="true"
      @view-details="handleViewMovieDetails"
      @change-movie="fetchRandomMovie"
    />
  </section>
</template>
