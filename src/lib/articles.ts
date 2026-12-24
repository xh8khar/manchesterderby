export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
}

export const ARTICLES: ArticleMeta[] = [
  {
    slug: 'famous-manchester-derby-matches',
    title: 'Ten Classic Manchester Derbies That Defined the Rivalry',
    description: 'From Denis Law\'s back-heel and Owen\'s 95th-minute winner to the 6–1 at Old Trafford and two Wembley cup finals — the matches every fan remembers.',
    category: 'Matches',
    readTime: '8 min read'
  },
  {
    slug: 'manchester-derby-records',
    title: 'Manchester Derby Records, Stats and Head-to-Head Explained',
    description: 'The all-time head-to-head, biggest wins, record crowds, hat-tricks, formation trends and the numbers behind the modern era.',
    category: 'Stats',
    readTime: '7 min read'
  },
  {
    slug: 'players-who-played-for-both-clubs',
    title: 'Players and Managers Who Crossed the Manchester Divide',
    description: 'Denis Law, Peter Schmeichel, Carlos Tevez, Billy Meredith, Matt Busby and the rare figures who represented both City and United.',
    category: 'People',
    readTime: '6 min read'
  },
  {
    slug: 'manchester-derby-stadiums',
    title: 'Manchester Derby Stadiums: Old Trafford, the Etihad and the Grounds in Between',
    description: 'How the fixture moved from Hyde Road and Maine Road to the Etihad and Old Trafford — and why the four-mile gap matters.',
    category: 'Venues',
    readTime: '6 min read'
  },
  {
    slug: 'manchester-derby-guide',
    title: 'A First-Timer\'s Guide to the Manchester Derby',
    description: 'Why City vs United matters, how the rivalry evolved, the phrases you will hear, and how to follow the fixture using our archive.',
    category: 'Guide',
    readTime: '7 min read'
  }
];
