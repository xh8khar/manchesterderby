import { CITY_ID, UNITED_ID } from './constants';
import type { Match } from './types';

export type DateMode = 'shortDate' | 'mediumDate' | 'longDate' | 'year' | 'time' | 'timeTz' | 'datetime';

const DATE_OPTIONS: Record<DateMode, Intl.DateTimeFormatOptions> = {
  shortDate: { day: 'numeric', month: 'short' },
  mediumDate: { day: 'numeric', month: 'short', year: 'numeric' },
  longDate: { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' },
  year: { year: 'numeric' },
  time: { hour: '2-digit', minute: '2-digit' },
  timeTz: { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' },
  datetime: {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  }
};

const formatterCache = new Map<string, Intl.DateTimeFormat>();

function getFormatter(mode: DateMode, timeZone?: string): Intl.DateTimeFormat {
  const key = `${mode}:${timeZone || 'local'}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(
      undefined,
      timeZone ? { ...DATE_OPTIONS[mode], timeZone } : DATE_OPTIONS[mode]
    );
    formatterCache.set(key, formatter);
  }
  return formatter;
}

export function formatDate(iso: string, mode: DateMode, timeZone?: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return getFormatter(mode, timeZone).format(date);
}

export function seasonOf(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const start = month >= 6 ? year : year - 1;
  return `${start}/${String((start + 1) % 100).padStart(2, '0')}`;
}

export function venueOf(match: Match): string {
  if (match.venue) return match.venue;
  const home = Number(match.home.team_id);
  if (home === CITY_ID) return 'Etihad Stadium';
  if (home === UNITED_ID) return 'Old Trafford';
  return 'Venue TBC';
}

export function venueCategory(match: Match): 'Etihad Stadium' | 'Old Trafford' | 'Neutral' {
  const venue = venueOf(match);
  if (/etihad|city of manchester/i.test(venue)) return 'Etihad Stadium';
  if (/old trafford/i.test(venue)) return 'Old Trafford';
  return 'Neutral';
}

export function statusInfo(match: Match): { label: string; cls: string } {
  const status = String(match.status || 'SCHEDULED').toUpperCase();
  if (status === 'FINISHED') return { label: 'Full time', cls: '' };
  if (status === 'SCHEDULED') return { label: 'Scheduled', cls: '' };
  if (/POSTPONED|CANCEL|ABANDON/.test(status)) {
    return { label: status.charAt(0) + status.slice(1).toLowerCase(), cls: '' };
  }
  return { label: 'Live', cls: 'pill--live' };
}

export function countdownText(iso: string, now = Date.now()): string {
  const diff = new Date(iso).getTime() - now;
  if (diff <= 0) return 'Kick-off soon';
  const days = Math.floor(diff / 86400000);
  if (days >= 1) return `in ${days} day${days === 1 ? '' : 's'}`;
  const hours = Math.floor(diff / 3600000);
  if (hours >= 1) return `in ${hours} hour${hours === 1 ? '' : 's'}`;
  const minutes = Math.max(1, Math.floor(diff / 60000));
  return `in ${minutes} min`;
}
