<script setup lang="ts">
import { onMounted } from "vue";
import { RouterLink } from "vue-router";
import { useGenresMovie } from "../../composables/useGenresMovie";
import { toCapitalized } from "../../utils/formatters";

const { movieGenres, allGenres } = useGenresMovie();

onMounted(() => {
  allGenres();
});
</script>

<template>
  <section id="section-genres">
    <div class="container-genres">
      <h2 class="main-title">Жанры фильмов</h2>
      <ul class="list-genres">
        <li v-for="genre in movieGenres">
          <RouterLink
            :to="{ name: 'genre-movie', params: { genreName: genre } }"
            class="item-genres"
          >
            <img
              class="img-genre"
              :src="'/img/genres/' + genre + '.png'"
              :alt="genre + ' icon'"
            />
            <span class="genre-name">{{ toCapitalized(genre) }}</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.container-genres {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 16px 0;
}

.list-genres {
  display: grid;
  grid-template-columns: 1;
  grid-auto-rows: auto;
  gap: 24px;
  margin: 0 auto;
  justify-items: center;
  align-items: center;
}

.item-genres {
  display: flex;
  flex-direction: column;
  border-radius: 24px;
  width: 335px;
  height: auto;
  border: 1px solid #ffffff40;
  box-shadow: 0 0 80px 0 #ffffff54;
}

.item-genres:hover {
  box-shadow: 0 0 80px 20px #ffffff54;
  border: 1px solid #ffffff95;
  transition: ease-in-out 0.2s;
}

.img-genre {
  border-radius: 24px 24px 0 0;
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.genre-name {
  border-radius: 0 0 24px 24px;
  width: 100%;
  text-align: center;
  background-color: black;
  color: #fff;
  font-size: 24px;
  font-weight: 700;
  padding: 22px 0;
}

@media (min-width: 768px) {
  .list-genres {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }

  .item-genres {
    width: 100%;
  }
}

@media (min-width: 1024px) {
  .container-genres {
    gap: 64px;
    padding: 32px;
  }

  .list-genres {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1280px) {
  .container-genres {
    padding: 64px;
  }

  .list-genres {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
