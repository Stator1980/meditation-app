<script setup lang="ts">
const { size = 13, class_width = 'button-icon' } = defineProps<{
  size?: number;
  class_width?: string;
}>();
</script>

<template>
  <button :class="class_width" :style="{ width: `${size}px`, height: `${size}px` }">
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

.button-icon-small {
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
</style>
