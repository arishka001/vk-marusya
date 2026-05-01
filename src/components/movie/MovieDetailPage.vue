<script setup lang="ts">
import { onMounted } from "vue";
import MovieInfoCard from "./MovieInfoCard.vue";
import { useMovieDetails } from "../../composables/useMovieDetails";
import { formatMovieBudget } from "../../utils/formatters";

defineProps<{
  movieId: number;
}>();

const { movieDetails, fetchMovieDetails } = useMovieDetails();

const detailItems = [
  {
    name: "Язык оригинала",
    getValue: () => haveDetails(movieDetails.value?.language),
  },
  {
    name: "Бюджет",
    getValue: () => formatMovieBudget(movieDetails.value?.budget),
  },
  {
    name: "Выручка",
    getValue: () => formatMovieBudget(movieDetails.value?.revenue),
  },
  {
    name: "Режиссёр",
    getValue: () => haveDetails(movieDetails.value?.director),
  },
  {
    name: "Продакшен",
    getValue: () => haveDetails(movieDetails.value?.production),
  },
  {
    name: "Награды",
    getValue: () => haveDetails(movieDetails.value?.awardsSummary),
  },
];

function haveDetails(detail: string | number | undefined) {
  if (!detail || detail === null || undefined) {
    return " --- ";
  } else return detail;
}

onMounted(() => {
  fetchMovieDetails();
});
</script>

<template>
  <section>
    <div class="block-all-details-movie">
      <MovieInfoCard :movie="movieDetails" />
    </div>
  </section>
  <section>
    <div class="block-more-detail">
      <h2 class="title-about-movie second-title">О фильме</h2>
      <ul class="list-detail-movie">
        <li
          v-for="(item, index) in detailItems"
          :key="index"
          class="item-list-detail-movie"
        >
          <div class="block-title-detail">
            <span class="movie-label"> {{ item.name }}</span>
            <div class="movie-dash"></div>
          </div>
          <span class="movie-detail"> {{ item.getValue() }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.block-more-detail {
  padding: 32px 0;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.list-detail-movie {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.item-list-detail-movie {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  align-items: baseline;
  color: #fff;
}

.movie-label {
  font-size: 14px;
  line-height: 20px;
  color: #ffffff80;
}

.movie-detail {
  font-size: 18px;
  line-height: 24px;
}

.block-title-detail {
  display: flex;
  flex-wrap: nowrap;
  align-items: baseline;
  width: 60%;
}

.movie-dash {
  display: none;
}

@media (min-width: 1024px) {
  .block-more-detail {
    gap: 64px;
    padding: 0;
  }

  .item-list-detail-movie {
    flex-direction: row;
  }

  .list-detail-movie {
    gap: 24px;
    width: 50%;
  }

  .movie-label {
    white-space: nowrap;
    color: #fff;
    font-size: 18px;
    line-height: 24px;
  }

  .movie-dash {
    display: inline-block;
    flex: 1;
    margin: 0 7px;
    border-bottom: 1px dashed #ffffff80;
  }
}
</style>
