<script setup lang="ts">
import IconPleer from '@/icons/IconPleer.vue';
import ButtonIcon from './ButtonIcon.vue';
import LabelCard from './LabelCard.vue';
import { useRouter } from 'vue-router';
import type { Meditation } from '@/interfaces/meditation.interface';

const router = useRouter();
const MEDITETION_STORE_KEY = 'meditetion-store';

const {
  title = 'пусто',
  description = 'нет',
  duration_min = 5,
} = defineProps<{
  title: string;
  description: string;
  duration_min: number;
}>();

function playMeditation() {
  const med = <Meditation>{
    title: title,
    description: description,
    duration_min: duration_min,
  };

  console.log(med);
  localStorage.setItem(MEDITETION_STORE_KEY, JSON.stringify(med));

  router.push({ name: 'meditetion' });
}
</script>

<template>
  <div class="card">
    <div class="card-content">
      <LabelCard class-name="large">{{ title }}</LabelCard>
      <LabelCard class-name="middle">{{ description }}</LabelCard>
      <div class="card-bottom">
        <ButtonIcon @click="playMeditation">
          Начать
          <IconPleer />
        </ButtonIcon>
        <LabelCard class-name="small">{{ duration_min }} мин.</LabelCard>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  max-width: 340px;
  height: 170px;
  border-radius: 20px;
  background: var(--color-card-bg);
}

.card-content {
  padding-left: 30px;
  padding-right: 30px;
  padding-top: 20px;
}
.card-bottom {
  padding-top: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
