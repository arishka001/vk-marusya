import { ref } from "vue";

export function useGenresMovie() {
  const movieGenres = ref<string[]>([]);

  async function loadMovieGenres() {
    const res = await fetch("https://cinemaguide.skillbox.cc/movie/genres");

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    return data;
  }

  async function allGenres() {
    try {
      const genres = await loadMovieGenres();
      movieGenres.value = genres;
      return movieGenres;
    } catch (error) {
      console.error("Ошибка при загрузке жанров:", error);
    }
  }

  return {
    movieGenres,
    allGenres,
  };
}
