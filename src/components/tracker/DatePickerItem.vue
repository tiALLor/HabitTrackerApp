<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import router from '@/router';
import {
  computeDateList,
  getPickerDates,
} from '@/components/tracker/DatePicker';

const slider = ref<HTMLDivElement | null>(null);

const props = defineProps<{
  date: string;
}>();

const dateList = computed(() => computeDateList(props.date));

const pickerDates = computed(() => getPickerDates(dateList.value));

function slideLeft() {
  if (slider.value) {
    slider.value.scrollLeft = slider.value.scrollWidth;
  }
}

function goToDate(dateStr: string) {
  router.push({
    name: 'habitTracker',
    params: { day: dateStr },
  });
  slideLeft();
}

onMounted(() => {
  slideLeft();
});
</script>
<template>
  <div ref="slider" class="slider">
    <div
      v-for="item in pickerDates"
      :key="item.date"
      @click="goToDate(item.fullDate)"
    >
      <div :class="{ active: item.fullDate === props.date }" class="card">
        <div>{{ item.date }}</div>
        <div>{{ item.weekDay }}</div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.slider {
  display: flex;
  align-items: center;
  justify-content: left;
  gap: 8px;
  padding: 10px;
  overflow-x: auto;
  scroll-behavior: smooth;
}

.card {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  place-items: center;
  background-color: var(--color-background-gray);
  margin: 5px 0;
  border: 3px solid white;
  border-radius: 16px;
  font-size: smaller;
  color: var(--color-green-1);
  min-width: 50px;
  transition: 0.3s ease;
  box-sizing: content-box;
  scroll-snap-align: start;
  cursor: pointer;
}

.card:hover {
  scale: 1.1;
}

.active {
  border: 5px solid;
}
</style>
