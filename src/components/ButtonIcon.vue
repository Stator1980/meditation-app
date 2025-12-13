<script setup lang="ts">
const { size = 13 } = defineProps<{ size?: number }>();
</script>

<template>
  <button class="button-icon" :style="{ width: `${size}px`, height: `${size}px` }">
    <slot />
  </button>
</template>

<style scoped>
.button-icon {
  min-width: 111px;
  min-height: 39px;
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  cursor: pointer;
  border-radius: 10px;
  border: none;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text);
}

.button-icon:hover {
  background: var(--color-bg-inactive);
}
</style>
