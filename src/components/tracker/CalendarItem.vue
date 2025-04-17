<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { dateToString } from '@/utils/dateUtils';
import router from '@/router';

const route = useRoute();
const date = ref(route.params.day);

watch(date, () => {
  router.push({
    name: 'habitTracker',
    params: { day: dateToString(date.value) },
  });
});

const calendar = ref(null);

async function goToToday() {
  date.value = new Date();
  await calendar.value.move(new Date());
}
</script>

<template>
  <div>
    <br />
  </div>
  <div>
    <button type="button" @click="goToToday">Today</button>
  </div>
  <div>
    <VDatePicker
      ref="calendar"
      v-model="date"
      :max-date="new Date()"
      mode="date"
      is-required
    />
  </div>
</template>

<style scoped>
button {
  background-color: rgb(105 166 126);
  border: none;

  /* border: 2px solid rgb(62, 49, 107); */
  border-radius: 1rem;
  padding: 0.3rem;
  margin: 1rem;
  min-width: 5rem;
  height: 1.8rem;
  font-weight: bold;
  place-items: center;
}
</style>
