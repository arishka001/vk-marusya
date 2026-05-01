<script setup lang="ts">
import { onMounted } from "vue";
import BaseMovieList from "./BaseMovieList.vue";
import { useTopmovies } from "../../composables/useTopmovies";

const { topMovies, fetchTopMovies } = useTopmovies();

onMounted(() => {
  fetchTopMovies();
});
</script>

<template>
  <section>
    <div class="block-top-movies">
      <h2 class="second-title">Топ 10 фильмов</h2>
      <BaseMovieList :list="topMovies" :show-card-index="true"></BaseMovieList>
    </div>
  </section>
</template>

<style scoped>
.block-top-movies {
  padding: 32px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

:deep(.list-movies) {
  display: grid;
  height: auto;
  gap: 40px;
  padding: 20px;
  align-items: flex-start;
  overflow-x: auto;
  margin-right: -20px;
  margin-left: -20px;
  grid-auto-rows: 335px;
  grid-template-columns: 1fr 1fr;
  grid-auto-flow: column;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

:deep(.item-movie) {
  width: 225px;
  height: 335px;
}

@media (min-width: 768px) {
  :deep(.list-movies) {
    grid-auto-rows: 380px;
  }

  :deep(.item-movie) {
    min-width: 260px;
    height: 380px;
  }
}

@media (min-width: 1024px) {
  :deep(.list-movies) {
    grid-auto-rows: 450px;
  }

  :deep(.item-movie) {
    height: 380px;
  }
}

@media (min-width: 1280px) {
  :deep(.list-movies) {
    overflow-x: visible;
    grid-auto-flow: row;
    grid-template-columns: repeat(5, 1fr);
    grid-auto-rows: auto;
    margin: 0;
    padding: 0;
  }

  :deep(.item-movie) {
    box-shadow: 0px 0px 80px 0px #ffffff54;
    min-width: unset;
    width: 100%;
    height: 335px;
  }
}
</style>
