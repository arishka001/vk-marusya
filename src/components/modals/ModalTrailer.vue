<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import CloseIcon from "../icons/CloseIcon.vue";

const props = defineProps<{
  videoUrl: string | null;
  isOpen: boolean;
}>();

const isLoaded = ref(false);
const emit = defineEmits(["close"]);

function closeModal() {
  emit("close");
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") closeModal();
};

onMounted(() => document.addEventListener("keydown", handleKeydown));
onUnmounted(() => document.removeEventListener("keydown", handleKeydown));
</script>

<template>
  <div v-if="isOpen" class="modal-trailer-wrapper" @click.self="closeModal">
    <div class="modal-trailer-content">
      <div v-if="!isLoaded" class="spinner">
        <div class="spinner-inner"></div>
      </div>
      <iframe
        v-if="props.videoUrl"
        :src="props.videoUrl"
        @load="isLoaded = true"
        width="100%"
        height="100%"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        title="Movie trailer"
      ></iframe>
      <button class="modal-close-btn" @click="closeModal">
        <close-icon :color="'white'"></close-icon>
      </button>
    </div>
    <div class="modal-overlay" @click="closeModal"></div>
  </div>
</template>

<style scoped>
.modal-trailer-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  box-sizing: border-box;
}

.modal-trailer-content {
  position: relative;
  display: flex;
  gap: 24px;
  max-width: 400px;
  width: 100%;
  height: auto;
  border: 1px solid #ffffff80;
}
.video-loader {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  border-radius: 8px;
  z-index: 5;
}

.spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
}

.spinner-inner {
  width: 100%;
  height: 100%;
  border: 4px solid #393b3c;
  border-radius: 50%;
  border-top: 3px solid #fff;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.modal-trailer-content iframe {
  display: block;
  width: 100%;
  background-color: #393b3c;
  height: 220px;
}

.modal-close-btn {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  top: -40px;
  right: 0;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 1000;
  transition: color 0.3s ease;
}

@media (min-width: 768px) {
  .modal-trailer-content {
    max-width: 650px;
  }
  .modal-trailer-content iframe {
    height: 400px;
  }
}

@media (min-width: 1024px) {
  .modal-close-btn {
    right: -40px;
    top: 0;
  }
}
@media (min-width: 1280px) {
  .modal-trailer-content {
    max-width: 960px;
  }

  .modal-trailer-content iframe {
    height: 540px;
  }
}
</style>
