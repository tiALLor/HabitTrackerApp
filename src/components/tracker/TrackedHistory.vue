<script setup lang="ts">
import { ref, watchEffect, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import useHabitsStore from '@/stores/habits';
import { format } from 'date-fns';
import { computeDateList } from '@/components/tracker/DatePicker';
import {
  computeHabitRecordsDataForChart,
  computeChartOptions,
} from './TrackedHistory';
import { Bubble } from 'vue-chartjs';
import type { ComputedRef } from 'vue';

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  PointElement,
  BubbleController,
  CategoryScale,
  type ChartOptions,
  type BubbleDataPoint,
} from 'chart.js';

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BubbleController,
  PointElement,
  CategoryScale
);

const habitsStore = useHabitsStore();

const route = useRoute();

const date = ref(route.params.day as string);

watchEffect(() => {
  date.value = route.params.day as string;
});

const screenWidth = ref(window.innerWidth);

const updateScreenWidth = () => {
  screenWidth.value = window.innerWidth;
};

onMounted(() => {
  window.addEventListener('resize', updateScreenWidth);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateScreenWidth);
});

const bubbleSize: ComputedRef<number> = computed(() => {
  if (screenWidth.value < 600) return 8;
  if (screenWidth.value < 1024) return 10;
  return 12;
});

const dateList = computed(() => computeDateList(date.value));

const dateListAsStr: ComputedRef<string[]> = computed(() =>
  dateList.value.map((d: Date) => format(d, 'yyyy-MM-dd'))
);

const habitRecordsDataForChart = computed(() =>
  computeHabitRecordsDataForChart(dateListAsStr.value, bubbleSize.value)
);

// data for bubble chart
const chartData = computed(() => ({
  datasets: [
    {
      label: 'History of your habits',
      data: habitRecordsDataForChart.value as unknown as BubbleDataPoint[],
      backgroundColor: 'rgba(250, 250, 250, 0.5)',
      borderColor: 'rgba(75, 192, 192, 1)',
    },
  ],
}));

const yLabels = computed(() =>
  habitsStore.getActiveHabits().map(habit => habit.name.toUpperCase())
);

// Chart Options
const chartOptions = computed(() =>
  computeChartOptions(dateListAsStr.value, yLabels.value)
);

const chartHeight = computed(
  () => `${habitsStore.getActiveHabits().length * 40}px`
);
const chartStyle = computed(() => ({
  height: chartHeight.value,
  width: '80%',
}));
</script>

<template>
  <header>
    <h2>Habits history</h2>
  </header>
  <div class="container-chart">
    <Bubble
      :key="habitRecordsDataForChart.length"
      :data="chartData"
      :options="chartOptions as unknown as ChartOptions<'bubble'>"
      :style="chartStyle"
    />
  </div>
</template>

<style scoped>
.container-chart {
  max-width: 100%;
  min-width: 90vw;
  min-height: 100px;
  background-color: white;
  border-radius: 10px;
  border: 2px solid black;
}
</style>
