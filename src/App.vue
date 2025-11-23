<script setup lang="ts">
import MeditationCardList from "./components/MeditationCardList.vue";
</script>

<template>
  <div class="app">
    <div class="welcome">Добро пожаловать, Наталья!</div>
    <MeditationCardList />
  </div>
</template>

<style scoped>
.app {
  background: var(--color-bg);
  display: flex;
  min-height: 830px;
  gap: 20px;
  max-width: 1300px;
  margin: 50px auto 0 auto;
}
.welcome {
  min-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--color-text);
  width: 400px;
  height: 41px;
  font-family: Alegreya;
  font-weight: 500;
  font-size: 30px;
}
</style>
