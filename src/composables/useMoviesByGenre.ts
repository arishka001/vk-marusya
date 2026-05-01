import { ref } from "vue";
import type { Movie } from "../types/movie";

export function useMoviesByGenre() {
  const allMovies = ref<Movie[]>([]);
  const displayedMovies = ref<Movie[]>([]);
  const currentIndex = ref(0);
  const batchSize = 10;
  const hasMore = ref(true);

  async function fetchData(genre: string) {
    try {
      const response = await fetch(
        `https://cinemaguide.skillbox.cc/movie/?genre=${genre}`
      );
      const movies = await response.json();
      allMovies.value = movies;
      loadMore();
    } catch (err) {}
  }

  function loadMore() {
    const nextIndex = currentIndex.value + batchSize;
    const nextBatch = allMovies.value.slice(currentIndex.value, nextIndex);
    displayedMovies.value = [...displayedMovies.value, ...nextBatch];
    currentIndex.value = nextIndex;
    if (currentIndex.value >= allMovies.value.length) {
      hasMore.value = false;
    }
  }

  return {
    fetchData,
    loadMore,
    displayedMovies,
    hasMore,
  };
}
