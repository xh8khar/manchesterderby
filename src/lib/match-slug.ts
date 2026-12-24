import type { Match } from './types';

const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december'
];

function slugPart(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function matchSlug(match: Match): string {
  const home = slugPart(match.home?.name || match.home?.short_name || 'home');
  const away = slugPart(match.away?.name || match.away?.short_name || 'away');
  const date = new Date(match.kickoff_utc);
  if (Number.isNaN(date.getTime())) {
    return `${home}-vs-${away}-${match.match_id}`;
  }
  const month = MONTHS[date.getUTCMonth()];
  return `${home}-vs-${away}-${month}-${date.getUTCDate()}-${date.getUTCFullYear()}`;
}

export function matchUrl(match: Match): string {
  return `/matches/${matchSlug(match)}/`;
}
