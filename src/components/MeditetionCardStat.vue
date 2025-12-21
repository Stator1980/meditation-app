<script setup lang="ts">
const {
  value = 500,
  name = 'Минут медитации',
  statbackground = 'stat-background-med',
} = defineProps<{
  value: number;
  name: string;
  statbackground: string;
}>();
</script>

<template>
  <div :class="['stat', statbackground]">
    <div class="stat-value">{{ value }}</div>
    <div class="stat-param">{{ name }}</div>
  </div>
</template>

<style scoped>
.stat {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 300px;
  height: 200px;
  border-radius: 20px;
  align-items: end;
}
.stat-background-med {
  background: var(--color-stat-med);
  background-image: url('../icons/vector_med.png');
  background-repeat: no-repeat;
}
.stat-background-calm {
  background: var(--color-stat-calm);
  background-image: url('../icons/vector_calm.png');
  background-repeat: no-repeat;
}
.stat-background-relax {
  background: var(--color-stat-relax);
  background-image: url('../icons/vector_relax.png');
  background-repeat: no-repeat;
}
.stat-background-focus {
  background: var(--color-stat-focus);
  background-image: url('../icons/vector_focus.png');
  background-repeat: no-repeat;
}
.stat-background-anxiety {
  background: var(--color-stat-anxiety);
  background-image: url('../icons/vector_anxiety.png');
  background-repeat: no-repeat;
}
.stat-value {
  color: var(--color-text);
  font-size: 80px;
  font-weight: 700;
  margin-right: 30px;
}
.stat-background {
  margin-top: -37px;
}
.stat-param {
  color: var(--color-text);
  font-size: 18px;
  font-weight: 500;
  margin-right: 120px;
  margin-top: 10px;
}
</style>
