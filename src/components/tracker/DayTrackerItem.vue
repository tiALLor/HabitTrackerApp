<script setup lang="ts">
import { ref, watch, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import useHabitRecordsStore from '@/stores/habitRecords';

const habitRecordsStore = useHabitRecordsStore();

const props = defineProps({
  habit: {
    type: Object,
    required: true,
  },
});

const habitId = props.habit.id;

const route = useRoute();
const date = ref(route.params.day as string);

const isDone = ref(habitRecordsStore.isDone(habitId, date.value));

watch(isDone, () => {
  if (isDone.value) {
    habitRecordsStore.addHabitDate(habitId, date.value);
  } else if (!isDone.value) {
    habitRecordsStore.removeHabitDate(habitId, date.value);
  }
});

watchEffect(() => {
  // Updates date and isDone in case of day (route.params.day) change
  date.value = route.params.day as string;
  isDone.value = habitRecordsStore.isDone(habitId, date.value);
});
</script>

<template>
  <div>
    {{ props.habit.name.toUpperCase() }}
  </div>
  <div class="container-switch">
    <input
      type="checkbox"
      :id="habitId"
      v-model="isDone"
      class="toggle-checkbox"
    />
    <label :for="habitId" class="toggle-container">
      <div>To do</div>
      <div>Done</div>
    </label>
  </div>
</template>

<style scoped>
.toggle-checkbox {
  display: none;
}

.toggle-container {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  width: fit-content;
  border: 3px solid var(--color-background-gray);
  border-radius: 20px;
  background: var(--color-background-gray);
  font-weight: bold;
  color: var(--color-background-gray);
}

.toggle-container::before {
  content: '';
  position: absolute;
  width: 50%;
  height: 100%;
  left: 0%;
  border-radius: 20px;
  background: var(--color-text-red-2);
  transition: all 0.3s;
}

.toggle-container div {
  padding: 6px;
  text-align: center;
  z-index: 1;
}

.toggle-checkbox:checked + .toggle-container::before {
  left: 50%;

  /* background-color: rgb(105 166 126); */
  background-color: var(--color-green-1);
  color: var(--vt-c-black-soft);
}

.container-switch {
  place-items: center;
}
</style>
