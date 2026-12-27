import { CITY_ID, TEAMS, UNITED_ID, type TeamKey } from './constants';
import type { Match } from './types';

export function teamKey(id: number | string): TeamKey | null {
  const numeric = Number(id);
  if (numeric === CITY_ID) return 'city';
  if (numeric === UNITED_ID) return 'united';
  return null;
}

export function isDerby(match: Match): boolean {
  const home = Number(match.home.team_id);
  const away = Number(match.away.team_id);
  return (home === CITY_ID && away === UNITED_ID) ||
    (home === UNITED_ID && away === CITY_ID);
}

export const MODERN_ARCHIVE_START = '2010-07-01T00:00:00.000Z';

export function isModernArchive(match: Match): boolean {
  const time = new Date(match.kickoff_utc).getTime();
  return !Number.isNaN(time) && time >= new Date(MODERN_ARCHIVE_START).getTime();
}

export function scoreline(match: Match): { home: number; away: number } {
  return {
    home: Number(match.home.score) || 0,
    away: Number(match.away.score) || 0
  };
}

export function isCityHome(match: Match): boolean {
  return Number(match.home.team_id) === CITY_ID;
}

export function cityOutcome(match: Match): 'W' | 'D' | 'L' {
  const { home, away } = scoreline(match);
  const cityScore = isCityHome(match) ? home : away;
  const oppScore = isCityHome(match) ? away : home;
  if (cityScore > oppScore) return 'W';
  if (cityScore < oppScore) return 'L';
  return 'D';
}

export function shortName(team: { short_name?: string; name?: string }): string {
  return team.short_name || team.name || '';
}

export function outcomeForTeam(match: Match, teamId: number): 'W' | 'D' | 'L' {
  const { home, away } = scoreline(match);
  const isHome = Number(match.home.team_id) === teamId;
  const teamScore = isHome ? home : away;
  const oppScore = isHome ? away : home;
  if (teamScore > oppScore) return 'W';
  if (teamScore < oppScore) return 'L';
  return 'D';
}

export interface DerbySummary {
  total: number;
  cityWins: number;
  unitedWins: number;
  draws: number;
  cityGoals: number;
  unitedGoals: number;
  recent: Array<'W' | 'D' | 'L'>;
}

export function computeSummary(derbies: Match[]): DerbySummary {
  const summary: DerbySummary = {
    total: derbies.length,
    cityWins: 0,
    unitedWins: 0,
    draws: 0,
    cityGoals: 0,
    unitedGoals: 0,
    recent: []
  };

  for (const match of derbies) {
    const { home, away } = scoreline(match);
    const cityHome = isCityHome(match);
    summary.cityGoals += cityHome ? home : away;
    summary.unitedGoals += cityHome ? away : home;
    const outcome = cityOutcome(match);
    if (outcome === 'W') summary.cityWins++;
    else if (outcome === 'L') summary.unitedWins++;
    else summary.draws++;
  }

  summary.recent = [...derbies]
    .sort((a, b) => new Date(b.kickoff_utc).getTime() - new Date(a.kickoff_utc).getTime())
    .slice(0, 5)
    .map(cityOutcome);

  return summary;
}

export function findNextDerby(upcomingMatches: Match[]): Match | null {
  const seen = new Set<string>();
  const derbies: Match[] = [];

  for (const match of upcomingMatches) {
    if (!isDerby(match)) continue;
    const key = String(match.match_id);
    if (seen.has(key)) continue;
    seen.add(key);
    derbies.push(match);
  }

  derbies.sort((a, b) => new Date(a.kickoff_utc).getTime() - new Date(b.kickoff_utc).getTime());
  const now = Date.now();
  return derbies.find((m) => new Date(m.kickoff_utc).getTime() >= now) || derbies[0] || null;
}

export function upcomingFor(team: TeamKey, matches: Match[], limit?: number): Match[] {
  const id = TEAMS[team].id;
  const now = Date.now();
  const upcoming = matches
    .filter((match) => {
      const home = Number(match.home.team_id);
      const away = Number(match.away.team_id);
      if (home !== id && away !== id) return false;
      const kickoff = new Date(match.kickoff_utc).getTime();
      return !Number.isNaN(kickoff) && kickoff > now;
    })
    .sort((a, b) => new Date(a.kickoff_utc).getTime() - new Date(b.kickoff_utc).getTime());
  return typeof limit === 'number' ? upcoming.slice(0, limit) : upcoming;
}

export function fixturesFor(team: TeamKey, matches: Match[]): Match[] {
  const id = TEAMS[team].id;
  return matches
    .filter((match) => Number(match.home.team_id) === id || Number(match.away.team_id) === id)
    .sort((a, b) => new Date(a.kickoff_utc).getTime() - new Date(b.kickoff_utc).getTime());
}
