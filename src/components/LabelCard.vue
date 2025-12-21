<script setup lang="ts">
const { className = 'large' } = defineProps<{ className: string }>();
</script>

<template>
  <div :class="className">
    <slot />
  </div>
</template>

<style scoped>
.large {
  color: var(--color-black);
  font-family: Alegreya;
  font-weight: 500;
  font-size: 25px;
}

.middle {
  color: var(--color-black);
  font-family: Alegreya;
  font-weight: 500;
  font-size: 15px;
}

.small {
  color: var(--color-bg);
  font-family: Alegreya;
  font-weight: 500;
  font-size: 15px;
}

.timer {
  color: var(--color-black);
  font-family: Alegreya;
  font-weight: 500;
  font-size: 25px;
}
</style>
