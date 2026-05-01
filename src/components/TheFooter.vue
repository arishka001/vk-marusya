<script setup lang="ts">
import VkIcon from "./icons/VkIcon.vue";
import YoutubeIcon from "./icons/YoutubeIcon.vue";
import OkIcon from "./icons/OkIcon.vue";
import TelegramIcon from "./icons/TelegramIcon.vue";
</script>

<template>
  <footer>
    <div class="container">
      <div class="footer-container">
        <div class="block-social-media">
          <a class="item-social-media" href="https://vk.com/" target="_blank">
            <vk-icon />
          </a>
          <a
            class="item-social-media"
            href="https://youtube.com"
            target="_blank"
          >
            <youtube-icon />
          </a>
          <a class="item-social-media" href="https://ok.ru" target="_blank">
            <ok-icon />
          </a>
          <a
            class="item-social-media"
            href="https://web.telegram.org/a/"
            target="_blank"
          >
            <telegram-icon />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-container {
  padding: 24px 0;
}

.block-social-media {
  width: 100%;
  display: flex;
  gap: 24px;
  padding-bottom: 12px;
  justify-content: start;
}

.item-social-media {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.item-social-media img {
  width: 100%;
}

@media (min-width: 768px) {
  .footer-container {
    padding: 42px 0;
  }

  .block-social-media {
    padding: 0;
    justify-content: end;
  }

  .item-social-media {
    width: 36px;
    height: 36px;
  }
}
</style>
