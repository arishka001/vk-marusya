<script setup lang="ts">
const emit = defineEmits(["show-trailer"]);
</script>

<template>
  <button class="btn-trailer base-blue-button" @click="emit('show-trailer')">
    Трейлер
  </button>
</template>

<style scoped>
@media (min-width: 768px) {
  .btn-trailer {
    width: fit-content;
    padding: 12px 80px;
  }
}

@media (min-width: 1024px) {
  .btn-trailer {
    width: 100%;
    padding: 16px;
    max-width: none;
  }
}

@media (min-width: 1280px) {
  .btn-trailer {
    padding: 16px 48px;
    width: 100%;
  }
}
</style>
