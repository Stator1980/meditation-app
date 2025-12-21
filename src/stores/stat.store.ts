import { API_ROUTES, client } from '@/api';
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Stat, StatResponse } from '@/interfaces/stat.interface';

export const useStatStore = defineStore('stats', () => {
  const stats = ref<Stat[]>([]);

  async function fetchStatMeditations() {
    const { data } = await client().get<StatResponse>(API_ROUTES.stats);
    stats.value = data.data.stats;
  }

  return { stats, fetchStatMeditations };
});
