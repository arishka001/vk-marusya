import { ref } from "vue";
import type { Movie } from "../types/movie";

export function useTopmovies() {
  const isLoading = ref(false);
  const topMovies = ref<Movie[]>([]);

  async function loadTopMovies() {
    const res = await fetch("https://cinemaguide.skillbox.cc/movie/top10");

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    return data;
  }

  async function fetchTopMovies() {
    isLoading.value = true;
    try {
      const data = await loadTopMovies();

      const defaultImage = "/img/default-poster-movie.jpg";
      topMovies.value = data.map((movie: { posterUrl: string }) => {
        return {
          ...movie,
          posterUrl: movie.posterUrl || defaultImage,
        };
      });
    } finally {
      isLoading.value = false;
    }
  }

  return { topMovies, fetchTopMovies };
}
