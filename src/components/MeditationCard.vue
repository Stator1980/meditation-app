<script setup lang="ts">
import IconPleer from "@/icons/IconPleer.vue";
import ButtonIcon from "./ButtonIcon.vue";
import LabelCard from "./LabelCard.vue";

const {
  title = "пусто",
  description = "нет",
  duration_min = 5,
} = defineProps<{
  title: string;
  description: string;
  duration_min: number;
}>();
</script>

<template>
  <div class="card">
    <div class="card-content">
      <LabelCard class-name="large">{{ title }}</LabelCard>
      <LabelCard class-name="middle">{{ description }}</LabelCard>
      <div class="card-bottom">
        <ButtonIcon>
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
