<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import DatePickerItem from '@/components/tracker/DatePickerItem.vue';
import CalendarItem from '@/components/tracker/CalendarItem.vue';
import DayTracker from '@/components/tracker/TheDayTracker.vue';
import TrackedHistory from '@/components/tracker/TrackedHistory.vue';
import NotFoundView from './NotFoundView.vue';
import { isMatch, isValid } from 'date-fns';
import { stringToDate } from '@/utils/dateUtils';

const route = useRoute();
const date = ref(route.params.day as string);

const isValidDate = computed(
  () => isValid(new Date(date.value)) && isMatch(date.value, 'yyyy-MM-dd')
);

watchEffect(() => {
  date.value = route.params.day as string;
});

const isFutureDate = computed(() => stringToDate(date.value) > new Date());
</script>

<template>
  <div class="slider-container" v-if="!isFutureDate">
    <DatePickerItem :date="date" aria-label="date-picker" />
  </div>
  <div v-if="!isValidDate">
    <NotFoundView msg="Please provide a valid date" />
  </div>
  <main class="container-main" v-if="isValidDate">
    <div>
      <DayTracker />
    </div>
    <div class="container-local">
      <CalendarItem />
    </div>
  </main>
  <div v-if="isValidDate">
    <TrackedHistory />
  </div>
</template>

<style scoped>
.container-local {
  display: inline-flex;
  place-items: center;
  flex-flow: column nowrap;
}

.slider-container {
  display: flex;
  margin: 5px;
  width: 100%;
  justify-content: center;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 1rem;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none; /* Firefox */
}

.slider-container::-webkit-scrollbar {
  display: none; /* Chrome */
}

@media (width = 320px) {
  .slider-container {
    width: 260px;
  }
}
</style>
