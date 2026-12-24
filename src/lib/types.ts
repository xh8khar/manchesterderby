export interface TeamSide {
  team_id: number;
  name: string;
  short_name: string;
  logo: string;
  score: number;
}

export interface HeadToHead {
  homeWins?: number;
  draws?: number;
  awayWins?: number;
}

export interface PregameForm {
  home?: string;
  away?: string;
}

export interface Lineups {
  home_formation?: string;
  away_formation?: string;
  home_players?: string[];
  away_players?: string[];
  home_subs?: string[];
  away_subs?: string[];
  home_missing_players?: string[];
  away_missing_players?: string[];
}

export interface Scorer {
  player: string;
  minute: number;
  own_goal?: boolean;
  assist?: string;
}

export interface MatchEvent {
  minute: number;
  type: string;
  team: 'home' | 'away' | string;
  player?: string;
  player_id?: number;
  assist?: string;
  own_goal?: boolean;
  home_score?: number;
  away_score?: number;
  card?: string;
  player_out?: string;
  player_in?: string;
}

export interface StatEntry {
  title: string;
  home: number | string;
  away: number | string;
}

export interface PlayerOfTheMatch {
  name?: string;
  team?: string;
  rating?: number;
  minutes_played?: number;
}

export interface Weather {
  temperature?: number;
  description?: string;
  wind_speed?: number;
  wind_direction?: string;
  humidity?: number;
  precipitation?: number;
  cloud_cover?: number;
}

export interface Match {
  match_id: number;
  league: string;
  league_id: number;
  round: string;
  kickoff_utc: string;
  kickoff_jst: string;
  status: string;
  league_logo: string;
  home: TeamSide;
  away: TeamSide;
  score: string;
  home_scorer?: string;
  away_scorer?: string;
  home_scorers?: Scorer[];
  away_scorers?: Scorer[];
  venue: string;
  venue_city: string;
  venue_country: string;
  venue_lat: number;
  venue_lng: number;
  stadium_capacity: number;
  stadium_surface: string;
  referee: string;
  attendance: number;
  home_manager: string;
  away_manager: string;
  h2h?: HeadToHead;
  pregame_form?: PregameForm;
  lineup_type?: string;
  lineups?: Lineups;
  events?: MatchEvent[];
  stats?: Record<string, StatEntry>;
  weather?: Weather;
  player_of_the_match?: PlayerOfTheMatch;
}
