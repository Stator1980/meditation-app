<script setup lang="ts">
import IconMeditionPleer from '@/icons/IconMeditionPleer.vue';
import IconMeditionStat from '@/icons/IconMeditionStat.vue';
import IconMeditionExit from '@/icons/IconMeditionExit.vue';
import IconLogo from '@/icons/IconLogo.vue';
import { useAuthStore } from '@/stores/auth.store';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

function logout() {
  authStore.clearToken();
  router.push({ name: 'login' });
}
</script>

<template>
  <div class="top-menu">
    <IconLogo class="top-menu-logo" />
    <div class="top-menu-rigth">
      <div class="top-menu-rigth-button">
        <IconMeditionPleer />
        <RouterLink active-class="active-link" :to="`/main`"> Медитация </RouterLink>
      </div>
      <img src="../icons/line.png" class="top-menu-rigth-line" alt="Line" />
      <div class="top-menu-rigth-button">
        <IconMeditionStat />
        <RouterLink active-class="active-link" :to="`/stat`"> Статистика </RouterLink>
      </div>
      <img src="../icons/line.png" class="top-menu-rigth-line" alt="Line" />
      <div class="top-menu-rigth-button">
        <IconMeditionExit />
        <a href="#" @click="logout">Выход</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-menu {
  display: flex;
  justify-content: space-between;
  max-height: 180px;
  width: 100%;
}

.top-menu-logo {
  width: 255px;
  height: 250px;
}

.top-menu-rigth {
  display: flex;
  gap: 40px;
  align-items: center;
  margin-right: 110px;
  color: var(--color-text-inactive);
  font-size: 22px;
  font-weight: 400;
}

.top-menu-rigth-button {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
}
.top-menu-rigth-line {
  height: 92px;
  width: 3px;
}

.top-menu-rigth-button a {
  text-decoration: none;
  font-size: 11px;
  color: var(--color-text-inactive);
  font-size: 22px;
  font-weight: 400;
}

.top-menu-rigth-button a:hover,
.top-menu-rigth-button a.active-link {
  color: var(--color-text);
  font-size: 22px;
  font-weight: 400;
}
</style>
