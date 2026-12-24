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
  events?: unknown[];
  stats?: Record<string, unknown>;
  weather?: Weather;
  player_of_the_match?: PlayerOfTheMatch;
}
