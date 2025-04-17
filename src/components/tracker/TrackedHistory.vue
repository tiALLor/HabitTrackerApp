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
  LinearScale,
  CategoryScale,
  TimeScale,
} from 'chart.js';

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  PointElement,
  LinearScale,
  CategoryScale,
  TimeScale
);

const habitsStore = useHabitsStore();
const habitRecordsStore = useHabitRecordsStore();

const route = useRoute();

const date = ref(route.params.day);

watchEffect(() => {
  date.value = route.params.day;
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

const habitRecordsDataForChart = computed(() => {
  let data = habitsStore.getActiveHabits().flatMap(habit => {
    const habitData = habitRecordsStore.habitRecords.find(
      h => h.id === habit.id
    );
    const records = habitData?.records || [];

    const habitDateRecordsForChart = records
      .filter(d => dateListAsStr.value.includes(d))
      .map(d => ({ x: d, y: habit.name.toUpperCase(), r: bubbleSize.value }));

    return habitDateRecordsForChart.length > 0
      ? habitDateRecordsForChart
      : [{ x: null, y: habit.name.toUpperCase() }];
  });
  data = data.concat(
    dateListAsStr.value.map(dateStr => ({
      x: dateStr, // Every date in the week
      y: null,
    }))
  );
  return data;
});

// data for bubble chart
const chartData = computed(() => ({
  datasets: [
    {
      label: 'History of your habits',
      data: habitRecordsDataForChart.value,
      backgroundColor: 'rgba(250, 250, 250, 0.5)',
      borderColor: 'rgba(75, 192, 192, 1)',
    },
  ],
}));

// Chart Options
const chartOptions = computed(() => ({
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
      labels: habitsStore
        .getActiveHabits()
        .map(habit => habit.name.toUpperCase()),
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
</script>

<template>
  <header>
    <h2>Habits history</h2>
  </header>
  <div class="container-main chart">
    <Bubble
      :key="habitRecordsDataForChart.length"
      :data="chartData"
      :options="chartOptions"
      :style="{ height: chartHeight.value }"
    />
  </div>
</template>

<style scoped>
.chart {
  max-width: 100%;
  background-color: white;
  border-radius: 10px;
}
</style>
