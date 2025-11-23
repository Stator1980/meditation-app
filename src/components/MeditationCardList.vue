<script setup lang="ts">
import { useMeditationStore } from "@/stores/meditation.store";
import { onMounted } from "vue";
import MeditationCard from "./MeditationCard.vue";

const store = useMeditationStore();

onMounted(() => {
  store.fetchMeditations();
  //console.log(store.meditations);
});
</script>

<template>
  <div class="card-list">
    <div class="list-item" v-for="item in store.meditations" :key="item.id">
      <MeditationCard
        :title="item.title"
        :description="item.description"
        :duration_min="item.duration_min"
      />
    </div>
  </div>
</template>

<style scoped>
.card-list {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  align-content: flex-start;
  margin-top: 30px;
}

.list-item {
  list-style: none;
}
</style>
