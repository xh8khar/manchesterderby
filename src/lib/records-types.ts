import type { Match } from './types';

export interface RecordColumn {
  key: string;
  label: string;
}

export interface RecordRow {
  [key: string]: string | number | undefined;
  href?: string;
}

export interface RecordTable {
  title?: string;
  columns: RecordColumn[];
  rows: RecordRow[];
  note?: string;
}

export interface RecordFact {
  value: string;
  label: string;
  tone?: 'city' | 'united';
}

export interface RecordSection {
  heading: string;
  intro?: string[];
  facts?: RecordFact[];
  tables?: RecordTable[];
  after?: string[];
}

export interface RecordFaq {
  q: string;
  a: string;
}

export interface RecordPage {
  slug: string;
  title: string;
  pageTitle: string;
  description: string;
  eyebrow: string;
  lead: string;
  meta: string;
  sections: RecordSection[];
  faqs: RecordFaq[];
  related: Array<{ href: string; label: string }>;
}

export interface ScorerStat {
  player: string;
  goals: number;
  clubs: Set<string>;
}

export interface AssistStat {
  player: string;
  assists: number;
  clubs: Set<string>;
}

export interface AppStat {
  player: string;
  apps: number;
  starts: number;
  subs: number;
  minutes: number;
  clubs: Set<string>;
}

export interface ManagerStat {
  manager: string;
  club: string;
  matches: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
}

export interface ManagerDuelStat {
  cityManager: string;
  unitedManager: string;
  matches: number;
  cityWins: number;
  draws: number;
  unitedWins: number;
}

export interface RedCardRow {
  date: string;
  player: string;
  club: string;
  minute: number;
  type: string;
  match: string;
  competition: string;
  href: string;
  iso: string;
}

export interface ComebackRow {
  date: string;
  match: string;
  teamBehind: string;
  deficit: number;
  result: string;
  competition: string;
  href: string;
  iso: string;
  venue: string;
}

export interface ArchiveStats {
  total: number;
  cityWins: number;
  draws: number;
  unitedWins: number;
  cityGoals: number;
  unitedGoals: number;
  competitiveTotal: number;
  competitiveCityWins: number;
  competitiveDraws: number;
  competitiveUnitedWins: number;
  competitiveCityGoals: number;
  competitiveUnitedGoals: number;
  averageGoals: string;
  highestScoringSeason: { season: string; goals: number; matches: number };
  topScorers: ScorerStat[];
  topAssists: AssistStat[];
  topApps: AppStat[];
  plMinutes: Array<{ player: string; club: string; apps: number; minutes: number }>;
  fastestGoals: Array<{
    minute: number;
    player: string;
    club: string;
    match: string;
    date: string;
    competition: string;
    ownGoal: boolean;
    href: string;
  }>;
  hatTricks: Array<{
    player: string;
    club: string;
    goals: number;
    match: string;
    date: string;
    competition: string;
    href: string;
  }>;
  singleMatchAssists: Array<{
    player: string;
    club: string;
    assists: number;
    match: string;
    date: string;
    competition: string;
    href: string;
  }>;
  redCards: RedCardRow[];
  cardSummary: Array<{ club: string; yellow: number; red: number }>;
  comebacks: ComebackRow[];
  managers: ManagerStat[];
  managerDuels: ManagerDuelStat[];
  competitionRows: RecordRow[];
  venueRows: RecordRow[];
  seasonRows: RecordRow[];
  biggestWins: RecordRow[];
  highestScoring: RecordRow[];
  allMatchRows: RecordRow[];
  youngestScorers: RecordRow[];
  goalContributionRows: RecordRow[];
  matchesOldToNew: Match[];
}

export const ALL_TIME_HEAD_TO_HEAD = {
  played: 199,
  unitedWins: 81,
  cityWins: 63,
  draws: 55,
  asOf: '13 September 2026'
};
