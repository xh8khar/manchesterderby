export const TEAMS = {
  city: {
    id: 8456,
    name: 'Manchester City',
    short: 'Man City',
    logo: '/logos/team/8456.png',
    socials: [
      { platform: 'x', label: 'X', href: 'https://x.com/ManCity' },
      { platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/mancity' },
      { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mancity' },
      { platform: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/mancity' },
      { platform: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@mancity' },
      { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/manchester-city-football-club' }
    ]
  },
  united: {
    id: 10260,
    name: 'Manchester United',
    short: 'Man United',
    logo: '/logos/team/10260.png',
    socials: [
      { platform: 'x', label: 'X', href: 'https://x.com/ManUtd' },
      { platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/manchesterunited' },
      { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/manchesterunited' },
      { platform: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/manchesterunited' },
      { platform: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@manchesterunited' },
      { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/manchester-united' }
    ]
  }
} as const;

export type TeamKey = keyof typeof TEAMS;

export const CITY_ID = TEAMS.city.id;
export const UNITED_ID = TEAMS.united.id;
export const DERBY_VENUES = ['Etihad Stadium', 'Old Trafford', 'Neutral'] as const;
