<script setup lang="ts">
import { ref } from 'vue';
import useHabitsStore from '@/stores/habits';
import { setError } from '@/stores/errors';

const habitsStore = useHabitsStore();

const habitInput = ref(null);

function addHabit() {
  if (!habitInput.value.trim()) {
    habitInput.value = '';
    setError(new Error("Habit name can't be empty"));
    return;
  }
  habitsStore.addHabit(habitInput.value.trim());
  habitInput.value = '';
}

// separator
</script>
<template>
  <div>
    <label for="habit_name" /><input
      type="text"
      id="habit_name"
      name="habit_name"
      placeholder="Add new habit"
      v-model="habitInput"
      @keyup.enter="addHabit"
    />
  </div>
</template>

<style scoped>
input {
  font-size: 1rem;
  border-radius: 10px;
  padding: 0.3rem;
  margin: 1rem;
  margin-top: 2rem;
  border: 2px solid rgb(62 49 107);
  min-width: 20rem;
}

@media (width <= 600px) {
  input {
    font-size: 1rem;
    border-radius: 10px;
    padding: 0.3rem;
    margin: 1rem;
    margin-top: 2rem;
    border: 2px solid rgb(62 49 107);
    min-width: 17rem;
  }
}
</style>
