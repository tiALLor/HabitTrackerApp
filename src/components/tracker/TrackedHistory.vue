<script setup lang="ts">
import { ref, watchEffect, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import useHabitsStore from '@/stores/habits';
import useHabitRecordsStore from '@/stores/habitRecords';
import { addDays, subDays, format } from 'date-fns';
import { Bubble } from 'vue-chartjs';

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
const habitRecordsStore = useHabitRecordsStore();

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

const bubbleSize = computed(() => {
  if (screenWidth.value < 600) return 5;
  if (screenWidth.value < 1024) return 12;
  return 20;
});

const dateList = computed(() => {
  const list = [];
  const formattedToday = format(new Date(), 'yyyy-MM-dd');

  if (date.value === formattedToday) {
    for (let i = 6; i >= 0; i -= 1) {
      list.push(subDays(new Date(date.value), i));
    }
  } else {
    for (let i = 5; i >= 0; i -= 1) {
      list.push(subDays(new Date(date.value), i));
    }
    list.push(addDays(new Date(date.value), 1));
  }

  return list;
});

const dateListAsStr = computed(() =>
  dateList.value.map(d => format(d, 'yyyy-MM-dd'))
);

type HabitResult = {
  x: string;
  y: string;
  r: number;
};

const habitRecordsDataForChart = computed(() => {
  function getHabitRecords(habitId: string) {
    return (
      habitRecordsStore.habitRecords.find(h => h.id === habitId)?.records || []
    );
  }

  function mapRecordsToChartPoints(
    habitName: string,
    records: string[]
  ): HabitResult[] {
    const filtered = records.filter(d => dateListAsStr.value.includes(d));
    const name = habitName.toUpperCase();

    if (filtered.length > 0) {
      return filtered.map(d => ({
        x: d,
        y: name,
        r: bubbleSize.value,
      }));
    }

    return [{ x: 'Dates', y: name, r: 0 }];
  }

  function getHabitDataForChart(): HabitResult[] {
    return habitsStore.getActiveHabits().flatMap(habit => {
      const records = getHabitRecords(habit.id);
      return mapRecordsToChartPoints(habit.name, records);
    });
  }

  const data: Array<HabitResult> = getHabitDataForChart();

  const result = data.concat(
    dateListAsStr.value.map(dateStr => ({
      x: dateStr, // Every date in the week
      y: '',
      r: 0,
    }))
  );
  return result;
});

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
const chartOptions = computed(() => ({
  type: 'category',
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
  scales: {
    x: {
      type: 'category',
      title: { display: false, text: 'Date' },
      labels: dateListAsStr.value,
    },
    y: {
      type: 'category',
      title: { display: false, text: 'Habit' },
      labels: yLabels.value,
      ticks: {
        autoSkip: false,
        padding: 15,
        font: {
          size: 14,
        },
      },
    },
  },
}));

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
  min-width: 320px;
  background-color: white;
  border-radius: 10px;
}
</style>
