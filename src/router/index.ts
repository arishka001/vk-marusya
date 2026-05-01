import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import GenresView from "../views/GenresView.vue";
import MovieDetailPage from "../components/movie/MovieDetailPage.vue";
import MoviesByGenre from "../components/movie/MoviesByGenre.vue";
import UserProfilePage from "../views/UserProfilePage.vue";
import FavoriteMovies from "../components/movie/FavoriteMovies.vue";
import AccountSettings from "../components/AccountSettings.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/genres",
      name: "genres",
      component: GenresView,
    },
    {
      path: "/genre/:genreName",
      name: "genre-movie",
      component: MoviesByGenre,
      props: true,
    },
    {
      path: "/movie/:id",
      name: "movie-detail",
      component: MovieDetailPage,
      props: (route) => ({ movieId: Number(route.params.id) }),
    },
    {
      path: "/profile",
      name: "user-profile",
      component: UserProfilePage,
      redirect: {
        name: "user-favorites-movies",
      },

      children: [
        {
          path: "favorites",
          name: "user-favorites-movies",
          component: FavoriteMovies,
        },
        {
          path: "settings",
          name: "user-profile-settings",
          component: AccountSettings,
        },
      ],
    },
  ],
});

export default router;
