<script lang="ts" setup>
import { ref, computed, onMounted } from "vue";
import { useAuthStore } from "../stores/authorizedUser";
import LikeIcon from "../components/icons/LikeIcon.vue";
import UserIcon from "../components/icons/UserIcon.vue";

const userStore = useAuthStore();

const isMobile = ref(false);
const breakpoint = 1024;

const checkScreenSize = () => {
  isMobile.value = window.innerWidth < breakpoint;
};

const textSetting = computed(() => {
  return isMobile.value ? "Настройки" : "Настройка аккаунта";
});

const textFavorite = computed(() => {
  return isMobile.value ? "Избранное" : "Избранные фильмы";
});

onMounted(() => {
  checkScreenSize();
  window.addEventListener("resize", checkScreenSize);
});
</script>

<template>
  <div class="container">
    <div v-if="userStore.isAuthorized" class="title-block">
      <h1 class="main-title">Мой аккаунт</h1>
      <div class="container-links">
        <RouterLink
          :to="{ name: 'user-favorites-movies' }"
          class="nav-link favorite-link"
          active-class="nav-link-active"
        >
          <like-icon></like-icon>
          <span>{{ textFavorite }} </span>
        </RouterLink>
        <RouterLink
          :to="{ name: 'user-profile-settings' }"
          class="nav-link settings-link"
          active-class="nav-link-active"
        >
          <user-icon></user-icon>
          <span> {{ textSetting }}</span>
        </RouterLink>
      </div>
      <RouterView></RouterView>
    </div>
    <RouterLink to="/"></RouterLink>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.title-block {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 16px 0;
}

.container-links {
  display: flex;
  gap: 24px;
  color: #fff;
  font-size: 24px;
}

.settings-link,
.favorite-link {
  display: flex;
  gap: 8px;
  align-items: center;
}

.nav-link {
  border-bottom: 1.5px solid transparent;
  transition: border 0.2s ease-in-out;
}

.nav-link:hover {
  border-bottom: 1.5px solid #dc5dfc;
}

.nav-link-active {
  border-bottom: 1.5px solid #dc5dfc;
}

@media (min-width: 1024px) {
  .container-links {
    gap: 45px;
  }
}

@media (min-width: 1280px) {
  .title-block {
    gap: 64px;
  }
}
</style>
