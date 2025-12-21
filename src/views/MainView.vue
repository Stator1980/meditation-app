<script setup lang="ts">
import MeditationCardList from '../components/MeditationCardList.vue';
import TopMenu from '../components/TopMenu.vue';
import UserProfile from '../components/UserProfile.vue';
</script>

<template>
  <div class="app">
    <TopMenu />
    <div class="app-main">
      <UserProfile />
      <MeditationCardList />
    </div>
  </div>
</template>

<style scoped>
.app {
  background: var(--color-bg);
  max-width: 1300px;
  margin: 50px auto 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.app-main {
  display: flex;
  min-height: 830px;
  gap: 20px;
}
</style>
