<script setup lang="ts">
import ButtonText from '@/components/ButtonText.vue';
import InputString from '@/components/InputString.vue';
import { useProfileStore } from '@/stores/profileStore';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const form = ref<{ email?: string; username?: string; password?: string }>({});
const profileStore = useProfileStore();
const router = useRouter();

function onSubmit(event: Event) {
  event.preventDefault();
  if (!form.value.email || !form.value.username || !form.value.password) {
    return;
  }
  profileStore.register(form.value.username, form.value.email, form.value.password);
  form.value = {};
  router.push({ name: 'login' });
}
</script>

<template>
  <div class="register">
    <div class="register__logo">
      <img src="../icons/welcome_logo.png" alt="logo" />
    </div>
    <form class="register__form" @submit="onSubmit">
      <InputString
        v-model="form.email"
        class="auth__name"
        placeholder="Электронная почта"
        autocomplete="false"
      />
      <InputString
        v-model="form.username"
        class="auth__name"
        placeholder="Имя пользователя"
        autocomplete="false"
      />
      <InputString
        v-model="form.password"
        class="auth__password"
        placeholder="Пароль"
        autocomplete="false"
      />
      <ButtonText class="register__bt" type="submit">Создать аккаунт</ButtonText>
    </form>
  </div>
</template>

<style scoped>
.register {
  width: 1280px;
  height: 832px;
  background-image: url('../icons/welcome_bg.png');
  margin: 50px auto 0 auto;
  display: flex;
  flex-direction: column;
  gap: 30px;
  align-items: center;
  justify-content: center;
}
.register__logo {
  margin-bottom: -110px;
}

.register__form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 52px;
}

.register__name {
  color: var(--color-text-login);
  font-weight: 400;
  font-size: 18px;
  min-width: 132px;
  background: none;
}
.register__password {
  font-weight: 400;
  color: var(--color-text-login);
  font-size: 18px;
  min-width: 132px;
  background: none;
}
.register__bt {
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
  margin-top: 50px;
}
</style>
