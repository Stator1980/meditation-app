import { API_ROUTES, client } from '@/api';
import type { Meditation, Data } from '@/interfaces/meditation.interface';
import type { FeelingResponse } from '@/interfaces/feeling.interface';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useMeditationStore = defineStore('meditations', () => {
  const meditations = ref<Meditation[]>([]);

  async function fetchMeditations() {
    const { data } = await client().get<Data>(API_ROUTES.meditations);
    meditations.value = data.data.meditations;
  }

  async function addTimeMedition(type: string, value: number) {
    const { data } = await client().post<FeelingResponse>(API_ROUTES.stats, {
      type,
      value,
    });
    console.log(data.message);

    if (data.status == 'success') {
      console.log(data.data.stat);
      return 'Статистика по времени сохранена!';
    } else {
      return 'Статистика по времени не сохранена!';
    }
  }

  return { meditations, fetchMeditations, addTimeMedition };
});
