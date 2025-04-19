<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { dateToString, stringToDate } from '@/utils/dateUtils';
import router from '@/router';
import type { Ref } from 'vue';
import type { Calendar } from 'v-calendar';

const route = useRoute();
const date = ref(route.params.day as string);
const pickedDate: Ref<Date> = ref(stringToDate(date.value));

watch(date, () => {
  router.push({
    name: 'habitTracker',
    params: { day: date.value },
  });
});

watch(pickedDate, () => {
  date.value = dateToString(pickedDate.value);
});

const calendar = ref<InstanceType<typeof Calendar> | null>(null);

async function goToToday() {
  date.value = dateToString(new Date());
  pickedDate.value = new Date();
  if (calendar.value) await calendar.value.move(new Date());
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
      v-model="pickedDate"
      :max-date="new Date()"
      mode="date"
      is-required
    />
  </div>
</template>

<style scoped>
button {
  background-color: var(--color-green-1);
  color: var(--color-background-gray);
  border: none;

  /* border: 2px solid rgb(62, 49, 107); */
  border-radius: 20px;
  padding: 0.3rem;
  margin: 1rem;
  min-width: 5rem;
  height: 2.2rem;
  font-weight: bold;
  place-items: center;
  cursor: pointer;
  font-size: 16px;
}
</style>
