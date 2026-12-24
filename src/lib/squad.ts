import citySquad from '../../data/squad-city.json';
import unitedSquad from '../../data/squad-united.json';
import type { TeamKey } from './constants';

export interface SquadMember {
  id: number;
  name: string;
  age: number | null;
  country: string;
  image: string;
}

export interface SquadGroup {
  key: string;
  players: SquadMember[];
}

export interface SquadData {
  source: string;
  teamId: number;
  teamName: string;
  season: string;
  coach: SquadMember | null;
  groups: SquadGroup[];
}

export const GROUP_LABELS: Record<string, string> = {
  keepers: 'Goalkeepers',
  defenders: 'Defenders',
  midfielders: 'Midfielders',
  attackers: 'Attackers'
};

const SQUADS: Record<TeamKey, SquadData> = {
  city: citySquad as SquadData,
  united: unitedSquad as SquadData
};

export function getSquad(team: TeamKey): SquadData {
  return SQUADS[team];
}

export function squadSize(squad: SquadData): number {
  return squad.groups.reduce((sum, group) => sum + group.players.length, 0);
}
