<script setup lang="ts">
import { computed } from "vue";
import type { Movie } from "../../types/movie";
import DeleteFavMovieBtn from "../buttons/ButtonDeleteFavMovie.vue";

const props = defineProps<{
  list: Movie[];
  showDeleteButton?: boolean;
  showCardIndex?: boolean;
}>();

const movieList = computed(() => props.list);
</script>

<template>
  <ul class="list-movies">
    <li
      v-if="movieList && movieList.length > 0"
      v-for="(movie, index) in movieList"
      :key="movie.id"
      class="item-movie"
    >
      <RouterLink
        :to="{ name: 'movie-detail', params: { id: movie.id } }"
        title="Подробности о фильме"
      >
        <div class="block-number-movie" v-if="props.showCardIndex">
          <span>{{ index + 1 }} </span>
        </div>
        <DeleteFavMovieBtn
          :movie-id="movie.id"
          v-if="props.showDeleteButton"
        ></DeleteFavMovieBtn>
        <img :src="movie.posterUrl" :alt="movie.title" class="img-movie" />
      </RouterLink>
    </li>
    <li v-else class="empty-list-message">Список фильмов пуст.</li>
  </ul>
</template>

<style scoped>
.list-movies {
  display: grid;
  grid-template-columns: 1;
  grid-auto-rows: auto;
  gap: 24px;
  margin: 0 auto;
  justify-items: center;
  align-items: center;
}

a {
  width: 100%;
}

.item-movie {
  display: flex;
  position: relative;
  width: 335px;
  height: 100%;
  box-sizing: border-box;
  border-radius: 15px;
  border: 1px solid #ffffff40;
  box-shadow: 0 0 20px 0 #ffffff54;
}

.item-movie:hover :deep(.delete-button) {
  opacity: 1;
  visibility: visible;
}

.item-movie:hover {
  box-shadow: 0px 0px 20px 3px #ffffff54;
  border: 1px solid #ffffff95;
  transition: ease-in-out 0.2s;
}

.block-number-movie {
  z-index: 5;
  position: absolute;
  left: -12px;
  top: -12px;
  text-align: center;
  border-radius: 50px;
  background-color: white;
  color: blueviolet;
  padding: 6px 24px;
  font-size: 24px;
  font-weight: 700;
}

.img-movie {
  display: block;
  border-radius: 14px;
  object-fit: cover;
  width: 100%;
  height: 100%;
}

@media (min-width: 768px) {
  .list-movies {
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
  }

  .item-movie {
    width: 100%;
    height: 335px;
  }
}

@media (min-width: 1024px) {
  .list-movies {
    grid-template-columns: repeat(4, 1fr);
  }

  .item-movie:hover {
    box-shadow: 0px 0px 20px 5px #ffffff54;
  }
}

@media (min-width: 1280px) {
  .list-movies {
    grid-template-columns: repeat(5, 1fr);
  }

  .item-movie:hover {
    box-shadow: 0px 0px 80px 20px #ffffff54;
  }
}
</style>
