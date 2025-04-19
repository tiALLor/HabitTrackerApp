function pad(number: number) {
  try {
    return number.toString().padStart(2, '0');
  } catch {
    throw new Error('Is not a number');
  }
}

export function dateToString(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function stringToDate(str: string) {
  try {
    return new Date(str);
  } catch (error) {
    throw new Error('String is not valid date. Error', { cause: error });
  }
}

export const isDateFromFuture = (date: string) =>
  stringToDate(date) > new Date();
