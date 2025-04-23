import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { v4 as uuid4 } from 'uuid';
import { setError } from './errors';
import useHabitRecordsStore from './habitRecords';
import type { Ref } from 'vue';

type Habit = {
  id: string;
  name: string;
  isActive: boolean;
  targetPerWeek: number;
  iconUrl: string;
};

const useHabitsStore = defineStore('habits', () => {
  const habits: Ref<Array<Habit>> = ref([]);

  const habitRecordsStore = useHabitRecordsStore();

  const habitNames = computed(() =>
    habits.value.map(habit => habit.name.toLowerCase())
  );

  const habitIds = computed(() => habits.value.map(habit => habit.id));

  function getHabitsFromLS() {
    try {
      const data = localStorage.getItem('habits');
      habits.value = data ? JSON.parse(data) : [];
    } catch (error) {
      setError(
        new Error(`Habits data from Local storage were not loaded: ${error}`)
      );
    }
  }

  function saveHabitsToLS() {
    // sort store in alphabetic order
    if (habits.value.length > 1) {
      habits.value.sort((a, b) => a.name.localeCompare(b.name));
    }
    localStorage.setItem('habits', JSON.stringify(habits.value));
  }

  function getActiveHabits() {
    let result = [];
    result = [...habits.value.filter(habit => habit.isActive === true)];
    return result;
  }

  function setActiveHabit(habit: Habit, newValue: boolean) {
    habit.isActive = newValue;
    saveHabitsToLS();
  }

  function setHabitName(habit: Habit, newValue: string) {
    if (!habitNames.value.includes(newValue.toLowerCase())) {
      habit.name = newValue;
      saveHabitsToLS();
    }
  }

  function removeHabit(habitId: string) {
    habits.value = habits.value.filter(habit => habit.id !== habitId);
    saveHabitsToLS();
    habitRecordsStore.removeHabitRecord(habitId);
  }

  function addHabit(habitName: string, targetPerWeek = 0, iconUrl = '') {
    if (!habitNames.value.includes(habitName.toLowerCase())) {
      const habitId = uuid4();
      const habit = {
        id: habitId,
        name: habitName.toLowerCase(),
        isActive: true,
        targetPerWeek,
        iconUrl,
      };
      habits.value = [...habits.value, habit];
      saveHabitsToLS();
      habitRecordsStore.addHabit(habitId);
    } else {
      setError(new Error('Habit with the same name is already in habits!'));
    }
  }

  return {
    habits,
    habitNames,
    habitIds,
    getHabitsFromLS,
    saveHabitsToLS,
    getActiveHabits,
    setActiveHabit,
    setHabitName,
    removeHabit,
    addHabit,
  };
});

export default useHabitsStore;

// const example = [
//   {
//     id: '1uuid',
//     name: 'running',
//     isActive: true,
//     targetPerWeek: 3,
//     iconUrl: '',
//   },
//   {
//     id: '2uuid',
//     name: 'cycling',
//     isActive: true,
//     targetPerWeek: 2,
//     iconUrl: '',
//   },
// ];
