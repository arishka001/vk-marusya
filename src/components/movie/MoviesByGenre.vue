<script setup lang="ts">
import { onMounted } from "vue";
import BaseMovieList from "./BaseMovieList.vue";
import ArrowIcon from "../icons/ArrowIcon.vue";
import { useMoviesByGenre } from "../../composables/useMoviesByGenre";

const props = defineProps<{
  genreName: string;
}>();

const { fetchData, loadMore, displayedMovies, hasMore } = useMoviesByGenre();

onMounted(() => {
  fetchData(props.genreName);
});
</script>

<template>
  <section>
    <div class="main-container">
      <h2>
        <RouterLink to="/genres" class="title-genre main-title">
          <arrow-icon class="svg-arrow"></arrow-icon>
          <span>
            {{ genreName }}
          </span>
        </RouterLink>
      </h2>
      <BaseMovieList
        :list="displayedMovies"
        :show-delete-button="false"
      ></BaseMovieList>
      <button
        v-if="hasMore"
        @click="loadMore()"
        class="btn-load base-blue-button"
      >
        Загрузить еще
      </button>
    </div>
  </section>
</template>

<style scoped>
.main-container {
  display: flex;
  flex-direction: column;
  padding: 16px 0;
  gap: 40px;
}

.title-genre {
  display: flex;
  align-items: center;
  gap: 16px;
}

.btn-load {
  align-self: center;
}

@media (min-width: 768px) {
  .btn-load {
    width: fit-content;
    padding: 16px 48px;
  }
}

@media (min-width: 1024px) {
  .svg-arrow {
    width: 18px;
    height: auto;
  }
}

@media (min-width: 1280px) {
  .main-container {
    padding: 64px 0;
    gap: 64px;
  }
}
</style>
