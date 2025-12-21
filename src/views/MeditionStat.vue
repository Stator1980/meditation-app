<script setup lang="ts">
import MeditetionCardStat from '@/components/MeditetionCardStat.vue';
import TopMenu from '@/components/TopMenu.vue';
import type { Stat } from '@/interfaces/stat.interface';
import { useProfileStore } from '@/stores/profileStore';
import { useStatStore } from '@/stores/stat.store';
import { onMounted, ref } from 'vue';

const profileStore = useProfileStore();
const stat = ref<Stat>();

const store = useStatStore();

onMounted(() => {
  store.fetchStatMeditations();
  let user_id = 0;
  if (profileStore.getProfile) {
    user_id = profileStore.getProfile.id;
  }
  //stat.value = store.stats.find((item) => item.user_id == user_id);
  stat.value = store.stats[0];
  console.log('USER_ID=' + user_id);
  console.log(stat.value);
  console.log(store.stats);
});
</script>

<template>
  <div class="meditetioncardstat">
    <TopMenu />
    <div class="meditetioncardstat-box">
      <div class="meditetioncardstat-list">
        <MeditetionCardStat
          v-if="stat"
          :value="stat.duration_min"
          name="Минут медитации"
          statbackground="stat-background-med"
        />
        <MeditetionCardStat
          v-if="stat"
          :value="stat.feeling_calm"
          name="Спокойных дней"
          statbackground="stat-background-calm"
        />
        <MeditetionCardStat
          v-if="stat"
          :value="stat.feeling_relax"
          name="Расслабленных дней"
          statbackground="stat-background-relax"
        />
        <MeditetionCardStat
          v-if="stat"
          :value="stat.feeling_focus"
          name="Фокусированных дней"
          statbackground="stat-background-focus"
        />
        <MeditetionCardStat
          v-if="stat"
          :value="stat.feeling_anxiety"
          name="Тревожных дней"
          statbackground="stat-background-anxiety"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.meditetioncardstat {
  background: var(--color-bg);
  max-width: 1300px;
  margin: 50px auto 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  min-height: 830px;
}
.meditetioncardstat-box {
  display: flex;
  width: 100%;
  justify-content: center;
}
.meditetioncardstat-list {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(3, 1fr);
}
</style>
