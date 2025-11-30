<script setup lang="ts">
const { iconName } = defineProps<{ iconName: string }>();

const icon = <string>(<unknown>new URL(`../icons/${iconName}`, import.meta.url));
</script>

<template>
  <div class="feeling-card">
    <div class="feeling-img">
      <img :src="icon" alt="Иконка самочувствия" />
    </div>
    <div class="feeling-label">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.feeling-card {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.feeling-img {
  width: 62px;
  height: 65px;
  border-radius: 20px;
  background: var(--color-bg-feeling);
  padding-top: 14px;
  padding-left: 13px;
}

.feeling-label {
  font-weight: 400;
  font-size: 12px;
  color: var(--color-text);
}
</style>
