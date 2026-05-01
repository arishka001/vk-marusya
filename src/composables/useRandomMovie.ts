import type { Movie } from "../types/movie.ts";
import { ref } from "vue";

export function useRandomMovie() {
  const randomMovie = ref<Movie | null>(null);
  const isLoading = ref(true);

  async function loadRandomMovie(): Promise<Movie> {
    const res = await fetch("https://cinemaguide.skillbox.cc/movie/random");

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data: Movie = await res.json();

    if (!data.backdropUrl) {
      data.backdropUrl = "/img/default-backdrop-movie.jpg";
    }
    return data;
  }

  async function fetchRandomMovie() {
    isLoading.value = true;
    try {
      const movieData = await loadRandomMovie();
      randomMovie.value = movieData;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    randomMovie,
    isLoading,
    fetchRandomMovie,
  };
}
