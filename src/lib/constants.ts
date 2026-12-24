export const TEAMS = {
  city: {
    id: 8456,
    name: 'Manchester City',
    short: 'Man City',
    logo: 'https://img.singhs.com.np/team/8456.png'
  },
  united: {
    id: 10260,
    name: 'Manchester United',
    short: 'Man United',
    logo: 'https://img.singhs.com.np/team/10260.png'
  }
} as const;

export type TeamKey = keyof typeof TEAMS;

export const CITY_ID = TEAMS.city.id;
export const UNITED_ID = TEAMS.united.id;
export const DERBY_VENUES = ['Etihad Stadium', 'Old Trafford', 'Neutral'] as const;
