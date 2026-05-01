<script setup lang="ts">
import { useAuthStore } from "../stores/authorizedUser";
import MailIcon from "./icons/MailIcon.vue";

const userStore = useAuthStore();
</script>

<template>
  <div class="main-container">
    <div class="container-info-user">
      <div class="block-name">
        <div class="block-circle">
          <span class="text-cicle">АД</span>
        </div>
        <div class="info-name">
          <p class="label-text">Имя Фамилия</p>
          <p class="user-name">
            {{ userStore.userName }} {{ userStore.userSurname }}
          </p>
        </div>
      </div>
      <div class="block-mail">
        <div class="block-circle svg-mail">
          <mail-icon alt="@" :color="'white'"></mail-icon>
        </div>
        <div class="info-email">
          <p class="label-text">Электронная почта</p>
          <p class="user-mail">{{ userStore.userEmail }}</p>
        </div>
      </div>
    </div>
    <button
      class="btn-logout base-blue-button"
      @click="userStore.logoutAccount()"
    >
      Выйти из аккаунта
    </button>
  </div>
</template>

<style scoped>
.main-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.container-info-user {
  display: flex;
  flex-direction: column;
  gap: 40px;
  place-items: start;
}

.block-mail,
.block-name {
  display: flex;
  gap: 16px;
}

.block-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 30px;
  background-color: #ffffff80;
  color: #fff;
  width: 48px;
  height: 48px;
  font-size: 24px;
  font-weight: 700;
}

.info-name,
.info-email {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: start;
}

.text-cicle {
  align-self: center;
  font-size: 24px;
}

.label-text {
  font-size: 14px;
  color: #ffffff80;
}

.user-mail,
.user-name {
  font-size: 18px;
  line-height: 24px;
  font-weight: 700;
  color: #fff;
}

.btn-logout {
  max-width: 400px;
}

@media (min-width: 1024px) {
  .label-text {
    color: #fff;
    font-size: 18px;
  }

  .main-container {
    gap: 64px;
  }

  .block-circle {
    width: 60px;
    height: 60px;
  }

  .user-mail,
  .user-name {
    font-size: 24px;
  }
  .btn-logout {
    max-width: none;
    width: 262px;
  }
}
</style>
