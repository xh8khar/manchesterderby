const SITE_URL = 'https://www.manchesterderby.com';

export const config = {
  base: '',
  site: {
    name: 'Manchester Derby',
    tagline: 'Man Utd vs Man City — Scores, Head-to-Head & Next Derby',
    url: SITE_URL,
    description: 'Manchester City vs Manchester United (Man Utd vs Man City): every derby score, the head-to-head record, next kick-off time, tickets and TV guide.',
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    robots: 'follow, index',
    favicon: '/favicon.svg',
    locale: 'en-US'
  },
  api: {
    city: 'https://raw.githubusercontent.com/xh8khar/manchesterderby/main/data/city.json',
    united: 'https://raw.githubusercontent.com/xh8khar/manchesterderby/main/data/united.json',
    past: 'https://raw.githubusercontent.com/xh8khar/manchesterderby/main/data/past.json'
  },
  fonts: {
    preconnect: ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'],
    css: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,500;0,600;0,700;0,800;1,700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Manrope:wght@400;500;600;700;800&display=swap'
  },
  nav: {
    menuItems: [
      { key: '/', label: 'Derbies' },
      { key: '/history/', label: 'History' },
      { key: '/man-city/', label: 'Man City' },
      { key: '/man-united/', label: 'Man United' },
      { key: '/past-matches/', label: 'Past Matches' },
      { key: '/records/', label: 'Records' },
      { key: '/articles/', label: 'Articles' }
    ]
  },
  ads: {
    client: import.meta.env.PUBLIC_ADSENSE_CLIENT || ''
  },
  contactEmail: 'contact@manchesterderby.com',
  footer: {
    description: 'Every meeting between Manchester City and Manchester United, the head-to-head record, and upcoming fixtures for both clubs.',
    copyright: `© ${new Date().getFullYear()} Manchester Derby. All rights reserved. Manchester Derby is an independent, fan-based project sharing match history, stats, squad lists, and fixture information for supporters. We are not affiliated with, endorsed by, or connected to Manchester City FC, Manchester United FC, the Premier League, the FA, or any other club or competition.`,
    groups: [
      {
        heading: 'Explore',
        links: [
          { href: '/', label: 'Derby History' },
          { href: '/next-derby/', label: 'Next Derby Preview' },
          { href: '/history/', label: 'The Derby Story' },
          { href: '/man-city/', label: 'Man City Matches' },
          { href: '/man-united/', label: 'Man United Matches' },
          { href: '/past-matches/', label: 'All Past Matches' }
        ]
      },
      {
        heading: 'Guides',
        links: [
          { href: '/articles/', label: 'All Guides & Stories' },
          { href: '/articles/famous-manchester-derby-matches/', label: 'Classic Derbies' },
          { href: '/articles/manchester-derby-records/', label: 'Records & Stats' },
          { href: '/articles/players-who-played-for-both-clubs/', label: 'Crossing the Divide' },
          { href: '/articles/manchester-derby-stadiums/', label: 'Stadiums Guide' },
          { href: '/articles/manchester-derby-guide/', label: 'First-Timer\'s Guide' },
          { href: '/manchester-derby-tickets/', label: 'Derby Tickets Guide' },
          { href: '/where-to-watch-manchester-derby/', label: 'Where to Watch' },
          { href: '/articles/best-accommodation-manchester-derby/', label: 'Visiting Manchester' }
        ]
      },
      {
        heading: 'Site',
        links: [
          { href: '/about/', label: 'About Us' },
          { href: '/contact/', label: 'Contact' },
          { href: '/privacy-policy/', label: 'Privacy Policy' },
          { href: '/terms/', label: 'Terms & Disclaimer' }
        ]
      }
    ]
  },
  text: {
    backToHistory: 'Back to derby history'
  }
};
