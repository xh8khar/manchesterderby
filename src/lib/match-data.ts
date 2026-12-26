import type { Match, MatchEvent, Scorer, StatEntry } from './types';

export type MatchSide = 'home' | 'away';

export function scorersForSide(match: Match, side: MatchSide): Scorer[] {
  const list = side === 'home' ? match.home_scorers : match.away_scorers;
  if (Array.isArray(list)) return list;
  return [];
}

export function allScorers(match: Match): Array<Scorer & { side: MatchSide }> {
  return [
    ...scorersForSide(match, 'home').map((scorer) => ({ ...scorer, side: 'home' as const })),
    ...scorersForSide(match, 'away').map((scorer) => ({ ...scorer, side: 'away' as const }))
  ].sort((a, b) => Number(a.minute) - Number(b.minute));
}

export function scorerMinuteText(scorer: Scorer): string {
  const minute = Number(scorer.minute);
  const suffix = scorer.own_goal ? ' (OG)' : '';
  const minuteText = Number.isFinite(minute) && minute > 0 ? ` ${minute}'` : '';
  return `${scorer.player}${suffix}${minuteText}`;
}

export function scorerLine(match: Match, side: MatchSide): string {
  const list = scorersForSide(match, side);
  if (list.length > 0) return list.map(scorerMinuteText).join(', ');
  return (side === 'home' ? match.home_scorer : match.away_scorer) || '';
}

export function eventsFor(match: Match): MatchEvent[] {
  const events = Array.isArray(match.events) ? match.events : [];
  return [...events].sort((a, b) => Number(a.minute) - Number(b.minute));
}

export function eventDescription(event: MatchEvent): string {
  if (event.type === 'Goal') {
    const assist = event.assist && !/^assist by\s*$/i.test(event.assist)
      ? event.assist.replace(/^assist by\s*/i, '')
      : '';
    return `${event.player || 'Goal'}${event.own_goal ? ' (OG)' : ''}${assist ? ` — assist ${assist}` : ''}`;
  }
  if (event.type === 'Card') {
    return `${event.player || 'Player'} — ${event.card || 'Card'} card`;
  }
  if (event.type === 'Substitution') {
    return `${event.player_in || 'In'} on for ${event.player_out || 'Out'}`;
  }
  return event.player || event.type;
}

export function cardKind(event: MatchEvent): 'yellow' | 'red' | 'yellowred' {
  const card = String(event.card || '').toLowerCase();
  if (card.includes('yellowred') || card.includes('second')) return 'yellowred';
  if (card.includes('red')) return 'red';
  return 'yellow';
}

export function goalEvents(match: Match): MatchEvent[] {
  return eventsFor(match).filter((event) => event.type === 'Goal');
}

export function cardEvents(match: Match): MatchEvent[] {
  return eventsFor(match).filter((event) => event.type === 'Card');
}

export function substitutionEvents(match: Match): MatchEvent[] {
  return eventsFor(match).filter((event) => event.type === 'Substitution');
}

const STAT_GROUP_KEYS = new Set([
  'physical_metrics',
  'defense',
  'passes',
  'duels',
  'discipline',
  'shots',
  'matchstats'
]);

export interface StatGroup {
  label: string;
  keys: string[];
}

export const STAT_GROUPS: StatGroup[] = [
  {
    label: 'Possession & attack',
    keys: [
      'BallPossesion',
      'expected_goals',
      'total_shots',
      'ShotsOnTarget',
      'ShotsOffTarget',
      'blocked_shots',
      'shots_woodwork',
      'shots_inside_box',
      'shots_outside_box',
      'big_chance',
      'big_chance_missed_title',
      'touches_opp_box',
      'corners',
      'Offsides'
    ]
  },
  {
    label: 'Passing',
    keys: ['accurate_passes', 'own_half_passes', 'opposition_half_passes', 'long_balls_accurate', 'accurate_crosses', 'player_throws']
  },
  {
    label: 'Defending',
    keys: [
      'matchstats.headers.tackles',
      'interceptions',
      'shot_blocks',
      'clearances',
      'keeper_saves',
      'duel_won',
      'ground_duels_won',
      'aerials_won'
    ]
  },
  {
    label: 'Discipline',
    keys: ['fouls', 'yellow_cards', 'red_cards']
  },
  {
    label: 'Physical',
    keys: [
      'physical_metrics_distance_covered',
      'physical_metrics_running',
      'physical_metrics_sprinting',
      'physical_metrics_number_of_sprints',
      'physical_metrics_walking'
    ]
  }
];

export interface StatRow {
  key: string;
  title: string;
  home: number | string;
  away: number | string;
  homeValue: number;
  awayValue: number;
  homePct: number;
  awayPct: number;
}

function numericValue(value: number | string | undefined): number {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  const match = String(value ?? '').match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

export function displayStatValue(value: number | string | undefined): string {
  if (value === undefined || value === null || value === '') return '—';
  if (typeof value === 'number') return value.toLocaleString('en-US');
  return String(value);
}

function makeStatRow(key: string, entry: StatEntry): StatRow {
  const homeValue = numericValue(entry.home);
  const awayValue = numericValue(entry.away);
  const total = homeValue + awayValue;
  const homePct = total > 0 ? (homeValue / total) * 100 : 50;
  return {
    key,
    title: entry.title || key,
    home: entry.home,
    away: entry.away,
    homeValue,
    awayValue,
    homePct,
    awayPct: 100 - homePct
  };
}

export function statGroups(match: Match): Array<{ label: string; rows: StatRow[] }> {
  const stats = match.stats || {};
  const seen = new Set<string>();
  const groups: Array<{ label: string; rows: StatRow[] }> = [];

  for (const group of STAT_GROUPS) {
    const rows: StatRow[] = [];
    for (const key of group.keys) {
      const entry = stats[key];
      if (!entry) continue;
      seen.add(key);
      if (numericValue(entry.home) === 0 && numericValue(entry.away) === 0) continue;
      rows.push(makeStatRow(key, entry));
    }
    if (rows.length > 0) groups.push({ label: group.label, rows });
  }

  const otherRows: StatRow[] = [];
  for (const [key, entry] of Object.entries(stats)) {
    if (seen.has(key) || STAT_GROUP_KEYS.has(key)) continue;
    if (!entry || typeof entry !== 'object') continue;
    if (numericValue(entry.home) === 0 && numericValue(entry.away) === 0) continue;
    otherRows.push(makeStatRow(key, entry));
  }
  if (otherRows.length > 0) groups.push({ label: 'More stats', rows: otherRows });

  return groups;
}

export function keyStats(match: Match): StatRow[] {
  const groups = statGroups(match);
  return groups[0]?.rows.slice(0, 6) ?? [];
}

export function hasEvents(match: Match): boolean {
  return (match.events?.length ?? 0) > 0;
}

export function hasStats(match: Match): boolean {
  return statGroups(match).length > 0;
}
