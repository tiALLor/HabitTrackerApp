import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { setError } from './errors';

const useHabitRecordsStore = defineStore('habitRecords', () => {
  const habitRecords = ref([]);

  const habitRecordIds = computed(() => {
    try {
      return habitRecords.value.map(habitRecord => habitRecord.id);
    } catch (error) {
      setError(new Error(`HabitRecords) are corrupted, ${error}`));
      return [];
    }
  });

  function getHabitRecordsFromLS() {
    try {
      const data = localStorage.getItem('habitRecords');
      habitRecords.value = data ? JSON.parse(data) : [];
    } catch (error) {
      setError(new Error(`Habit records data from Local storage were not loaded: ${error}`));
    }
  }

  function saveHabitRecordsToLS() {
    // sort store in alphabetic order
    if (habitRecords.value.length > 1) {
      habitRecords.value.sort((a, b) => a.id.localeCompare(b.id));
    }
    localStorage.setItem('habitRecords', JSON.stringify(habitRecords.value));
  }

  function removeHabitRecord(habitId) {
    habitRecords.value = habitRecords.value.filter(habitRecord => habitRecord.id !== habitId);
    saveHabitRecordsToLS();
  }

  function addHabit(habitId, records = []) {
    try {
      if (!habitRecordIds.value.includes(habitId)) {
        const habit = { id: habitId, records };
        habitRecords.value = [...habitRecords.value, habit];
        saveHabitRecordsToLS();
      } else {
        setError(new Error('Habit record with the same name is already in habits!'));
      }
    } catch (error) {
      setError(
        new Error(`Habit (in habitRecords) could not be added, ${error}, resetting storage`),
      );
      const habit = { id: habitId, records };
      habitRecords.value = [habit];
      saveHabitRecordsToLS();
    }
  }

  function isDone(habitId, date) {
    const habitRecord = habitRecords.value.find(habit => habit.id === habitId);
    return habitRecord.records.includes(date);
  }

  function addHabitDate(habitId, date) {
    try {
      const newHabitRecords = habitRecords.value.map(habit => {
        if (habit.id === habitId && !habit.records.includes(date)) {
          habit.records = [...habit.records, date];
        }
        return habit;
      });

      habitRecords.value = [...newHabitRecords];
      saveHabitRecordsToLS();
    } catch (error) {
      setError(new Error(`Habit record could not be added, ${error}`));
    }
  }

  function removeHabitDate(habitId, record) {
    try {
      const habit = habitRecords.value.find(habitRecord => habitRecord.id === habitId);

      if (habit && habit.records.includes(record)) {
        habit.records.splice(habit.records.indexOf(record), 1);

        // Force Vue reactivity to detect changes by creating a new reference
        habitRecords.value = [...habitRecords.value];
        saveHabitRecordsToLS();
      }
    } catch {
      setError(new Error('Habit record could not be added, unknown failure'));
    }
  }

  return {
    habitRecords,
    getHabitRecordsFromLS,
    saveHabitRecordsToLS,
    removeHabitRecord,
    addHabit,
    isDone,
    addHabitDate,
    removeHabitDate,
  };
});

export default useHabitRecordsStore;

// const example = [
//   {
//     id: '1uuid',
//     records: ['2025-01-01', '2025-03-05'],
//   },
//   {
//     id: '2uuid',
//     records: ['2025-01-01', '2025-03-05'],
//   },
// ];
