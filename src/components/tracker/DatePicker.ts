import { setError } from '@/stores/errors';
import { addDays, subDays, format, getDay, isValid } from 'date-fns';

function computeDateList(dateStr: string) {
  const list = [];
  const formattedToday = format(new Date(), 'yyyy-MM-dd');

  if (!isValid(new Date(dateStr))) {
    setError(new Error(`Date ${dateStr} is not valid date`));
  } else if (dateStr === formattedToday) {
    for (let i = 6; i >= 0; i -= 1) {
      list.push(subDays(new Date(dateStr), i));
    }
  } else {
    for (let i = 5; i >= 0; i -= 1) {
      list.push(subDays(new Date(dateStr), i));
    }
    list.push(addDays(new Date(dateStr), 1));
  }
  return list;
}

const weekDays = new Map([
  [0, 'Sun'],
  [1, 'Mon'],
  [2, 'Tue'],
  [3, 'Wed'],
  [4, 'Thu'],
  [5, 'Fri'],
  [6, 'Sat'],
]);

function getPickerDates(dateList: Date[]) {
  const data = [];
  try {
    for (let i = 0; i < dateList.length; i++) {
      data.push({
        date: format(dateList[i], 'dd-MM'),
        weekDay: weekDays.get(getDay(dateList[i])),
        fullDate: format(dateList[i], 'yyyy-MM-dd'),
      });
    }
  } catch (error) {
    setError(new Error(`Error in getPickerDates ${error}`));
  }
  return data;
}

export { computeDateList, getPickerDates };
