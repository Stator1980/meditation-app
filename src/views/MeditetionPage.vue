<script setup lang="ts">
import ButtonIcon from '@/components/ButtonIcon.vue';
import TopMenu from '../components/TopMenu.vue';
import TimerMeditation from '@/components/TimerMeditation.vue';
import { onMounted, ref } from 'vue';
import type { Meditation } from '@/interfaces/meditation.interface';
import { useMeditationStore } from '@/stores/meditation.store';

const MEDITETION_STORE_KEY = 'meditetion-store';
const meditionStore = useMeditationStore();

const meditetion = ref<Meditation>();

const timeInput = ref('00:00');
const isStarted = ref(false);
const updatedDuration = ref(0);

onMounted(() => {
  let str = '00:00';

  const initialValue = localStorage.getItem(MEDITETION_STORE_KEY);
  if (initialValue && initialValue != 'undefined') {
    meditetion.value = JSON.parse(initialValue);

    const duration = meditetion.value?.duration_min;
    console.log(duration);

    if (duration) {
      if (duration < 10) {
        str = '0' + duration + ':00';
      } else {
        str = duration + ':00';
      }
    }
  }
  console.log(meditetion.value);
  timeInput.value = str;
  setDuration(timeInput.value);
  startClock();
});

function setDuration(timeInput: string) {
  console.log('TT-' + timeInput);
  const minutes = parseInt(timeInput.slice(0, 2));
  const seconds = parseInt(timeInput.slice(3, 5));

  const time = seconds + minutes * 60;

  if (time >= 0 && time < 3600) {
    updatedDuration.value = time;
    console.log(updatedDuration.value);
  } else {
    alert('Invalid input! Enter a positive number');
  }
}

// function addDuration(time: number) {
//   updatedDuration.value += time;
// }

function startClock() {
  if (!isStarted.value) {
    if (updatedDuration.value > 0) {
      // console.log('toggle');
      isStarted.value = true;
      // timeInput.value = '00:00';
    }
  }
}

function stopClock() {
  if (isStarted.value) {
    setDuration('00:00');
    isStarted.value = false;
  }
}

function pauseClock() {
  isStarted.value = !isStarted.value;
}

function resetClock() {
  setDuration(timeInput.value);
  startClock();
}

function saveTimeMedition() {
  if (meditetion?.value?.duration_min) {
    const message = meditionStore.addTimeMedition('duration_min', meditetion.value.duration_min);
    console.log(meditetion.value.duration_min);
    console.log(message);
  }
}
</script>

<template>
  <div class="meditation">
    <TopMenu />
    <div class="meditation-main">
      <div class="meditation-main-timer">
        <img src="../icons/album_art.png" class="meditation-main__logo" alt="logo" />
        <div class="meditation-main-timer-count">
          <TimerMeditation
            :duration="updatedDuration"
            :is-started="isStarted"
            @stop="saveTimeMedition"
          />
        </div>
      </div>

      <div class="meditation-name">{{ meditetion?.title }}</div>
      <div class="meditation-des">{{ meditetion?.description }}</div>
      <div class="meditation-actions">
        <ButtonIcon class_width="button-icon-small" @click="stopClock()">
          <img src="../icons/icon_stop.png" alt="stop" style="width: 24px; height: 24px" />
        </ButtonIcon>
        <ButtonIcon class_width="button-icon-small" @click="pauseClock()">
          <img src="../icons/icon_pause.png" alt="pause" style="width: 75px; height: 75px" />
        </ButtonIcon>
        <ButtonIcon class_width="button-icon-small" @click="resetClock()">
          <img src="../icons/icon-repeat.png" alt="repeat" style="width: 24px; height: 24px" />
        </ButtonIcon>
      </div>
    </div>
  </div>
</template>

<style scoped>
.meditation {
  background: var(--color-bg);
  max-width: 1300px;
  margin: 50px auto 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  min-height: 830px;
}
.meditation-main {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.meditation-main__logo {
  width: 250px;
  height: 250px;
}

.meditation-main-timer-count {
  color: var(--color-text);
  font-size: 44px;
  font-weight: 400;
  margin-left: 80px;
  margin-top: -160px;
}
.meditation-name {
  color: var(--color-text);
  font-size: 35px;
  font-weight: 500;
  margin-top: 120px;
}
.meditation-des {
  color: var(--color-text);
  font-size: 25px;
  font-weight: 400;
  opacity: 50%;
}
.meditation-actions {
  display: flex;
  gap: 70px;
  margin-top: 40px;
}
</style>
