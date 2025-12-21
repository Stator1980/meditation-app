<script setup lang="ts">
import ButtonText from '@/components/ButtonText.vue';
import InputString from '@/components/InputString.vue';
import { useAuthStore } from '@/stores/auth.store';
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const form = ref<{ username?: string; password?: string }>({});
const authStore = useAuthStore();
const router = useRouter();

watch(
  () => authStore.getToken,
  () => {
    if (authStore.getToken) {
      router.push({ name: 'main' });
    }
  }
);

function onSubmit(event: Event) {
  event.preventDefault();
  if (!form.value.username || !form.value.password) {
    return;
  }
  authStore.login(form.value.username, form.value.password);
  form.value = {};
}
</script>

<template>
  <div class="auth">
    <div class="auth__logo">
      <img src="../icons/welcome_logo.png" alt="logo" />
    </div>
    <form class="auth__form" @submit="onSubmit">
      <InputString v-model="form.username" class="auth__name" placeholder="Имя пользователя" />
      <InputString
        v-model="form.password"
        class="auth__password"
        placeholder="Пароль"
        type="password"
        autocomplete="false"
      />
      <div class="auth__reg">
        <div class="auth__reg_header">Еще не зарегистрированны?</div>
        <RouterLink class="auth__register" :to="`/register/`">Зарегистрироваться.</RouterLink>
      </div>

      <ButtonText class="auth__bt" type="submit">Войти в приложение</ButtonText>
    </form>
  </div>
</template>

<style scoped>
.auth {
  width: 1280px;
  height: 832px;
  background-image: url('../icons/welcome_bg.png');
  margin: 50px auto 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  justify-content: center;
}
.auth__logo {
  margin-bottom: -110px;
}

.auth__form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;
}

.auth__name {
  color: var(--color-text-login);
  font-weight: 400;
  font-size: 18px;
  min-width: 132px;
  background: none;
}
.auth__password {
  font-weight: 400;
  color: var(--color-text-login);
  font-size: 18px;
  min-width: 132px;
  background: none;
}
.auth__reg {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.auth__reg_header {
  color: var(--color-text-login);
  font-weight: 400;
  font-size: 16px;
}
.auth__register {
  color: var(--color-text-login);
  font-weight: 400;
  font-size: 16px;
}
.auth__bt {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 321px;
  height: 61px;
  border-radius: 10px;
  background: var(--color-bt-green);
  cursor: pointer;
  font-weight: 500;
  font-size: 25px;
  color: var(--color-text);
  margin-top: 10px;
}
</style>
