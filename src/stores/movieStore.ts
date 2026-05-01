import { defineStore } from "pinia";
import type { Movie } from "../types/movie";
import { computed, ref } from "vue";

export const useMovieStore = defineStore("movie", () => {
  const selectedMovie = ref<Movie | null>(null);

  function setSelectedMovie(movie: Movie | null) {
    selectedMovie.value = movie;
  }

  const getSelectedMovie = computed(() => selectedMovie.value);

  const getSelectedMovieId = computed(() => {
    selectedMovie.value?.id || null;
  });

  return {
    selectedMovie,
    setSelectedMovie,
    getSelectedMovie,
    getSelectedMovieId,
  };
});
