import { VISITOR_GUIDES } from './visitor-guides';

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
}

const CORE_ARTICLES: ArticleMeta[] = [
  {
    slug: 'famous-manchester-derby-matches',
    title: 'Ten Classic Manchester Derbies That Defined the Rivalry',
    description: "From Denis Law's back-heel and Owen's 95th-minute winner to the 6–1 at Old Trafford and two Wembley cup finals — the matches every fan remembers.",
    category: 'Matches',
    readTime: '8 min read'
  },
  {
    slug: 'manchester-derby-records',
    title: 'Manchester Derby Stats & Records: Top Scorers, Head-to-Head & Biggest Wins',
    description: 'All-time head-to-head, top scorers, most Premier League minutes, biggest wins, record crowds, hat-tricks and archive leaders.',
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
    title: 'Manchester Derby Rivalry Guide: City vs United Differences & Rivals',
    description: 'Who City and United rival, the differences between the clubs, chants, Derbyshire mix-ups and how the Manchester derby took its modern shape.',
    category: 'Guide',
    readTime: '8 min read'
  }
];

const VISITOR_ARTICLES: ArticleMeta[] = VISITOR_GUIDES.map((guide) => ({
  slug: guide.slug,
  title: guide.title,
  description: guide.description,
  category: guide.category,
  readTime: '9 min read'
}));

export const ARTICLES: ArticleMeta[] = [...CORE_ARTICLES, ...VISITOR_ARTICLES];
