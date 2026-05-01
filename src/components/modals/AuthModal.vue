<script setup lang="ts">
import { ref, watch, computed } from "vue";
import { useAuthStore } from "../../stores/authorizedUser";
import CloseIcon from "../icons/CloseIcon.vue";
import MailIcon from "../icons/MailIcon.vue";
import UserIcon from "../icons/UserIcon.vue";
import PasswordIcon from "../icons/PasswordIcon.vue";
import InputForm from "../auth-modal/InputForm.vue";

defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(["close"]);

const userStore = useAuthStore();

const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const name = ref("");
const surname = ref("");
const errorText = ref("");
const isRegistering = ref(false);
const formAttempted = ref(false);

function getErrorClass(field: string) {
  return isEmpty(field) && formAttempted.value ? "error-border" : "";
}

const fields = computed(() => [
  {
    model: email,
    id: "email",
    placeholder: "sample@domain.ru",
    type: "email",
    iconComponent: MailIcon,
    show: () => true,
  },
  {
    model: name,
    id: "name",
    placeholder: "Имя",
    type: "text",
    iconComponent: UserIcon,
    show: () => isRegistering.value,
  },
  {
    model: surname,
    id: "surname",
    placeholder: "Фамилия",
    type: "text",
    iconComponent: UserIcon,
    show: () => isRegistering.value,
  },
  {
    model: password,
    id: "password",
    placeholder: "Пароль",
    type: "password",
    iconComponent: PasswordIcon,
    show: () => true,
  },
  {
    model: confirmPassword,
    id: "confirm-password",
    placeholder: "Подтвердите пароль",
    type: "password",
    iconComponent: PasswordIcon,
    show: () => isRegistering.value,
  },
]);

function closeModal() {
  emit("close");
  email.value = "";
  password.value = "";
  name.value = "";
  surname.value = "";
  isRegistering.value = false;
  formAttempted.value = false;
}

watch(
  () => userStore.isAuthorized,
  (isAuthNewValue) => {
    if (isAuthNewValue) {
      closeModal();
    }
  }
);

function isEmpty(field: string) {
  return !field;
}

function toggleMode() {
  isRegistering.value = !isRegistering.value;
  email.value = "";
  password.value = "";
  name.value = "";
  surname.value = "";
  errorText.value = "";
  formAttempted.value = false;
}

async function submitForm() {
  userStore.errorMessage = null;
  formAttempted.value = true;
  userStore.successRegistration = false;

  if (isEmpty(email.value) || isEmpty(password.value)) {
    return;
  }

  let loginDataToSend = {
    email: email.value,
    password: password.value,
  };

  if (isRegistering.value) {
    if (password.value == confirmPassword.value) {
      errorText.value = "";
    } else {
      errorText.value = "Пароли не совпадают";
      return;
    }

    if (isEmpty(name.value) || isEmpty(surname.value)) {
      return;
    }

    const registrationDataToSend = {
      email: email.value,
      password: password.value,
      name: name.value,
      surname: surname.value,
    };

    const success = await userStore.registerUser(registrationDataToSend);
    if (success) {
      toggleMode();
      isRegistering.value = false;
    } else {
      errorText.value = userStore.errorMessage ?? "";
      return;
    }
  } else {
    const login = await userStore.loginUser(loginDataToSend);
    if (login) {
      errorText.value = "";
      closeModal();
    } else {
      errorText.value = userStore.errorMessage ?? "";
      return;
    }
  }
}
</script>

<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <button class="modal-close-btn" @click="closeModal">
        <close-icon></close-icon>
      </button>
      <img src="/black-logo.svg" alt="" class="svg-logo" />
      <form @submit.prevent="submitForm" class="form-auth">
        <h2 class="registration-title">
          {{
            isRegistering
              ? "Регистрация"
              : userStore.successRegistration
              ? "Регистрация завершена"
              : ""
          }}
        </h2>
        <p v-if="userStore.successRegistration" class="text-true-registration">
          Используйте вашу электронную почту для входа
        </p>
        <div class="block-input" v-if="!userStore.successRegistration">
          <template v-for="field in fields">
            <InputForm
              :dop-class="getErrorClass(field.model.value)"
              v-if="field.show?.()"
              :type="field.type"
              :id="field.id"
              v-model="field.model.value"
              required
              :placeholder="field.placeholder"
            >
              <template #default="{ color }">
                <component
                  :is="field.iconComponent"
                  class="svg-input"
                  :color="color"
                ></component>
              </template>
            </InputForm>
          </template>
        </div>
        <div class="error-message" v-if="errorText">
          {{ errorText }}
        </div>
        <button
          type="submit"
          class="submit-btn base-blue-button"
          :disabled="userStore.isLoading"
        >
          {{
            userStore.isLoading
              ? "Обработка..."
              : isRegistering
              ? "Создать аккаунт"
              : "Войти"
          }}
        </button>
      </form>

      <div class="toggle-mode" v-if="!userStore.successRegistration">
        <button type="button" @click="toggleMode" class="toggle-btn">
          {{ !isRegistering ? "Регистрация" : "У меня есть пароль" }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.error-border {
  border: 1px solid red;
  outline: none;
}

.modal-content {
  position: relative;
  background-color: white;
  padding: 32px 20px;
  border-radius: 24px;
  width: fit-content;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.svg-logo {
  margin: 32px auto;
  width: 132px;
}

.registration-title {
  color: #000;
  font-size: 24px;
  text-align: center;
}

.form-auth {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 24px;
}

.block-input {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 290px;
}

.form-auth input {
  width: 100%;
  font-size: 18px;
  color: #000;
  background-color: white;
  border: 1px var(--gray-color) solid;
  border-radius: 8px;
  padding: 16px 52px;
}

.form-auth input:hover {
  border: 1px var(--hover-color) solid;
  transition: border 0.3s ease;
}

.modal-close-btn {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  top: 20px;
  right: 20px;
  padding: 0;
  background: none;
  border: none;

  color: black;
  transition: color 0.3s ease;
}

.form-input {
  position: relative;
  display: flex;
}

.text-true-registration {
  font-size: 18px;
  text-align: center;
  color: black;
}

.svg-input {
  position: absolute;
  left: 16px;
  top: 16px;
  display: inline-block;
  transition: color 0.3s ease;
}

.modal-close-btn:hover {
  color: #333;
}
.error-message {
  font-size: 14px;
  color: red;
}

.submit-btn {
  margin-top: 10px;
}

.toggle-btn {
  background-color: transparent;
  padding: 0;
  font-size: 18px;
  font-weight: 700;
  color: #000;
}

@media (min-width: 1024px) {
  .modal-content {
    padding: 64px 40px;
  }

  .modal-close-btn {
    background-color: #fff;
    border-radius: 50px;
    width: 48px;
    height: 48px;
    right: -70px;
    top: 0;
  }

  .block-input {
    width: 340px;
  }

  .svg-logo {
    margin: 0;
    margin-bottom: 30px;
    width: 156px;
  }
}
</style>
