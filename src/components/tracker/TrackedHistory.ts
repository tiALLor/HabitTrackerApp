import useHabitsStore from '@/stores/habits';
import useHabitRecordsStore from '@/stores/habitRecords';
// import { subDays, format, addDays } from 'date-fns';

const habitsStore = useHabitsStore();
const habitRecordsStore = useHabitRecordsStore();

// function computeDateList(dateStr: string) {
//   const list = [];
//   const formattedToday = format(new Date(), 'yyyy-MM-dd');

//   if (dateStr === formattedToday) {
//     for (let i = 6; i >= 0; i -= 1) {
//       list.push(subDays(new Date(dateStr), i));
//     }
//   } else {
//     for (let i = 5; i >= 0; i -= 1) {
//       list.push(subDays(new Date(dateStr), i));
//     }
//     list.push(addDays(new Date(dateStr), 1));
//   }
//   return list;
// }

type HabitResult = {
  x: string;
  y: string;
  r: number;
};

function computeHabitRecordsDataForChart(
  dateListAsStr: string[],
  bubbleSize: number
) {
  function getHabitRecords(habitId: string) {
    return (
      habitRecordsStore.habitRecords.find(h => h.id === habitId)?.records || []
    );
  }

  function mapRecordsToChartPoints(
    habitName: string,
    records: string[]
  ): HabitResult[] {
    const filtered = records.filter(d => dateListAsStr.includes(d));
    const name = habitName.toUpperCase();

    if (filtered.length > 0) {
      return filtered.map(d => ({
        x: d,
        y: name,
        r: bubbleSize,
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
    dateListAsStr.map(dateStr => ({
      x: dateStr, // Every date in the week
      y: '',
      r: 0,
    }))
  );
  return result;
}

function computeChartOptions(dateListAsStr: string[], yLabels: string[]) {
  return {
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
        labels: dateListAsStr,
      },
      y: {
        type: 'category',
        title: { display: false, text: 'Habit' },
        labels: yLabels,
        ticks: {
          autoSkip: false,
          padding: 15,
          font: {
            size: 14,
          },
        },
      },
    },
  };
}

export { computeHabitRecordsDataForChart, computeChartOptions };
