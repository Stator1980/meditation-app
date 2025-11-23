import { API_ROUTES, http } from "@/components/api";
import type { Meditation, Data } from "@/interfaces/meditation.interface";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useMeditationStore = defineStore("meditations", () => {
  const meditations = ref<Meditation[]>([]);

  async function fetchMeditations() {
    const { data } = await http.get<Data>(API_ROUTES.meditations);
    meditations.value = data.data.meditations;
  }

  return { meditations, fetchMeditations };
});
