<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { stringToDate } from '@/utils/dateUtils';
import useHabitsStore from '@/stores/habits';
import DayTrackerItem from './DayTrackerItem.vue';

const habitsStore = useHabitsStore();

const route = useRoute();

const date = ref(route.params.day as string);

const hasHabits = computed(() => habitsStore.getActiveHabits().length > 0);

const isFutureDate = computed(() => stringToDate(date.value) > new Date());

watchEffect(() => {
  date.value = route.params.day as string;
});
</script>

<template>
  <header v-if="hasHabits && !isFutureDate">
    <h3 class="centered" aria-label="page title">
      Record habits for {{ date }}
    </h3>
  </header>
  <div class="container-grid" v-if="!isFutureDate">
    <div v-for="habit in habitsStore.getActiveHabits()" :key="habit.id">
      <DayTrackerItem :habit />
    </div>
  </div>
  <div v-if="!hasHabits" class="red" aria-label="hasNoHabits">
    <h3>Please add Habit in Habits Tab</h3>
    No tracked habits
  </div>
  <div v-if="isFutureDate" class="red padded" aria-label="isFutureDate">
    Date from the future. Please choice valid date.
  </div>
</template>

<style scoped>
.red {
  color: var(--color-text-red-1);
  text-align: center;
}

.centered {
  text-align: center;
  text-wrap: nowrap;
}

.padded {
  padding: 25px 0;
}
</style>
