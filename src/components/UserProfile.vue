<script setup lang="ts">
import { useProfileStore } from '@/stores/profileStore';
import FeelingCard from './FeelingCard.vue';
import { useFeelingStore } from '@/stores/feeling.store';

const profileStore = useProfileStore();
const feelingStore = useFeelingStore();

function setFeeling(type: string, value: number) {
  const message = feelingStore.add_feeling(type, value);
  console.log(message);
}
</script>

<template>
  <div class="userprofile">
    <img src="../icons/profile.png" class="userprofile-photo" alt="Аватар" />
    <div class="userprofile-welcome">
      Добро пожаловать, {{ profileStore.getProfile?.username }}!
    </div>
    <div class="userprofile-heath">Как вы сегодня себя чувствуете?</div>
    <div class="userprofile-feelings">
      <FeelingCard icon-name="calm.png">
        <a href="#" @click="setFeeling('feeling_calm', 1)" class="userprofile-feelings-a"
          >Спокойно</a
        >
      </FeelingCard>
      <FeelingCard icon-name="relax.png">
        <a href="#" @click="setFeeling('feeling_relax', 1)" class="userprofile-feelings-a"
          >Раслаблено</a
        >
      </FeelingCard>
      <FeelingCard icon-name="focus.png">
        <a href="#" @click="setFeeling('feeling_focus', 1)" class="userprofile-feelings-a"
          >Фокусировано</a
        >
      </FeelingCard>
      <FeelingCard icon-name="anxious.png">
        <a href="#" @click="setFeeling('feeling_anxiety', 1)" class="userprofile-feelings-a"
          >Тревожно</a
        >
      </FeelingCard>
    </div>
  </div>
</template>

<style scoped>
.userprofile {
  min-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  color: var(--color-text);
  font-family: Alegreya;
  margin-left: 55px;
  margin-top: 25px;
}

.userprofile-welcome {
  width: 400px;
  height: 41px;
  font-weight: 500;
  font-size: 30px;
}

.userprofile-heath {
  width: 310px;
  height: 26px;
  font-weight: 400;
  font-size: 22px;
}

.userprofile-feelings {
  display: flex;
  gap: 15px;
  margin-top: 40px;
}

.userprofile-feelings-a {
  font-weight: 400;
  font-size: 12px;
  color: var(--color-text);
  text-decoration: none;
}
</style>
