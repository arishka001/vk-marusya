import { defineStore } from "pinia";
import { ref } from "vue";
import router from "../router";
import type {
  LoginData,
  RegistrationData,
  UserProfileResponse,
  LoginSuccessResponse,
} from "../types/auth";
import type { Movie } from "../types/movie";

function checkResponse(response: Response) {
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response;
}

export const useAuthStore = defineStore("user", () => {
  const isLoading = ref(false);

  const userName = ref<string | null>(null);
  const userSurname = ref<string | null>(null);
  const userEmail = ref<string | null>(null);
  const favoriteMovie = ref<Movie[]>([]);
  const isAuthorized = ref(false);
  const errorMessage = ref<string | null>(null);
  const successRegistration = ref(false);

  const BASE_URL = "https://cinemaguide.skillbox.cc";

  async function registerUser(userData: RegistrationData) {
    isLoading.value = true;
    try {
      const response = await fetch(`${BASE_URL}/user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        if (response.status === 409) {
          errorMessage.value = "Пользователь уже зарегистрирован.";
          successRegistration.value = false;
          return false;
        } else {
          throw new Error("Network response was not ok");
        }
      }
      const data = await response.json();

      if (response.ok) {
        errorMessage.value = "";
        successRegistration.value = true;
        return true;
      } else {
        errorMessage.value = data.message || "Ошибка регистрации.";
        successRegistration.value = false;
        return false;
      }
    } catch (error: any) {
      errorMessage.value = error.message || "Произошла ошибка";
      successRegistration.value = false;
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  async function loginUser(userData: LoginData) {
    isLoading.value = true;
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(userData),
        credentials: "include",
      });
      if (!response.ok) {
        if (response.status === 400) {
          errorMessage.value = "Пароль или логин неверный.";
          return false;
        } else {
          throw new Error("Network response was not ok");
        }
      }
      await getProfileData();
    } catch (error) {
    } finally {
      isLoading.value = false;
    }
  }

  async function getProfileData() {
    isLoading.value = true;
    try {
      const response = await fetch(`${BASE_URL}/profile`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      if (!response.ok) {
        if (
          response.status === 401 ||
          response.status === 403 ||
          response.status === 404
        ) {
          console.error(
            `Пользователь не авторизован или не найден. Статус: ${response.status}`
          );
        } else {
          const errorText = await response.text();
          throw new Error(
            `Ошибка сети/сервера: ${response.status} - ${
              errorText || response.statusText
            }`
          );
        }
        return;
      }

      const data: UserProfileResponse = await response.json();

      userName.value = data.name;
      userSurname.value = data.surname;
      userEmail.value = data.email;
      isAuthorized.value = true;
      return data;
    } catch (error) {
      console.error("Данные не получены, ошибка: ", error);
      isAuthorized.value = false;
    } finally {
      isLoading.value = false;
    }
  }

  async function logoutUser() {
    isLoading.value = true;
    try {
      const response = await fetch(`${BASE_URL}/auth/logout`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      checkResponse(response);
      const data: LoginSuccessResponse = await response.json();
      isAuthorized.value = false;
      return data;
    } catch (error) {
      console.error("Не получилось выйти с аккаунта, ошибка: ", error);
    } finally {
      isLoading.value = false;
    }
  }

  async function logoutAccount() {
    await logoutUser();
    if (!isAuthorized.value) {
      router.push({ name: "home" });
    }
  }

  async function getFavoritesMovie() {
    isLoading.value = true;
    try {
      const response = await fetch(`${BASE_URL}/favorites`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      checkResponse(response);

      const data = await response.json();

      const defaultImage = "/img/default-poster-movie.jpg";
      favoriteMovie.value = data.map((movie: { posterUrl: string }) => {
        return {
          ...movie,
          posterUrl: movie.posterUrl || defaultImage,
        };
      });

      return data;
    } catch (error) {
      console.error(
        "Не получилось получить массив с избранными книгами, ошибка: ",
        error
      );
    } finally {
      isLoading.value = false;
    }
  }

  async function postFavoriteMovie(movieId: number) {
    isLoading.value = true;
    try {
      const response = await fetch(`${BASE_URL}/favorites`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({ id: movieId.toString() }),
        credentials: "include",
      });
      checkResponse(response);
      await getFavoritesMovie();
    } catch (error) {
      console.error("Фильм не добавлен, ошибка: ", error);
    } finally {
      isLoading.value = false;
    }
  }

  function isMovieInFavorites(movieId: number): boolean {
    return favoriteMovie.value.some((movie) => movie.id === movieId);
  }

  async function deleteFavoriteMovie(movieId: number) {
    isLoading.value = true;
    try {
      const response = await fetch(`${BASE_URL}/favorites/${movieId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: movieId.toString() }),
        credentials: "include",
      });
      checkResponse(response);
      favoriteMovie.value = favoriteMovie.value.filter(
        (movie) => movie.id !== movieId
      );
    } catch (error) {
      console.error("Фильм не удален, ошибка: ", error);
    } finally {
      isLoading.value = false;
    }
  }

  return {
    errorMessage,
    isLoading,
    isAuthorized,
    userEmail,
    userName,
    userSurname,
    favoriteMovie,
    registerUser,
    loginUser,
    logoutUser,
    logoutAccount,
    getProfileData,
    postFavoriteMovie,
    getFavoritesMovie,
    deleteFavoriteMovie,
    isMovieInFavorites,
    successRegistration,
  };
});
