<script setup lang="ts">
import { computed } from 'vue';
import HabitTableHeader from '@/components/habits/HabitTableHeader.vue';
import HabitItem from '@/components/habits/HabitItem.vue';
import NewHabit from '@/components/habits/NewHabit.vue';
import useHabitsStore from '@/stores/habits';

const habitsStore = useHabitsStore();

const hasHabits = computed(() => habitsStore.habitIds.length > 0);
</script>
<template>
  <div class="container-local">
    <h1 aria-label="page title">Habits:</h1>
    <div>
      <NewHabit />
    </div>
    <table v-if="hasHabits">
      <thead>
        <HabitTableHeader />
      </thead>
      <tbody>
        <tr v-for="habit in habitsStore.habits" :key="habit.id">
          <HabitItem
            :habit="habit"
            @update_isActive="
              newValue => habitsStore.setActiveHabit(habit, newValue)
            "
            @update_name="newValue => habitsStore.setHabitName(habit, newValue)"
            @do_delete="habitsStore.removeHabit(habit.id)"
          />
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container-local {
  display: inline-flex;
  place-items: center;
  flex-flow: column nowrap;
}

table {
  padding-left: 30px;
  font-size: 20px;
}

th {
  text-align: left;
  font-size: x-large;
}

tr {
  text-align: left;
}

td {
  vertical-align: top;
}

@media (width <= 600px) {
  table {
    font-size: 12px;
  }

  th,
  td {
    padding: 5px;
    max-width: 150px;
    vertical-align: top;
  }
}
</style>
