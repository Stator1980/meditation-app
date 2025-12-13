import { API_ROUTES, client } from '@/api';
import type { FeelingResponse } from '@/interfaces/feeling.interface';
import { defineStore } from 'pinia';

//const FEELING_STORE_KEY = 'feeling-store';

export const useFeelingStore = defineStore('feeling', () => {
  async function add_feeling(type: string, value: number) {
    const { data } = await client().post<FeelingResponse>(API_ROUTES.stats, {
      type,
      value,
    });
    console.log(data.message);
    console.log('Статус: ' + data.status);
  }

  return { add_feeling };
});
