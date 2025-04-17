function pad(number) {
  try {
    return number.toString().padStart(2, '0');
  } catch {
    throw new Error('Is not a number');
  }
}

export function dateToString(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function stringToDate(str) {
  try {
    return new Date(str);
  } catch (error) {
    throw Error('String is not valid date. Error', error);
  }
}

export const isDateFromFuture = date => stringToDate(date) > new Date();
