<script setup lang="ts">
import type { Movie } from "../../../types/movie";
import ButtonLikeMovie from "../../buttons/ButtonLikeMovie.vue";
import ButtonShowMovieDetails from "../../buttons/ButtonShowMovieDetails.vue";
import ButtonShowTrailer from "../../buttons/ButtonShowTrailer.vue";
import ModalTrailer from "../../modals/ModalTrailer.vue";
import { useTrailerHandler } from "../../../composables/useTrailersHandler";
import ButtonChangeRandomMovie from "../../buttons/ButtonChangeRandomMovie.vue";

const { isModalOpen, embedTrailerUrl, closeTrailerModal, handleTrailerLogic } =
  useTrailerHandler();

const props = defineProps<{
  movie: Movie;
  showDetailsButton?: boolean;
}>();

const emit = defineEmits([
  "show-trailer",
  "view-details",
  "change-movie",
  "like-movie",
]);

function showTrailer() {
  if (props.movie?.trailerUrl) {
    handleTrailerLogic(props.movie.trailerUrl);
  } else {
    alert("Трейлер для этого фильма пока недоступен.");
  }
}
</script>

<template>
  <div
    :class="{
      'block-buttons': props.showDetailsButton,
      'block-btns-on-detail-page': !props.showDetailsButton,
    }"
  >
    <ButtonShowTrailer @show-trailer="showTrailer"></ButtonShowTrailer>
    <div
      :class="{
        btns: props.showDetailsButton,
        'btns-on-detail-page': !props.showDetailsButton,
      }"
    >
      <ButtonShowMovieDetails
        :movie="movie"
        v-if="props.showDetailsButton"
        @view-details="emit('view-details')"
      ></ButtonShowMovieDetails>
      <ButtonLikeMovie
        @like-movie="emit('like-movie', movie.id)"
        :movie="movie"
      ></ButtonLikeMovie>
      <ButtonChangeRandomMovie
        v-if="props.showDetailsButton"
        @change-movie="emit('change-movie')"
      ></ButtonChangeRandomMovie>
    </div>
  </div>
  <ModalTrailer
    :is-open="isModalOpen"
    :videoUrl="embedTrailerUrl"
    @close="closeTrailerModal"
  />
</template>

<style scoped>
.block-buttons {
  width: 100%;
  color: #fff;
  display: flex;
  gap: 16px;
  font-size: 18px;
  flex-direction: column;
}

.block-btns-on-detail-page {
  display: flex;
  gap: 16px;
}

.btns-on-detail-page {
  display: flex;
}

.filled path {
  fill: #b4a9ff;
  stroke: none;
  transition: ease 0.2;
}

.btns {
  display: flex;
  gap: 16px;
  width: 100%;
}

@media (min-width: 768px) {
  .block-buttons {
    flex-direction: row;
  }
}

@media (min-width: 1024px) {
  .block-buttons {
    flex-direction: column;
    width: 80%;
  }

  .block-btns-on-detail-page {
    width: 60%;
  }
}

@media (min-width: 1280px) {
  .block-buttons {
    flex-direction: row;
  }

  .block-btns-on-detail-page {
    width: 50%;
  }
}
</style>
