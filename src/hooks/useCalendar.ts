import {
  addDays,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  format,
} from "date-fns";

export function useCalendar(current: Date) {
  const start = startOfWeek(startOfMonth(current), { weekStartsOn: 0 });
  const end = endOfMonth(current);
  const weeks: Date[][] = [];

  let day = start;
  while (weeks.length < 6) {
    const w: Date[] = [];
    for (let i = 0; i < 7; i++) {
      w.push(day);
      day = addDays(day, 1);
    }
    weeks.push(w);
    if (day > end && weeks.length >= 6) break;
  }

  return { weeks, monthLabel: format(current, "MMMM yyyy") };
}
