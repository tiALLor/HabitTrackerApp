import { addDays, subDays, format } from 'date-fns';

function computeDateList(dateStr: string) {
  const list = [];
  const formattedToday = format(new Date(), 'yyyy-MM-dd');

  if (dateStr === formattedToday) {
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

export { computeDateList };
