<script setup lang="ts">
import ButtonText from '@/components/ButtonText.vue';
import { useRouter } from 'vue-router';

const router = useRouter();

function goToMainPage() {
  router.push({ name: 'login' });
}
</script>

<template>
  <div class="welcome">
    <div class="welcome-logo">
      <img src="../icons/welcome_logo.png" alt="logo" />
    </div>
    <div class="welcome-header">Добро пожаловать!</div>
    <div class="welcome-description">Медитируй и оставайся в фокусе, чтобы быть счастливым.</div>
    <ButtonText class="welcome-bt" @click="goToMainPage">Войти в приложение</ButtonText>
  </div>
</template>

<style scoped>
.welcome {
  width: 1280px;
  height: 832px;
  background-image: url('../icons/welcome_bg.png');
  margin: 50px auto 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.welcome-logo {
  margin-bottom: -100px;
}
.welcome-header {
  font-weight: 700;
  font-size: 34px;
  color: var(--color-text);
}
.welcome-description {
  text-align: center;
  width: 317px;
  height: 48px;
  font-weight: 500;
  font-size: 20px;
  color: var(--color-text);
}
.welcome-bt {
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
  margin-top: 80px;
}
</style>
