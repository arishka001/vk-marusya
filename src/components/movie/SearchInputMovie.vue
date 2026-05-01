<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from "vue";
import type { Movie } from "../../types/movie";
import { useMovieSearch } from "../../composables/useMovieSearch";
import MovieMetadata from "./movie-card/MovieMetadata.vue";
import CloseIcon from "../icons/CloseIcon.vue";
import SearchIcon from "../icons/SearchIcon.vue";

const { searchQuery, searchResults, isLoading, error } = useMovieSearch();

const isDropdownVisible = ref(false);
const isSearchActive = ref(false);
const isMobile = ref(window.innerWidth < 1024);
const showInput = ref(false);

defineProps<{
  isDropdownVisibleFromParent?: boolean;
}>();

const emit = defineEmits<{
  (e: "selectResult", result: Movie): void;
  (e: "focus"): void;
  (e: "closeDropdown"): void;
}>();

const searchInputRef = ref<HTMLInputElement | null>(null);

const focusInput = () => {
  nextTick(() => {
    searchInputRef.value?.focus();
  });
};

const toggleSearch = () => {
  isSearchActive.value = true;
  if (isSearchActive.value) {
    focusInput();
    isDropdownVisible.value = true;
  }
};

const cleanSearch = () => {
  searchQuery.value = "";
};

const handleFocus = () => {
  if (searchQuery.value.trim()) {
    isDropdownVisible.value = true;
  }
};

const handleClickOutside = (event: MouseEvent) => {
  if (event.target instanceof Element) {
    const searchBlock = event.target.closest(".block-search");
    if (!searchBlock) {
      closeDropdown();
    }
  }
};

const closeDropdown = () => {
  isDropdownVisible.value = false;
};

const selectResult = (result: Movie) => {
  emit("selectResult", result);
  closeDropdown();
};

const openSearchModal = () => {
  showInput.value = true;
};

const closeSearchModal = () => {
  if (isMobile.value) {
    showInput.value = false;
  }
  searchQuery.value = "";
};

const handleResize = () => {
  isMobile.value = window.innerWidth < 1024;
  if (!isMobile.value) {
    showInput.value = true;
  } else {
    showInput.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
  window.addEventListener("resize", handleResize);
  handleResize();
});
onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
  window.removeEventListener("resize", handleResize);
});

const handleItemClick = (result: Movie) => {
  selectResult(result);
  closeSearchModal();
};

const showDropdownContent = computed(() => {
  return (
    isLoading.value || searchResults.value.length > 0 || error.value !== null
  );
});
</script>

<template>
  <div class="block-search">
    <div class="block-fixed" v-if="showInput" @click.self="closeSearchModal">
      <div class="search-input-wrapper">
        <div class="block-input">
          <input
            id="input-search"
            class="input-search"
            type="text"
            placeholder="Поиск"
            v-model="searchQuery"
            @focus="handleFocus"
            @click="toggleSearch"
          />
          <search-icon
            :color="'#FFFFFF80'"
            class="icon-search-input"
          ></search-icon>
          <button
            @click="cleanSearch"
            class="button-close-search"
            v-if="isSearchActive && searchQuery"
          >
            <close-icon :color="'#fff'" v-if="isSearchActive"></close-icon>
          </button>
        </div>
        <div
          class="search-dropdown"
          :style="{ display: isDropdownVisible ? 'flex' : 'none' }"
          v-if="isDropdownVisible && showDropdownContent"
        >
          <div v-if="isLoading">Загрузка...</div>
          <div v-else-if="error" class="error-message">{{ error }}</div>
          <ul v-else-if="searchResults.length > 0" class="list-search-movie">
            <li
              v-for="movie in searchResults"
              :key="movie.id"
              @click="() => handleItemClick(movie)"
              title="Подробности о фильме"
            >
              <RouterLink
                :to="{ name: 'movie-detail', params: { id: movie.id } }"
                class="item-search-movie"
              >
                <img :src="movie.posterUrl" alt="" class="poster-movie" />
                <div class="info-block">
                  <MovieMetadata :movie="movie"></MovieMetadata>
                  <h2 class="title-movie">{{ movie.title }}</h2>
                </div>
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <search-icon
      v-if="isMobile"
      @click="openSearchModal"
      class="icon-search"
    ></search-icon>
  </div>
</template>

<style scoped>
.block-search {
  display: flex;
  align-items: center;
  position: relative;
}

.icon-search {
  display: block;
  cursor: pointer;
  width: 20px;
}

:deep(.rating-block) {
  padding: 2px 8px;
  font-size: 12px;
}

:deep(.meta-block) {
  grid-gap: 12px;
  flex-wrap: wrap;
}

:deep(.star-svg) {
  width: 10px;
}

.block-fixed {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  z-index: 1000;
  padding: 16px 20px;
  align-items: start;
  justify-content: center;
  box-sizing: border-box;
}

.button-close-search {
  position: absolute;
  display: flex;
  width: 13px;
  top: 18px;
  right: 18px;
  background-color: transparent;
  padding: 0;
}

.block-input {
  position: relative;
  display: flex;
  width: 100%;
}

.icon-search-input {
  position: absolute;
  top: 30%;
  left: 18px;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  width: 100%;
  margin: 0 auto;
  max-width: 450px;
  align-items: center;
}

.input-search {
  display: inline-block;
  font-size: 20px;
  width: 100%;
  padding: 16px;
  padding-left: 52px;
  border-radius: 8px;
  border: none;
  outline: none;
}

.search-dropdown {
  display: flex;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: #393b3c;
  border-radius: 8px;
  padding: 24px 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  height: fit-content;
  overflow-y: none;
  margin-top: 8px;
}

.list-search-movie {
  display: flex;
  gap: 16px;
  width: 100%;
  overflow-x: scroll;
}

.item-search-movie {
  display: flex;
  width: 220px;
  flex-direction: column;
  gap: 16px;
}

.rating-block.rating-search-block {
  padding: 2px 8px;
  font-size: 12px;
}

.info-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.title-movie {
  font-size: 18px;
  line-height: 24px;
  font-weight: 700;
  text-wrap: wrap;
}

.poster-movie {
  width: 75%;
  object-fit: contain;
}

@media (min-width: 768px) {
  .icon-search {
    width: 26px;
  }
}

@media (min-width: 1024px) {
  .block-search {
    position: relative;
    width: 100%;
  }

  .search-dropdown {
    margin-left: 90px;
  }

  .list-search-movie {
    flex-direction: column;
    overflow-x: hidden;
  }

  .block-fixed {
    display: block;
    position: relative;
    padding: 0;
    background-color: transparent;
  }

  .item-search-movie {
    width: 100%;
    flex-direction: row;
  }

  .poster-movie {
    width: 40px;
  }

  .button-close-search {
    top: 15px;
  }

  .input-search {
    padding: 12px 52px;
  }

  .search-input-wrapper {
    max-width: none;
  }

  .icon-search {
    position: absolute;
    left: 18px;
  }

  .icon-search path {
    fill: #ffffff80;
  }
}
@media (min-width: 1280px) {
  .input-search {
    display: inline-block;
    font-size: 24px;
    line-height: 32px;
  }

  .button-close-search {
    top: 18px;
  }
}
</style>
