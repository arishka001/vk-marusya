<script setup lang="ts">
import { useAuthStore } from "../stores/authorizedUser";
import { RouterLink } from "vue-router";
import { onMounted, ref, onUnmounted, computed } from "vue";
import { useAuthModalStore } from "../stores/authStore";
import SearchInputMovie from "./movie/SearchInputMovie.vue";
import GenresIcon from "./icons/GenresIcon.vue";
import UserIcon from "./icons/UserIcon.vue";

const windowWidth = ref(window.innerWidth);
const userStore = useAuthStore();
const authModalStore = useAuthModalStore();
const isDropdownVisible = ref(false);

function openAuthModal() {
  authModalStore.showAuthModal();
}

const updateWidth = () => {
  windowWidth.value = window.innerWidth;
};

const sizeProps = computed(() => {
  if (windowWidth.value < 768) {
    return { width: "20", height: "20" };
  } else {
    return { width: "26", height: "26" };
  }
});

const isVisible = computed(() => windowWidth.value < 1024);

onMounted(async () => {
  await userStore.getProfileData();
  window.addEventListener("resize", updateWidth);
});

onUnmounted(() => {
  window.removeEventListener("resize", updateWidth);
});
</script>

<template>
  <header>
    <div class="container">
      <div class="header-container">
        <RouterLink to="/" class="block-logo">
          <img src="/white-logo.svg" alt="logo" class="img-logo" />
        </RouterLink>

        <div class="header-right">
          <div class="header-center">
            <nav>
              <RouterLink
                to="/"
                class="main-link nav-link"
                active-class="nav-link-active"
              >
                Главная
              </RouterLink>
              <RouterLink
                to="/genres"
                class="genres-link nav-link"
                active-class="nav-link-active"
              >
                <genres-icon
                  alt="Жанры"
                  :="sizeProps"
                  v-if="isVisible"
                ></genres-icon>
                <span>Жанры</span></RouterLink
              >
            </nav>
            <SearchInputMovie
              :is-dropdown-visible="isDropdownVisible"
              @close-dropdown="isDropdownVisible = false"
              @focus="isDropdownVisible = true"
            ></SearchInputMovie>
          </div>

          <RouterLink
            class="block-user nav-link"
            to="#"
            v-if="!userStore.isAuthorized"
            @click.prevent="openAuthModal()"
          >
            <user-icon alt="Вход" :="sizeProps" v-if="isVisible"></user-icon>
            <span> Войти</span>
          </RouterLink>
          <RouterLink
            class="block-user nav-link logged-in-link"
            to="/profile"
            v-if="userStore.isAuthorized"
          >
            <user-icon alt="Профиль" :="sizeProps" v-if="isVisible"></user-icon>
            <span> {{ userStore.userName }}</span>
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
nav {
  display: flex;
  place-items: center;
  gap: 5px;
}

.header-container {
  width: 100%;
  padding: 20px 0;
  display: flex;
  place-items: center;
  justify-content: space-between;
}

.block-logo {
  display: flex;
  place-items: center;
}

.header-left {
  display: block;
}

.header-right {
  display: flex;
  justify-content: right;
  align-items: center;
  gap: 20px;
}

.header-center {
  display: flex;
  gap: 20px;
}

.nav-link-active img {
  fill: black;
}

.genres-link,
.block-user {
  display: flex;
  place-items: center;
}

.img-logo {
  width: 80px;
}

.main-link {
  display: none;
}

.genres-link span,
.block-user span {
  display: none;
}

.list-search-movie {
  display: flex;
  overflow-x: scroll;
  padding: 24px 20px;
  gap: 16px;
}

@media (min-width: 768px) {
  .img-logo {
    width: 110px;
  }
}

@media (min-width: 1024px) {
  .header-container {
    padding: 24px 0;
  }

  .img-logo {
    width: 120px;
  }

  .nav-link {
    border-bottom: 1.5px solid transparent;
    transition: border 0.2s ease-in-out;
  }

  .main-link {
    display: block;
  }

  .nav-link:hover {
    border-bottom: 1.5px solid #dc5dfc;
    transition: border ease-in-out 0.4s;
  }

  .nav-link-active {
    border-bottom: 1.5px solid #dc5dfc;
  }

  .genres-link span,
  .block-search input,
  .block-user span,
  .main-link {
    display: inline-block;
    font-size: 20px;
  }

  .block-search {
    position: relative;
    width: 100%;
  }

  .block-search input {
    width: 100%;
    padding: 10px 16px 10px 52px;
    border-radius: 8px;
    border: none;
    outline: none;
  }

  .block-logo {
    width: 25%;
    border: 0;
  }

  .header-right {
    width: 100%;
    justify-content: space-between;
    gap: 80px;
  }

  nav,
  .header-center {
    gap: 40px;
  }

  .header-center {
    width: 100%;
  }
}

@media (min-width: 1280px) {
  .block-logo {
    width: 21%;
  }

  .img-logo {
    width: 140px;
  }

  .genres-link span,
  .block-search input,
  .block-user span,
  .main-link {
    display: inline-block;
    font-size: 24px;
    line-height: 32px;
  }
}
</style>
