import { ref, computed, watch } from "vue";
import { useMovieStore } from "../stores/movieStore";
import { useRoute } from "vue-router";
import type { Movie } from "../types/movie";

export function useMovieDetails() {
  const route = useRoute();
  const movieStore = useMovieStore();
  const movieId = computed(() => Number(route.params.id));
  const movieDetails = ref<Movie | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const fetchMovieDetails = async () => {
    isLoading.value = true;
    error.value = null;

    if (
      movieStore.selectedMovie &&
      movieStore.selectedMovie.id === movieId.value
    ) {
      movieDetails.value = movieStore.selectedMovie;
      isLoading.value = false;
      return;
    }

    try {
      const response = await fetch(
        `https://cinemaguide.skillbox.cc/movie/${movieId.value}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: Movie = await response.json();
      if (!data.posterUrl) {
        data.posterUrl = "/img/default-poster-movie.jpg";
      }
      if (!data.backdropUrl) {
        data.backdropUrl = "/img/default-backdrop-movie.jpg";
      }

      movieDetails.value = data;
    } catch (e) {
      console.error("Failed to load movie details:", e);
      if (e instanceof Error) {
        error.value = e.message || "Не удалось загрузить детали фильма.";
      } else {
        error.value = "Произошла неизвестная ошибка.";
      }
    } finally {
      isLoading.value = false;
    }
  };

  watch(
    () => route.params.id,
    () => {
      fetchMovieDetails();
    }
  );

  return {
    movieDetails,
    fetchMovieDetails,
  };
}
