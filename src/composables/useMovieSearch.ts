import { ref, watch } from "vue";
import debounce from "lodash/debounce";
import type { Movie } from "../types/movie";

export function useMovieSearch() {
  const searchQuery = ref("");
  const searchResults = ref<Movie[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const fetchResults = async (query: string) => {
    if (!query.trim()) {
      return [];
    }
    isLoading.value = true;
    error.value = null;

    try {
      const response = await fetch(
        `https://cinemaguide.skillbox.cc/movie?count=5&title=${query}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (e) {
      if (e instanceof Error) {
        error.value = e.message || "Ошибка поиска.";
      } else {
        error.value = "Произошла неизвестная ошибка.";
      }
      return [];
    } finally {
      isLoading.value = false;
    }
  };

  const debouncedFetchResults = debounce(async (query: string) => {
    searchResults.value = await fetchResults(query);
  }, 300);

  watch(searchQuery, (newQuery) => {
    debouncedFetchResults(newQuery);
  });

  return {
    searchQuery,
    searchResults,
    isLoading,
    error,
  };
}
