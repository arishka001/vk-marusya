<script setup lang="ts">
import type { Movie } from "../../types/movie";
import ModalTrailer from "../modals/ModalTrailer.vue";
import { useTrailerHandler } from "../../composables/useTrailersHandler";
import MovieMetadata from "./movie-card/MovieMetadata.vue";
import MovieActions from "./movie-card/MovieActions.vue";
import MovieDesctiption from "./movie-card/MovieDesctiption.vue";
import { useAuthModalStore } from "../../stores/authStore";
import { useAuthStore } from "../../stores/authorizedUser";

const props = defineProps<{
  movie: Movie | null;
  showDetailsButton?: boolean;
}>();
const userStore = useAuthStore();
const authModalStore = useAuthModalStore();
const { isModalOpen, embedTrailerUrl, closeTrailerModal } = useTrailerHandler();

const emit = defineEmits(["view-details", "change-movie"]);

function handleViewDetailsClick() {
  if (props.movie) {
    emit("view-details", props.movie);
  }
}

function emitChangeMovie() {
  emit("change-movie");
}

function openAuthModal() {
  authModalStore.showAuthModal();
}

async function handleLikeButtonClick(movieId: number) {
  if (userStore.isAuthorized) {
    if (userStore.isMovieInFavorites(movieId)) {
      await userStore.deleteFavoriteMovie(movieId);
    } else {
      await userStore.postFavoriteMovie(movieId);
    }
  } else {
    openAuthModal();
  }
}
</script>

<template>
  <div v-if="!movie">Информация о фильме недоступна.</div>
  <div v-if="movie" class="movie-card-container">
    <img :src="movie.backdropUrl" alt="Фоновый постер" class="img-movie" />

    <div class="block-movie-descr">
      <div class="block-text">
        <MovieMetadata :movie="movie"></MovieMetadata>
        <MovieDesctiption :movie="movie"></MovieDesctiption>
      </div>
      <MovieActions
        :movie="movie"
        :show-details-button="props.showDetailsButton"
        @change-movie="emitChangeMovie"
        @like-movie="handleLikeButtonClick"
        @view-details="handleViewDetailsClick"
      ></MovieActions>
    </div>
  </div>
  <ModalTrailer
    :is-open="isModalOpen"
    :videoUrl="embedTrailerUrl"
    @close="closeTrailerModal"
  />
</template>

<style scoped>
.movie-card-container {
  display: flex;

  flex-direction: column;
}

.block-movie-descr {
  display: flex;
  flex-direction: column;
  padding: 24px 0;
  color: #ffffffb2;
  gap: 32px;
}

.block-text {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 14px;
}

.img-movie {
  display: block;
  width: 100%;
  height: auto;
  min-height: 234px;
  object-fit: cover;
  border-radius: 16px;
}

@media (min-width: 768px) {
  .block-text {
    gap: 16px;
  }

  .img-movie {
    object-fit: contain;
    width: 70%;
  }
}

@media (min-width: 1024px) {
  .movie-card-container {
    flex-direction: row-reverse;
    gap: 26px;
  }

  .block-movie-descr {
    width: 50%;
    padding: 30px 0 50px;
    gap: 60px;
  }

  .img-movie {
    width: 53%;
    object-fit: cover;
  }
}

@media (min-width: 1280px) {
  .block-movie-descr {
    padding: 60px 0 90px;
  }
}
</style>
