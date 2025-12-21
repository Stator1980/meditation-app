<script setup lang="ts">
//https://github.com/misalima/timer-app/blob/main/src/components/Timer.vue
import { computed, ref, watch } from 'vue';

const clock = ref('00:00');
const props = defineProps<{
  duration: number;
  isStarted: boolean;
}>();

const emit = defineEmits<{
  (e: 'stop'): void;
}>();

let intervalId: number;

const isStarted = computed(() => {
  return props.isStarted;
});

const duration = computed(() => {
  return props.duration;
});

let storedDuration = props.duration;

const startTimer = function () {
  // console.log(storedDuration);
  intervalId = setInterval(() => {
    if (storedDuration <= 0) {
      clearInterval(intervalId);
      emit('stop');
    } else {
      // console.log(storedDuration);
      updateDisplay(storedDuration - 1);
      storedDuration--;
    }
  }, 1000);
};

const stopTimer = function () {
  clearInterval(intervalId);
  emit('stop');
};

function updateDisplay(time: number) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  const minuteString = minutes < 10 ? '0' + minutes : minutes;
  const secondsString = seconds < 10 ? '0' + seconds : seconds;

  clock.value = `${minuteString}:${secondsString}`;
}

watch(duration, () => {
  storedDuration = duration.value;
  updateDisplay(storedDuration);
});
watch(isStarted, () => {
  if (isStarted.value) {
    startTimer();
  } else {
    stopTimer();
  }
});
</script>

<template>
  {{ clock }}
</template>

<style scoped></style>
