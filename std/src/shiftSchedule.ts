import {
  DAILY_FORMS,
  DAYS,
  DAY_META,
  SHIFTS,
  addDays,
  isoDate,
  type DayId,
  type ShiftId,
  type WeeklyReport,
} from "./model";

/** Wrap-up times. Day ends at 15:00, evening at 23:00. Overlay opens 30 minutes before. */
export const SHIFT_WRAP: Record<ShiftId, { hour: number; minute: number; label: string }> = {
  day: { hour: 14, minute: 30, label: "14:30" },
  evening: { hour: 22, minute: 30, label: "22:30" },
};

export interface DueShift {
  shift: ShiftId;
  day: DayId;
  weekStart: string;
  triggerAt: number;
}

export function dueShiftKey(slot: DueShift): string {
  return `${slot.weekStart}:${slot.shift}:${slot.day}`;
}

function triggerAt(shift: ShiftId, workDate: Date): Date {
  const wrap = SHIFT_WRAP[shift];
  return new Date(
    workDate.getFullYear(),
    workDate.getMonth(),
    workDate.getDate(),
    wrap.hour,
    wrap.minute,
    0,
    0,
  );
}

function dayIncomplete(report: WeeklyReport, shift: ShiftId, day: DayId): boolean {
  const data = report.shifts[shift];
  return DAILY_FORMS.some((form) => !data[form][day].submitted);
}

/** Oldest wrap-up that has passed and still has unsubmitted daily forms. */
export function firstDueShift(
  now: Date,
  weekStart: string,
  report: WeeklyReport,
  dismissed: ReadonlySet<string>,
): DueShift | null {
  if (report.weekStart !== weekStart) return null;
  const today = isoDate(now);
  for (const day of DAYS) {
    const work = addDays(weekStart, DAY_META[day].offset);
    const workIso = isoDate(work);
    if (workIso > today) continue;
    for (const shift of SHIFTS) {
      const at = triggerAt(shift, work);
      if (at.getTime() > now.getTime()) continue;
      if (!dayIncomplete(report, shift, day)) continue;
      const slot: DueShift = {
        shift,
        day,
        weekStart,
        triggerAt: at.getTime(),
      };
      if (dismissed.has(dueShiftKey(slot))) continue;
      return slot;
    }
  }
  return null;
}

