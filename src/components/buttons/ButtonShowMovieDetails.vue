<script setup lang="ts">
const emit = defineEmits(["view-details"]);
</script>

<template>
  <button class="btn-about-movie" @click="emit('view-details')">
    О фильме
  </button>
</template>

<style scoped>
.btn-about-movie {
  width: 100%;
  padding: 12px 22px;
  background-color: #393b3c;
  transition: background-color 0.3s ease;
  border: 1px solid #00000066;
  white-space: nowrap;
}

.btn-about-movie:hover {
  background-color: #202222;
}

@media (min-width: 768px) {
  .btn-about-movie {
    width: fit-content;
    padding: 12px 80px;
  }
}

@media (min-width: 1024px) {
  .btn-about-movie {
    width: 100%;
    padding: 12px;
    font-size: 18px;
    line-height: 24px;
  }
}

@media (min-width: 1280px) {
  .btn-about-movie {
    width: 50%;
    padding: 16px 48px;
  }
}
</style>
