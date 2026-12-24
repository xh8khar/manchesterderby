import { config } from '../config';
import type { Match } from './types';

interface MatchesPayload {
  matches?: Match[];
}

function withCacheBust(url: string): string {
  return `${url}${url.includes('?') ? '&' : '?'}t=${Date.now()}`;
}

export async function fetchMatches(url: string): Promise<Match[]> {
  const res = await fetch(withCacheBust(url), { cache: 'no-store' });
  if (!res.ok) throw new Error(`API error ${res.status}: ${url}`);
  const payload = (await res.json()) as MatchesPayload | Match[];
  if (Array.isArray(payload)) return payload;
  return Array.isArray(payload.matches) ? payload.matches : [];
}

export interface MatchesBundle {
  past: Match[];
  city: Match[];
  united: Match[];
}

export async function fetchAllMatches(): Promise<MatchesBundle> {
  const [past, city, united] = await Promise.all([
    fetchMatches(config.api.past),
    fetchMatches(config.api.city),
    fetchMatches(config.api.united)
  ]);
  return { past, city, united };
}

export async function fetchMatchById(id: string): Promise<Match | null> {
  const { past, city, united } = await fetchAllMatches();
  return [...past, ...united, ...city].find((m) => String(m.match_id) === String(id)) || null;
}
