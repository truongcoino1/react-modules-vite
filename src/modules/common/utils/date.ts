import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import duration from 'dayjs/plugin/duration';
import isBetween from 'dayjs/plugin/isBetween';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import 'dayjs/locale/vi';

// Extend dayjs with plugins
dayjs.extend(relativeTime);
dayjs.extend(duration);
dayjs.extend(isBetween);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(weekOfYear);

// Set default locale
dayjs.locale('vi');

// Date format constants
export const DATE_FORMATS = {
  DATE: 'DD/MM/YYYY',
  DATE_TIME: 'DD/MM/YYYY HH:mm',
  DATE_TIME_FULL: 'DD/MM/YYYY HH:mm:ss',
  TIME: 'HH:mm',
  TIME_FULL: 'HH:mm:ss',
  ISO: 'YYYY-MM-DD',
  ISO_DATE_TIME: 'YYYY-MM-DDTHH:mm:ss',
  MONTH_YEAR: 'MM/YYYY',
  DAY_MONTH: 'DD/MM',
  FULL_DATE: 'dddd, DD MMMM YYYY',
} as const;

/**
 * Format a date to a specific format
 */
export const formatDate = (
  date: string | Date | dayjs.Dayjs | null | undefined,
  format: string = DATE_FORMATS.DATE
): string => {
  if (!date) return '';
  return dayjs(date).format(format);
};

/**
 * Format date to relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (
  date: string | Date | dayjs.Dayjs | null | undefined
): string => {
  if (!date) return '';
  return dayjs(date).fromNow();
};

/**
 * Get time difference in specific unit
 */
export const getTimeDiff = (
  startDate: string | Date | dayjs.Dayjs,
  endDate: string | Date | dayjs.Dayjs,
  unit: dayjs.ManipulateType = 'day'
): number => {
  return dayjs(endDate).diff(dayjs(startDate), unit);
};

/**
 * Check if a date is today
 */
export const isToday = (date: string | Date | dayjs.Dayjs): boolean => {
  return dayjs(date).isSame(dayjs(), 'day');
};

/**
 * Check if a date is yesterday
 */
export const isYesterday = (date: string | Date | dayjs.Dayjs): boolean => {
  return dayjs(date).isSame(dayjs().subtract(1, 'day'), 'day');
};

/**
 * Check if a date is in the past
 */
export const isPast = (date: string | Date | dayjs.Dayjs): boolean => {
  return dayjs(date).isBefore(dayjs());
};

/**
 * Check if a date is in the future
 */
export const isFuture = (date: string | Date | dayjs.Dayjs): boolean => {
  return dayjs(date).isAfter(dayjs());
};

/**
 * Check if a date is between two dates
 */
export const isBetweenDates = (
  date: string | Date | dayjs.Dayjs,
  startDate: string | Date | dayjs.Dayjs,
  endDate: string | Date | dayjs.Dayjs
): boolean => {
  return dayjs(date).isBetween(startDate, endDate, null, '[]');
};

/**
 * Add time to a date
 */
export const addTime = (
  date: string | Date | dayjs.Dayjs,
  value: number,
  unit: dayjs.ManipulateType
): dayjs.Dayjs => {
  return dayjs(date).add(value, unit);
};

/**
 * Subtract time from a date
 */
export const subtractTime = (
  date: string | Date | dayjs.Dayjs,
  value: number,
  unit: dayjs.ManipulateType
): dayjs.Dayjs => {
  return dayjs(date).subtract(value, unit);
};

/**
 * Get start of a time unit
 */
export const startOf = (
  date: string | Date | dayjs.Dayjs,
  unit: dayjs.ManipulateType
): dayjs.Dayjs => {
  return dayjs(date).startOf(unit);
};

/**
 * Get end of a time unit
 */
export const endOf = (
  date: string | Date | dayjs.Dayjs,
  unit: dayjs.ManipulateType
): dayjs.Dayjs => {
  return dayjs(date).endOf(unit);
};

/**
 * Get week of year
 */
export const getWeekOfYear = (date: string | Date | dayjs.Dayjs): number => {
  return dayjs(date).week();
};

/**
 * Format duration in human readable format
 */
export const formatDuration = (
  seconds: number
): string => {
  const dur = dayjs.duration(seconds, 'seconds');
  
  if (dur.asHours() >= 1) {
    return `${Math.floor(dur.asHours())}h ${dur.minutes()}m`;
  }
  
  if (dur.asMinutes() >= 1) {
    return `${dur.minutes()}m ${dur.seconds()}s`;
  }
  
  return `${dur.seconds()}s`;
};

/**
 * Parse date string to dayjs object
 */
export const parseDate = (
  dateString: string,
  format?: string
): dayjs.Dayjs => {
  return format ? dayjs(dateString, format) : dayjs(dateString);
};

/**
 * Get current timestamp
 */
export const getCurrentTimestamp = (): number => {
  return dayjs().unix();
};

/**
 * Convert timestamp to date
 */
export const fromTimestamp = (timestamp: number): dayjs.Dayjs => {
  return dayjs.unix(timestamp);
};

// Export dayjs for direct usage if needed
export { dayjs };
