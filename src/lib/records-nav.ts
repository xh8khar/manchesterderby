export interface RecordNavItem {
  slug: string;
  label: string;
  menuLabel: string;
  description: string;
  readTime: string;
}

export const RECORDS_NAV: RecordNavItem[] = [
  {
    slug: 'top-scorers',
    label: 'Manchester Derby All-Time Top Scorers',
    menuLabel: 'Top Scorers',
    description: 'Wayne Rooney leads the all-time list with 11 goals, with the archive leaders from 2010 to 2026 also ranked.',
    readTime: '7 min read',
  },
  {
    slug: 'best-goals',
    label: 'Best Goals in Manchester Derby History',
    menuLabel: 'Best Goals',
    description: 'Rooney\'s overhead kick, Owen\'s 95th-minute winner, Law\'s back-heel, Gündoğan\'s 12-second strike and more.',
    readTime: '8 min read',
  },
  {
    slug: 'biggest-victories',
    label: 'Biggest Manchester Derby Victories of All Time',
    menuLabel: 'Biggest Victories',
    description: 'Every 6–1, 5–0 and 5–1 derby, plus the biggest wins in the 1881–2026 archive.',
    readTime: '6 min read',
  },
  {
    slug: 'greatest-matches',
    label: 'Greatest Manchester Derby Matches Ever Played',
    menuLabel: 'Greatest Matches',
    description: 'From the 1974 back-heel to the 2009 4–3, the 6–1, the 6–3 and two Wembley cup finals.',
    readTime: '9 min read',
  },
  {
    slug: 'head-to-head',
    label: 'Manchester Derby All-Time Head-to-Head Record',
    menuLabel: 'Head-to-Head',
    description: 'The 199-match all-time record and the full 1881–2026 archive broken down by competition and venue.',
    readTime: '7 min read',
  },
  {
    slug: 'most-appearances',
    label: 'Players with the Most Manchester Derby Appearances',
    menuLabel: 'Most Appearances',
    description: 'Ryan Giggs, Billy Meredith, David De Gea and the all-time appearance leaders ranked by starts, sub apps and minutes.',
    readTime: '6 min read',
  },
  {
    slug: 'most-assists',
    label: 'Manchester Derby All-Time Assists Leaders',
    menuLabel: 'Most Assists',
    description: 'Bernardo Silva leads the archive assist chart, with every recorded assist from 2010 to 2026 ranked.',
    readTime: '5 min read',
  },
  {
    slug: 'fastest-goals',
    label: 'Fastest Goals in Manchester Derby History',
    menuLabel: 'Fastest Goals',
    description: 'Gündoğan\'s 12-second FA Cup final goal, Dzeko\'s opener after a minute and the archive\'s quickest strikes.',
    readTime: '5 min read',
  },
  {
    slug: 'players-who-played-for-both',
    label: 'Players Who Played for Both Manchester United and Manchester City',
    menuLabel: 'Played for Both',
    description: 'Meredith, Law, Schmeichel, Tevez, Sancho and the players and managers who crossed the divide.',
    readTime: '7 min read',
  },
  {
    slug: 'results-by-season',
    label: 'Manchester Derby Results by Season',
    menuLabel: 'Results by Season',
    description: 'Every season from 1881–82 to 2026–27, with the full match-by-match derby record.',
    readTime: '9 min read',
  },
  {
    slug: 'managers',
    label: 'Most Successful Managers in Manchester Derby History',
    menuLabel: 'Managers',
    description: 'Ferguson, Busby, Guardiola and every manager\'s all-time derby record from 1881.',
    readTime: '6 min read',
  },
  {
    slug: 'biggest-comebacks',
    label: 'Most Dramatic Comebacks in Manchester Derby History',
    menuLabel: 'Biggest Comebacks',
    description: 'Two-goal turnarounds, late winners and the archived matches where a lead was overturned.',
    readTime: '6 min read',
  },
  {
    slug: 'red-card-records',
    label: 'Manchester Derby Red Card Records',
    menuLabel: 'Red Card Records',
    description: 'Every recorded sending-off in the archive, plus the landmark red cards from derby history.',
    readTime: '5 min read',
  },
  {
    slug: 'youngest-goalscorers',
    label: 'Youngest Goalscorers in Manchester Derby History',
    menuLabel: 'Youngest Scorers',
    description: 'Ryan Giggs, Marcus Rashford, Kobbie Mainoo and the youngest players to score in the derby.',
    readTime: '6 min read',
  },
  {
    slug: 'highest-scoring-matches',
    label: 'Manchester Derby Highest-Scoring Matches',
    menuLabel: 'Highest-Scoring Matches',
    description: 'The 6–3, 6–1, 4–3 and every high-scoring classic ranked by total goals.',
    readTime: '6 min read',
  }
];

export function recordHref(slug: string): string {
  return `/records/${slug}/`;
}
