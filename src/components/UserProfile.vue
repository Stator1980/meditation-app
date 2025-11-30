<script setup lang="ts">
import FeelingCard from './FeelingCard.vue';
</script>

<template>
  <div class="userprofile">
    <img src="../icons/profile.png" class="userprofile-photo" alt="Аватар" />
    <div class="userprofile-welcome">Добро пожаловать, Наталья!</div>
    <div class="userprofile-heath">Как вы сегодня себя чувствуете?</div>
    <div class="userprofile-feelings">
      <FeelingCard icon-name="calm.png"> Спокойно </FeelingCard>
      <FeelingCard icon-name="relax.png">Раслаблено</FeelingCard>
      <FeelingCard icon-name="focus.png">Фокусировано</FeelingCard>
      <FeelingCard icon-name="anxious.png">Тревожно</FeelingCard>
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
</style>
