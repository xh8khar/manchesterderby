import cityLocal from '../../data/city.json';
import pastLocal from '../../data/past.json';
import unitedLocal from '../../data/united.json';
import { config } from '../config';
import { fetchMatches, type MatchesBundle } from './api';
import { fixturesFor, findNextDerby, isDerby, isModernArchive } from './derby';
import { matchSlug } from './match-slug';
import type { TeamKey } from './constants';
import type { Match } from './types';

type DataKey = keyof MatchesBundle;

const LOCAL_DATA: Record<DataKey, Match[]> = {
  past: (pastLocal.matches ?? []) as Match[],
  city: (cityLocal.matches ?? []) as Match[],
  united: (unitedLocal.matches ?? []) as Match[]
};

async function loadKey(key: DataKey): Promise<Match[]> {
  if (import.meta.env.DEV) return LOCAL_DATA[key];
  try {
    return await fetchMatches(config.api[key]);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`[data] API fetch failed for ${key} (${reason}); using local data/${key}.json`);
    return LOCAL_DATA[key];
  }
}

let cache: Promise<MatchesBundle> | null = null;

export function getAllData(): Promise<MatchesBundle> {
  if (!cache) {
    cache = (async () => {
      const [past, city, united] = await Promise.all([
        loadKey('past'),
        loadKey('city'),
        loadKey('united')
      ]);
      return { past, city, united };
    })();
  }
  return cache;
}

export async function getDerbies(): Promise<Match[]> {
  const { past } = await getAllData();
  return past
    .filter(isDerby)
    .sort((a, b) => new Date(b.kickoff_utc).getTime() - new Date(a.kickoff_utc).getTime());
}

export async function getArchiveDerbies(): Promise<Match[]> {
  return (await getDerbies()).filter(isModernArchive);
}

export async function getUpcomingDerby(): Promise<Match | null> {
  const { city, united } = await getAllData();
  return findNextDerby([...city, ...united]);
}

export async function getFixtures(team: TeamKey): Promise<Match[]> {
  const { city, united } = await getAllData();
  return fixturesFor(team, team === 'city' ? city : united);
}

export async function getPastMatchesForTeam(team: TeamKey): Promise<Match[]> {
  const { past } = await getAllData();
  return fixturesFor(team, past).sort(
    (a, b) => new Date(b.kickoff_utc).getTime() - new Date(a.kickoff_utc).getTime()
  );
}

export async function getPastMatches(): Promise<Match[]> {
  const { past } = await getAllData();
  return [...past].sort((a, b) => new Date(b.kickoff_utc).getTime() - new Date(a.kickoff_utc).getTime());
}

export async function getMatchById(id: string): Promise<Match | null> {
  const { past, city, united } = await getAllData();
  return [...past, ...united, ...city].find((m) => String(m.match_id) === String(id)) || null;
}

export async function getMatchBySlug(slug: string): Promise<Match | null> {
  const matches = await getAllMatches();
  return matches.find((m) => matchSlug(m) === slug) || null;
}

export async function getAllMatches(): Promise<Match[]> {
  const { past, city, united } = await getAllData();
  return [...past, ...united, ...city];
}
