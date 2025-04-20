<script setup lang="ts">
import { ref } from 'vue';
import useHabitsStore from '@/stores/habits';
import { setError } from '@/stores/errors';
import type { Ref } from 'vue';

const habitsStore = useHabitsStore();

const habitInput: Ref<string | null> = ref(null);

function addHabit() {
  const name = habitInput.value?.trim();
  if (!name) {
    habitInput.value = '';
    setError(new Error("Habit name can't be empty"));
    return;
  }
  habitsStore.addHabit(name);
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
  border: 2px solid rgb(62 49 107);
  min-width: 20rem;
}

@media (width <= 600px) {
  input {
    font-size: 1rem;
    border-radius: 20px;
    padding: 0.3rem;
    margin: 1rem;
    border: 3px solid var(-color-border-violet-1);
    min-width: 17rem;
    border-style: solid;
  }
}
</style>
