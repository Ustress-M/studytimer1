import { format, startOfDay, subDays } from "date-fns";
import { ko } from "date-fns/locale";

export function todayKey(date = new Date()): string {
  return format(date, "yyyy-MM-dd");
}

export function startOfToday(date = new Date()): Date {
  return startOfDay(date);
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function formatDurationKorean(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0 && m > 0) return `${h}\uC2DC\uAC04 ${m}\uBD84`;
  if (h > 0) return `${h}\uC2DC\uAC04`;
  if (m > 0) return `${m}\uBD84`;
  return `${seconds}\uCD08`;
}

export function weekStartKeys(days = 7): string[] {
  const keys: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    keys.push(todayKey(subDays(new Date(), i)));
  }
  return keys;
}

export function formatChartDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return format(new Date(y, m - 1, d), "M/d (EEE)", { locale: ko });
}
