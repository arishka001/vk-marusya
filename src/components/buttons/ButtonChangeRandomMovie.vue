<script setup lang="ts">
import ChangeIcon from "../icons/ChangeIcon.vue";
const emit = defineEmits(["change-movie"]);
</script>

<template>
  <button class="btn-change-movie" @click="emit('change-movie')">
    <change-icon class="change-icon"></change-icon>
  </button>
</template>

<style scoped>
.btn-change-movie {
  display: flex;
  align-items: center;
  justify-items: center;
  padding: 16px 22px;
  background-color: #393b3c;
  transition: background-color 0.3s ease;
  border: 1px solid #00000066;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
}

.btn-change-movie:hover {
  background-color: #202222;
}

.change-icon {
  width: 25px;
  height: 25px;
}
</style>
