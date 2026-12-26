import { TEAMS } from './constants';
import { ALL_TIME_HEAD_TO_HEAD, type ArchiveStats, type RecordPage } from './records-types';
import { RELATED_ALL } from './records-related';
import { clubNameFromSet } from './records-stats';

export function buildRecordPagesPartOne(stats: ArchiveStats, modernStats: ArchiveStats): RecordPage[] {
  const topScorersPage: RecordPage = {
    slug: 'top-scorers',
    title: 'Manchester Derby All-Time Top Scorers',
    pageTitle: 'Manchester Derby All-Time Top Scorers — Record Goalscorers | Manchester Derby',
    description: 'Wayne Rooney is the all-time Manchester derby top scorer with 11 goals. See the full list of record derby goalscorers, hat-tricks and the 2010–2026 archive leaders.',
    eyebrow: 'Records · Goals',
    lead: 'Wayne Rooney leads the all-time Manchester derby scoring chart with 11 goals for United, while Erling Haaland and Sergio Agüero set the pace in the modern archive. Every figure below is tied to competitive derby records or to the goal events in this site’s 2010–2026 match data.',
    meta: 'All-time figures to 13 September 2026 · Event data from 1881 to 2026',
    sections: [
      {
        heading: 'All-time Manchester derby top scorers',
        intro: [
          'The all-time list counts competitive meetings from 1881 to 13 September 2026. United’s Wayne Rooney remains out in front on 11 goals, with City pair Joe Hayes and Francis Lee next on 10 each.'
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'goals', label: 'Derby goals' },
              { key: 'note', label: 'Context' }
            ],
            rows: [
              { rank: 1, player: 'Wayne Rooney', club: 'Man United', goals: 11, note: 'All-time leader; 5 of his goals are in the archive window' },
              { rank: 2, player: 'Joe Hayes', club: 'Man City', goals: 10, note: 'City forward of the 1950s' },
              { rank: 3, player: 'Francis Lee', club: 'Man City', goals: 10, note: 'Derby scorer in the 1960s and 1970s' },
              { rank: 4, player: 'Sergio Agüero', club: 'Man City', goals: 9, note: '9 archive goals in 15 derby appearances' },
              { rank: 5, player: 'Bobby Charlton', club: 'Man United', goals: 9, note: 'United’s long-standing goalscoring legend' },
              { rank: 6, player: 'Erling Haaland', club: 'Man City', goals: 9, note: 'All 9 have come since October 2022' },
              { rank: 7, player: 'Colin Bell', club: 'Man City', goals: 8, note: 'City midfield great' },
              { rank: 8, player: 'Eric Cantona', club: 'Man United', goals: 8, note: 'Decisive derby scorer of the 1990s' },
              { rank: 9, player: 'Brian Kidd', club: 'Both clubs', goals: 8, note: 'Scored for both Manchester clubs' },
              { rank: 10, player: 'Joe Spence', club: 'Man United', goals: 8, note: 'United forward of the 1920s' },
              { rank: 11, player: 'Phil Foden', club: 'Man City', goals: 7, note: 'Includes a hat-trick in the 6–3 in 2022' },
              { rank: 12, player: 'Marcus Rashford', club: 'Man United', goals: 7, note: 'Includes 7 archive goals in 23 derby appearances' }
            ],
            note: 'Competitive meetings only. Wartime and friendly matches are excluded from the all-time list.'
          }
        ]
      },
      {
        heading: 'All-time scoring chart from recorded goal events (1881–2026)',
        intro: [
          `This table is calculated directly from Goal events in the ${stats.total} derbies in the site archive, including every competitive match from 1881 to 2026. Own goals are excluded from player totals.`,
          `${stats.topScorers[0]?.player ?? 'Wayne Rooney'} leads the recorded chart with ${stats.topScorers[0]?.goals ?? 11} goals, ahead of ${stats.topScorers[1]?.player ?? 'Joe Hayes'} and ${stats.topScorers[2]?.player ?? 'Francis Lee'} on ${stats.topScorers[1]?.goals ?? 10} each.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'goals', label: 'Goals' },
              { key: 'assists', label: 'Assists' },
              { key: 'apps', label: 'Apps' },
              { key: 'contributions', label: 'Goals + assists' }
            ],
            rows: stats.topScorers.slice(0, 20).map((scorer, index) => {
              const assist = stats.topAssists.find((item) => item.player === scorer.player)?.assists ?? 0;
              const app = stats.topApps.find((item) => item.player === scorer.player)?.apps ?? 0;
              return {
                rank: index + 1,
                player: scorer.player,
                club: clubNameFromSet(scorer.clubs),
                goals: scorer.goals,
                assists: assist,
                apps: app,
                contributions: scorer.goals + assist
              };
            }),
            note: 'Goals are counted from non-own-goal Goal events from 1881 to 2026; assists only where the match feed records an assist provider (modern archive).'
          }
        ]
      },
      {
        heading: 'Derby hat-tricks',
        intro: [
          'Eight competitive Manchester derby hat-tricks are recorded in the archive goal events, from Richard Smith’s four for United in 1894 to the Phil Foden and Erling Haaland doubles in 2022.'
        ],
        tables: [
          {
            columns: [
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'goals', label: 'Goals' },
              { key: 'match', label: 'Match' },
              { key: 'date', label: 'Date' },
              { key: 'competition', label: 'Competition' }
            ],
            rows: stats.hatTricks.map((item) => ({
              href: item.href,
              player: item.player,
              club: item.club,
              goals: item.goals,
              match: item.match,
              date: item.date,
              competition: item.competition
            })),
            note: 'Also in the all-time list: Andrei Kanchelskis for United in the 5–0 win of November 1994, among eight competitive derby hat-tricks.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'Who is the all-time Manchester derby top scorer?',
        a: 'Wayne Rooney is the all-time Manchester derby top scorer with 11 goals for Manchester United. Joe Hayes and Francis Lee are next on 10 each for Manchester City, followed by Sergio Agüero, Bobby Charlton and Erling Haaland on 9.'
      },
      {
        q: 'Who has scored the most Manchester derby goals in the Premier League era?',
        a: `In this site’s modern archive from 2010–11 to 2026–27, Erling Haaland and Sergio Agüero are level on ${modernStats.topScorers[0]?.goals ?? 9} goals each. Phil Foden and Marcus Rashford are next on 7.`
      },
      {
        q: 'How many goals has Erling Haaland scored in Manchester derbies?',
        a: `Erling Haaland has scored 9 goals in ${modernStats.total} modern archive derbies, including a hat-trick in City’s 6–3 win in October 2022 and the winner at Old Trafford on 13 September 2026.`
      },
      {
        q: 'Which players have scored a Manchester derby hat-trick?',
        a: 'Eight players have scored a competitive derby hat-trick. In the modern archive, Phil Foden and Erling Haaland both scored three in City’s 6–3 win over United on 2 October 2022. Andrei Kanchelskis scored a hat-trick for United in the 5–0 win in November 1994.'
      }
    ],
    related: RELATED_ALL['top-scorers']
  };

  const bestGoalsPage: RecordPage = {
    slug: 'best-goals',
    title: 'Best Goals in Manchester Derby History',
    pageTitle: 'Best Manchester Derby Goals — Iconic Strikes & Goal Contributions | Manchester Derby',
    description: 'The greatest goals in Manchester derby history: Rooney’s overhead kick, Owen’s 95th-minute winner, Law’s back-heel, Gündoğan’s 12-second strike and the archive’s top goal contributors.',
    eyebrow: 'Records · Iconic strikes',
    lead: 'Some derby goals are remembered for their technique, others for the moment they arrived. From Denis Law’s back-heel to İlkay Gündoğan’s 12-second cup final opener, these are the strikes that defined the fixture — followed by the goal contributions calculated from the archive.',
    meta: 'Historical goals to 2026 · Archive contributions from 2010–11 to 2026–27',
    sections: [
      {
        heading: 'The greatest Manchester derby goals',
        intro: [
          'Ranking goals is always subjective, but these strikes combine technical quality, occasion and consequence. Dates, scores and competitions are checked against the derby record.'
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'date', label: 'Date' },
              { key: 'match', label: 'Match' },
              { key: 'detail', label: 'Why it stands out' }
            ],
            rows: [
              { rank: 1, player: 'Wayne Rooney', club: 'Man United', date: '12 Feb 2011', match: 'Man United 2–1 Man City', detail: 'Acrobatic overhead kick at the Stretford End to win the derby in the 78th minute.' },
              { rank: 2, player: 'Michael Owen', club: 'Man United', date: '20 Sep 2009', match: 'Man United 4–3 Man City', detail: '95th-minute winner in a seven-goal classic later voted the best Premier League match of its first 20 seasons.' },
              { rank: 3, player: 'Denis Law', club: 'Man City', date: '27 Apr 1974', match: 'Man United 0–1 Man City', detail: 'Back-heel against his former club that helped send United down; Law did not celebrate.' },
              { rank: 4, player: 'İlkay Gündoğan', club: 'Man City', date: '3 Jun 2023', match: 'Man City 2–1 Man United', detail: 'Scored after 12 seconds of the FA Cup final — the fastest goal in the history of the competition.' },
              { rank: 5, player: 'Vincent Kompany', club: 'Man City', date: '30 Apr 2012', match: 'Man City 1–0 Man United', detail: 'Powerful header from a corner that swung the 2011–12 title race back towards City.' },
              { rank: 6, player: 'Robin van Persie', club: 'Man United', date: '9 Dec 2012', match: 'Man City 2–3 Man United', detail: 'Deflected 92nd-minute free kick that broke City’s long unbeaten home record in the league.' },
              { rank: 7, player: 'Sergio Agüero', club: 'Man City', date: '23 Oct 2011', match: 'Man United 1–6 Man City', detail: 'Third goal of the 6–1 rout at Old Trafford, finishing a sweeping City move.' },
              { rank: 8, player: 'Yaya Touré', club: 'Man City', date: '16 Apr 2011', match: 'Man City 1–0 Man United', detail: 'FA Cup semi-final winner at Wembley that sent City towards their first major trophy in 35 years.' },
              { rank: 9, player: 'Amad Diallo', club: 'Man United', date: '15 Dec 2024', match: 'Man City 1–2 Man United', detail: '90th-minute winner at the Etihad after Bruno Fernandes had equalised two minutes earlier.' },
              { rank: 10, player: 'Bernardo Silva', club: 'Man City', date: '10 Aug 2024', match: 'Man City 1–1 Man United', detail: '89th-minute equaliser in the Community Shield that took the season opener to penalties.' }
            ]
          }
        ]
      },
      {
        heading: 'Archive goal contributions leaders',
        intro: [
          `Goals and assists are combined below from the ${modernStats.total} modern archive derbies. The figures show how much of the modern fixture has run through a small group of creators.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'goals', label: 'Goals' },
              { key: 'assists', label: 'Assists' },
              { key: 'total', label: 'Goal contributions' }
            ],
            rows: modernStats.goalContributionRows,
            note: 'Assists are only counted when the match feed includes an assist provider; not every goal in the archive has one.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'What is considered the best goal in Manchester derby history?',
        a: 'Wayne Rooney’s overhead kick for United against City on 12 February 2011 is the strike most often named as the greatest derby goal. Michael Owen’s 95th-minute winner in 2009, Denis Law’s back-heel in 1974 and İlkay Gündoğan’s 12-second FA Cup final goal in 2023 are the other most celebrated moments.'
      },
      {
        q: 'What is the fastest goal in Manchester derby history?',
        a: 'İlkay Gündoğan scored after 12 seconds for Manchester City in the 2023 FA Cup final at Wembley. It is the fastest goal ever scored in an FA Cup final. In the archive’s integer-minute data, Edin Dzeko’s goal after one minute in March 2014 is the quickest recorded.'
      },
      {
        q: 'Who has the most goal contributions in the modern Manchester derby archive?',
        a: 'Erling Haaland leads the archive on goal contributions with 9 goals and 3 assists, one ahead of Bernardo Silva with 4 goals and 7 assists. Kevin De Bruyne and Bruno Fernandes are next in the combined table.'
      }
    ],
    related: RELATED_ALL['best-goals']
  };

  const biggestVictoriesPage: RecordPage = {
    slug: 'biggest-victories',
    title: 'Biggest Manchester Derby Victories of All Time',
    pageTitle: 'Biggest Manchester Derby Wins — Heaviest Defeats & Scorelines | Manchester Derby',
    description: 'Every biggest Manchester derby victory: City’s two 6–1 wins at Old Trafford, the 5–0 and 5–1 results, and the largest winning margins in the 1881–2026 archive.',
    eyebrow: 'Records · Scorelines',
    lead: 'The heaviest derby wins tell the story of both clubs’ peaks. Manchester City’s 6–1 at Old Trafford in 2011 matched their 1926 scoreline, while United’s 5–1 at Maine Road in 1989 and 5–0 in 1994 remain landmarks of their own.',
    meta: 'All-time results to 13 September 2026 · Archive tables calculated from match data',
    sections: [
      {
        heading: 'Biggest derby wins in history',
        intro: [
          'Official competitive matches only. United’s 7–1 win at Maine Road on 14 April 1941 came in a wartime league competition and is not counted in official derby records.'
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'result', label: 'Result' },
              { key: 'winner', label: 'Winner' },
              { key: 'date', label: 'Date' },
              { key: 'venue', label: 'Venue' },
              { key: 'competition', label: 'Competition' },
              { key: 'note', label: 'Note' }
            ],
            rows: [
              { rank: 1, result: 'Man City 6–1 Man United', winner: 'Man City', date: '23 Oct 2011', venue: 'Old Trafford', competition: 'Premier League', note: 'City’s biggest modern win; Balotelli, Agüero and Dzeko scored.' },
              { rank: 2, result: 'Man City 6–1 Man United', winner: 'Man City', date: '23 Jan 1926', venue: 'Old Trafford', competition: 'First Division', note: 'The original 6–1 at Old Trafford.' },
              { rank: 3, result: 'Man City 5–0 Man United', winner: 'Man City', date: '12 Feb 1955', venue: 'Old Trafford', competition: 'First Division', note: 'City’s 5–0 away win at Old Trafford; Fagan and Hayes each scored twice.' },
              { rank: 4, result: 'Man United 5–0 Man City', winner: 'Man United', date: '10 Nov 1994', venue: 'Old Trafford', competition: 'Premier League', note: 'Andrei Kanchelskis scored a hat-trick.' },
              { rank: 5, result: 'Man United 5–1 Man City', winner: 'Man United', date: '23 Sep 1989', venue: 'Maine Road', competition: 'First Division', note: 'United’s biggest away win in the fixture.' },
              { rank: 6, result: 'Man United 4–2 Man City', winner: 'Man United', date: '12 Apr 2015', venue: 'Old Trafford', competition: 'Premier League', note: 'United came from 1–0 down to win by two goals.' },
              { rank: 7, result: 'Man City 4–1 Man United', winner: 'Man City', date: '22 Sep 2013', venue: 'Etihad Stadium', competition: 'Premier League', note: 'Agüero scored twice in Manuel Pellegrini’s first derby.' },
              { rank: 8, result: 'Man City 4–1 Man United', winner: 'Man City', date: '6 Mar 2022', venue: 'Etihad Stadium', competition: 'Premier League', note: 'Braces for Kevin De Bruyne and Riyad Mahrez.' },
              { rank: 9, result: 'Man City 3–0 Man United', winner: 'Man City', date: '25 Mar 2014', venue: 'Old Trafford', competition: 'Premier League', note: 'Edin Dzeko scored after one minute and added a second.' },
              { rank: 10, result: 'Man City 3–0 Man United', winner: 'Man City', date: '29 Oct 2023', venue: 'Old Trafford', competition: 'Premier League', note: 'Erling Haaland scored twice with Phil Foden adding the third.' },
              { rank: 11, result: 'Man City 3–0 Man United', winner: 'Man City', date: '14 Sep 2025', venue: 'Etihad Stadium', competition: 'Premier League', note: 'Foden opened and Haaland scored a brace.' }
            ],
            note: 'Wartime matches, including United’s 7–1 in 1941, are excluded from official derby records.'
          }
        ]
      },
      {
        heading: 'Biggest wins in the archive (1881–2026)',
        intro: [
          `The table below ranks every derby in the site archive by winning margin, then by total goals scored. It is generated from the final scores in the ${stats.total} match records from 1881 to 2026.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'match', label: 'Match' },
              { key: 'date', label: 'Date' },
              { key: 'competition', label: 'Competition' },
              { key: 'venue', label: 'Venue' },
              { key: 'margin', label: 'Winning margin' }
            ],
            rows: stats.biggestWins.map((row, index) => ({ ...row, rank: index + 1 })),
            note: 'Includes the 1881 and 2017 friendlies; competitive-only totals are shown on the head-to-head page.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'What is the biggest Manchester derby win ever?',
        a: 'The biggest official league win is 6–1 to Manchester City at Old Trafford, achieved on 23 January 1926 and again on 23 October 2011. Each club also has one 5–0 win: City in 1955 and United in 1994.'
      },
      {
        q: 'What is Manchester United’s biggest win over Manchester City?',
        a: 'United’s biggest competitive wins over City are 5–0 at Old Trafford in November 1994 and 5–1 at Maine Road in September 1989. A 7–1 United win in 1941 was a wartime league match and is not counted in official records.'
      },
      {
        q: 'What was Manchester City’s biggest win over Manchester United?',
        a: 'City have won 6–1 twice at Old Trafford, in January 1926 and October 2011. They also beat United 5–0 in 1955. City’s 6–1 in 2011 remains their heaviest modern derby victory.'
      }
    ],
    related: RELATED_ALL['biggest-victories']
  };

  const greatestMatchesPage: RecordPage = {
    slug: 'greatest-matches',
    title: 'Greatest Manchester Derby Matches Ever Played',
    pageTitle: 'Greatest Manchester Derby Matches Ever — Classic City vs United Games | Manchester Derby',
    description: 'The greatest Manchester derby matches ever played: the 1974 Law back-heel, 2009’s 4–3, the 6–1 and 6–3, Kompany’s title header and the 2023 and 2024 FA Cup finals.',
    eyebrow: 'Records · Classic games',
    lead: 'The Manchester derby has produced title deciders, cup finals, routs and last-minute winners. These are the matches that have come to define the rivalry — ranked with their dates, scores and the moments that made them.',
    meta: 'Classic matches from 1974 to 2026',
    sections: [
      {
        heading: 'The greatest derby matches ranked',
        intro: [
          'This ranking blends drama, quality and consequence. Every entry is a competitive meeting, with the scoreline and venue verified against the historical record and the site archive.'
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'match', label: 'Match' },
              { key: 'date', label: 'Date' },
              { key: 'competition', label: 'Competition' },
              { key: 'venue', label: 'Venue' },
              { key: 'detail', label: 'Why it matters' }
            ],
            rows: [
              { rank: 1, match: 'Man United 4–3 Man City', date: '20 Sep 2009', competition: 'Premier League', venue: 'Old Trafford', detail: 'City equalised three times before Michael Owen scored a 95th-minute winner. Voted the best Premier League match of the first 20 seasons.' },
              { rank: 2, match: 'Man City 6–3 Man United', date: '2 Oct 2022', competition: 'Premier League', venue: 'Etihad Stadium', detail: 'The highest-scoring derby in history, with Phil Foden and Erling Haaland both scoring hat-tricks.' },
              { rank: 3, match: 'Man City 6–1 Man United', date: '23 Oct 2011', competition: 'Premier League', venue: 'Old Trafford', detail: 'City’s heaviest modern derby win, matching their 1926 scoreline at the same ground.' },
              { rank: 4, match: 'Man City 1–0 Man United', date: '30 Apr 2012', competition: 'Premier League', venue: 'Etihad Stadium', detail: 'Vincent Kompany’s header gave City a win that proved decisive in the 2011–12 title race.' },
              { rank: 5, match: 'Man City 2–3 Man United', date: '9 Dec 2012', competition: 'Premier League', venue: 'Etihad Stadium', detail: 'Robin van Persie’s deflected 92nd-minute free kick ended City’s long home unbeaten run.' },
              { rank: 6, match: 'Man City 2–3 Man United', date: '7 Apr 2018', competition: 'Premier League', venue: 'Etihad Stadium', detail: 'United came from 0–2 down with two Paul Pogba goals and a Chris Smalling winner, delaying City’s title party.' },
              { rank: 7, match: 'Man City 2–1 Man United', date: '3 Jun 2023', competition: 'FA Cup final', venue: 'Wembley Stadium', detail: 'The first Manchester derby to settle a major cup final. İlkay Gündoğan scored after 12 seconds as City completed the treble.' },
              { rank: 8, match: 'Man City 1–2 Man United', date: '25 May 2024', competition: 'FA Cup final', venue: 'Wembley Stadium', detail: 'United’s revenge at Wembley through Alejandro Garnacho and Kobbie Mainoo, the first time the same clubs met in consecutive FA Cup finals since 1885.' },
              { rank: 9, match: 'Man City 3–1 Man United', date: '9 Nov 2002', competition: 'Premier League', venue: 'Maine Road', detail: 'The last derby at Maine Road; Shaun Goater scored twice as City won their first derby in 13 years.' },
              { rank: 10, match: 'Man United 0–1 Man City', date: '27 Apr 1974', competition: 'First Division', venue: 'Old Trafford', detail: 'Denis Law’s back-heel helped send United down to the Second Division — and he walked off without celebrating.' },
              { rank: 11, match: 'Man United 5–0 Man City', date: '10 Nov 1994', competition: 'Premier League', venue: 'Old Trafford', detail: 'Andrei Kanchelskis scored a hat-trick in United’s biggest derby win of the Premier League era.' },
              { rank: 12, match: 'Man City 5–1 Man United', date: '23 Sep 1989', competition: 'First Division', venue: 'Maine Road', detail: 'A newly promoted City thrashed United 5–1 — a result that stood as their last derby win for 13 years.' }
            ]
          }
        ]
      },
      {
        heading: 'Highest-scoring archive derbies (1881–2026)',
        intro: [
          `For a data-led view, the table below lists the highest-scoring derbies in the site archive from 1881 to 2026. It is sorted by total goals, then winning margin.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'match', label: 'Match' },
              { key: 'date', label: 'Date' },
              { key: 'competition', label: 'Competition' },
              { key: 'venue', label: 'Venue' },
              { key: 'goals', label: 'Total goals' }
            ],
            rows: stats.highestScoring.map((row, index) => ({ ...row, rank: index + 1 })),
            note: 'Generated from final scores in the archive. The 2022 6–3 remains the only nine-goal derby in the dataset.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'What is the most famous Manchester derby match ever?',
        a: 'The 4–3 at Old Trafford in September 2009 is often named the greatest Premier League derby and was voted the best match of the league’s first 20 seasons. Denis Law’s 1974 back-heel, City’s 6–1 in 2011, the 6–3 in 2022 and the 2023 FA Cup final are the other most-cited classics.'
      },
      {
        q: 'What was the highest-scoring Manchester derby?',
        a: 'Manchester City beat Manchester United 6–3 at the Etihad Stadium on 2 October 2022. The nine-goal match is the highest-scoring competitive derby in history, with Phil Foden and Erling Haaland both scoring hat-tricks.'
      },
      {
        q: 'Which Manchester derby decided a cup final?',
        a: 'The 2023 FA Cup final was the first major cup final between the clubs, with City beating United 2–1 at Wembley. United won the return final 2–1 in 2024.'
      }
    ],
    related: RELATED_ALL['greatest-matches']
  };

  const headToHeadPage: RecordPage = {
    slug: 'head-to-head',
    title: 'Manchester Derby All-Time Head-to-Head Record',
    pageTitle: 'Manchester Derby Head-to-Head Record — All-Time Results & Stats | Manchester Derby',
    description: 'The all-time Manchester derby head-to-head: 199 competitive meetings, United 81 wins, City 63, 55 draws, plus the full archive by competition and venue from 1881.',
    eyebrow: 'Records · Head-to-head',
    lead: 'Manchester United lead the all-time competitive head-to-head 81–63, with 55 draws from 199 meetings up to 13 September 2026. Since 2010–11 the modern derby has been much closer — the archive below breaks down every result by competition and venue.',
    meta: 'All-time record to 13 September 2026 · Archive covers 1881 to 2026',
    sections: [
      {
        heading: 'The all-time competitive record',
        intro: [
          'The all-time count begins with St Mark’s against Newton Heath in 1881 and includes every competitive meeting through Manchester City’s 1–0 win at Old Trafford on 13 September 2026. Wartime and friendly matches are excluded.',
          'United’s historical lead was built on long spells of dominance, especially through the 1990s. City’s modern run has narrowed the gap in the archive era, where they have won more derbies than United.'
        ],
        facts: [
          { value: String(ALL_TIME_HEAD_TO_HEAD.played), label: 'Competitive meetings' },
          { value: String(ALL_TIME_HEAD_TO_HEAD.unitedWins), label: 'Manchester United wins', tone: 'united' },
          { value: String(ALL_TIME_HEAD_TO_HEAD.cityWins), label: 'Manchester City wins', tone: 'city' },
          { value: String(ALL_TIME_HEAD_TO_HEAD.draws), label: 'Draws' },
          { value: '1881', label: 'First meeting' },
          { value: '78,000', label: 'Record crowd, 20 Sep 1947' }
        ],
        tables: [
          {
            columns: [
              { key: 'record', label: 'Record' },
              { key: 'value', label: 'Total' }
            ],
            rows: [
              { record: 'Competitive meetings', value: 199 },
              { record: 'Manchester United wins', value: 81 },
              { record: 'Manchester City wins', value: 63 },
              { record: 'Draws', value: 55 },
              { record: 'First meeting', value: '12 Nov 1881 (Newton Heath 3–0 St Mark’s)' },
              { record: 'Record attendance', value: '78,000 (20 Sep 1947, Maine Road)' }
            ],
            note: 'All-time competitive record as of 13 September 2026.'
          }
        ]
      },
      {
        heading: 'Archive record by competition: 1881–2026',
        intro: [
          `The site archive contains ${stats.total} derbies from November 1881 to September 2026, including the 1881 friendly and the 2017 International Champions Cup friendly. Excluding friendlies, the competitive archive is ${stats.competitiveTotal} matches: City ${stats.competitiveCityWins} wins, United ${stats.competitiveUnitedWins}, ${stats.competitiveDraws} draws, with goals ${stats.competitiveCityGoals}–${stats.competitiveUnitedGoals} to City.`
        ],
        tables: [
          {
            columns: [
              { key: 'competition', label: 'Competition' },
              { key: 'played', label: 'P' },
              { key: 'cityWins', label: 'City W' },
              { key: 'draws', label: 'D' },
              { key: 'unitedWins', label: 'United W' },
              { key: 'cityGoals', label: 'City goals' },
              { key: 'unitedGoals', label: 'United goals' }
            ],
            rows: stats.competitionRows,
            note: 'Competition labels follow the match feed. Club Friendlies is the 1881 first meeting; Champions Cup is the 2017 pre-season friendly in Houston.'
          }
        ]
      },
      {
        heading: 'Archive record by venue',
        intro: [
          'Old Trafford and the Etihad Stadium account for most home derbies, with Wembley hosting cup and Community Shield meetings and older grounds grouped as neutral venues in the data.'
        ],
        tables: [
          {
            columns: [
              { key: 'venue', label: 'Venue' },
              { key: 'played', label: 'P' },
              { key: 'cityWins', label: 'City W' },
              { key: 'draws', label: 'D' },
              { key: 'unitedWins', label: 'United W' },
              { key: 'cityGoals', label: 'City goals' },
              { key: 'unitedGoals', label: 'United goals' }
            ],
            rows: stats.venueRows,
            note: 'Matches with a blank venue in the source are assigned to the home club’s stadium; historical grounds such as Maine Road, Hyde Road and North Road are grouped as neutral venues.'
          }
        ]
      },
      {
        heading: 'Recent archive meetings',
        intro: [
          'The last ten derbies in the archive, newest first. Open any match for line-ups, scorers, events and match stats.'
        ],
        tables: [
          {
            columns: [
              { key: 'date', label: 'Date' },
              { key: 'match', label: 'Match' },
              { key: 'competition', label: 'Competition' },
              { key: 'venue', label: 'Venue' },
              { key: 'result', label: 'Result' }
            ],
            rows: stats.allMatchRows.slice(0, 10)
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'What is the all-time Manchester derby head-to-head record?',
        a: 'As of 13 September 2026, Manchester City and Manchester United had played 199 competitive matches. Manchester United had won 81, Manchester City 63, and 55 had been drawn.'
      },
      {
        q: 'Who has the better record in the modern Manchester derby?',
        a: `In this site’s modern archive from 2010–11 to 2026–27, Manchester City have won ${modernStats.cityWins} derbies to United’s ${modernStats.unitedWins}, with ${modernStats.draws} draws. City lead the archive goals ${modernStats.cityGoals}–${modernStats.unitedGoals}. The all-time record still favours United 81–63.`
      },
      {
        q: 'How many goals have City and United scored in the archive derby?',
        a: `The ${stats.total} archive derbies have produced ${stats.cityGoals + stats.unitedGoals} goals: Manchester City ${stats.cityGoals}, Manchester United ${stats.unitedGoals}, an average of ${stats.averageGoals} per game. Excluding friendlies, the competitive record is ${stats.competitiveTotal} matches with ${stats.competitiveCityGoals} City goals and ${stats.competitiveUnitedGoals} United goals.`
      }
    ],
    related: RELATED_ALL['head-to-head']
  };

  const mostAppearancesPage: RecordPage = {
    slug: 'most-appearances',
    title: 'Players with the Most Manchester Derby Appearances',
    pageTitle: 'Most Manchester Derby Appearances — Archive Appearance Leaders | Manchester Derby',
    description: 'Ryan Giggs leads the all-time Manchester derby appearance table with 37, followed by Billy Meredith, David De Gea and Bobby Charlton. Full starts, subs and minutes from 1881.',
    eyebrow: 'Records · Appearances',
    lead: 'Ryan Giggs has appeared in more Manchester derbies than any other player in the site archive, with Billy Meredith next and David De Gea leading the modern era. This page ranks every player by appearances, starts, substitute appearances and minutes from all matches with surviving line-up data.',
    meta: 'All-time appearance data to 13 September 2026 · Line-up and event data',
    sections: [
      {
        heading: 'All-time Manchester derby appearance leaders (1881–2026)',
        intro: [
          `Appearances are counted from starting line-ups and substitution events in the ${stats.total} archive derbies where line-up data survives. That covers all 199 competitive meetings and the 2017 friendly; the 1881 friendly has no surviving line-up. Final scores are unaffected where a line-up is missing.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'apps', label: 'Apps' },
              { key: 'starts', label: 'Starts' },
              { key: 'subs', label: 'Sub apps' },
              { key: 'minutes', label: 'Minutes' }
            ],
            rows: stats.topApps.slice(0, 25).map((app, index) => ({
              rank: index + 1,
              player: app.player,
              club: clubNameFromSet(app.clubs),
              apps: app.apps,
              starts: app.starts,
              subs: app.subs,
              minutes: app.minutes
            })),
            note: 'Minutes are derived from starting line-ups, substitutions and red cards in the match feed.'
          }
        ]
      },
      {
        heading: 'Appearance leaders by club',
        intro: [
          'The all-time data split by club shows each side’s most durable derby players across the decades.'
        ],
        tables: [
          {
            title: 'Manchester City',
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'apps', label: 'Apps' },
              { key: 'starts', label: 'Starts' },
              { key: 'minutes', label: 'Minutes' }
            ],
            rows: stats.topApps
              .filter((app) => app.clubs.has(TEAMS.city.short))
              .slice(0, 10)
              .map((app, index) => ({
                rank: index + 1,
                player: app.player,
                apps: app.apps,
                starts: app.starts,
                minutes: app.minutes
              }))
          },
          {
            title: 'Manchester United',
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'apps', label: 'Apps' },
              { key: 'starts', label: 'Starts' },
              { key: 'minutes', label: 'Minutes' }
            ],
            rows: stats.topApps
              .filter((app) => app.clubs.has(TEAMS.united.short))
              .slice(0, 10)
              .map((app, index) => ({
                rank: index + 1,
                player: app.player,
                apps: app.apps,
                starts: app.starts,
                minutes: app.minutes
              }))
          }
        ]
      },
      {
        heading: 'Premier League derby minutes leaders',
        intro: [
          `Filtering the archive to Premier League matches only, this table ranks players by minutes played in the competition. Minutes are calculated from starting line-ups, substitutions and red cards.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'apps', label: 'Apps' },
              { key: 'minutes', label: 'Premier League minutes' }
            ],
            rows: stats.plMinutes.map((row, index) => ({
              rank: index + 1,
              player: row.player,
              club: row.club,
              apps: row.apps,
              minutes: row.minutes
            })),
            note: 'Premier League matches only; cup, Community Shield and pre-season friendlies are excluded.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'Who has played the most Manchester derbies?',
        a: `In the all-time archive, ${stats.topApps[0]?.player ?? 'Ryan Giggs'} has appeared in the most Manchester derbies with ${stats.topApps[0]?.apps ?? 37} appearances. ${stats.topApps[1]?.player ?? 'Billy Meredith'} is next on ${stats.topApps[1]?.apps ?? 29}, while ${stats.topApps.find((app) => app.clubs.has(TEAMS.city.short))?.player ?? 'Joe Corrigan'} leads Manchester City with ${stats.topApps.find((app) => app.clubs.has(TEAMS.city.short))?.apps ?? 26}. In the modern archive, ${modernStats.topApps[0]?.player ?? 'David De Gea'} leads with ${modernStats.topApps[0]?.apps ?? 29}.`
      },
      {
        q: 'Who has played the most Premier League derby minutes?',
        a: `In the archive’s Premier League derbies, ${stats.plMinutes[0]?.player ?? 'David De Gea'} leads on minutes played with ${stats.plMinutes[0]?.minutes ?? 0} across ${stats.plMinutes[0]?.apps ?? 0} appearances. ${stats.plMinutes[1]?.player ?? 'Fernandinho'} is next on ${stats.plMinutes[1]?.minutes ?? 0} minutes.`
      },
      {
        q: 'Is the all-time appearance record included on this page?',
        a: 'Yes. The table now includes starting line-ups and substitutions from every competitive derby with surviving team-sheet data, including the 1880 Rewind historical archive. The 1881 friendly has no surviving line-up, so it is excluded from appearance totals.'
      }
    ],
    related: RELATED_ALL['most-appearances']
  };

  const mostAssistsPage: RecordPage = {
    slug: 'most-assists',
    title: 'Manchester Derby All-Time Assists Leaders',
    pageTitle: 'Manchester Derby Assists Leaders — Most Assists in Derby History | Manchester Derby',
    description: 'Bernardo Silva leads the Manchester derby archive with 7 assists, ahead of Kevin De Bruyne and Bruno Fernandes on 4 each. See every assist leader and single-game creator.',
    eyebrow: 'Records · Assists',
    lead: 'Bernardo Silva’s seven assists make him the archive’s leading creator in Manchester derbies, with Kevin De Bruyne and Bruno Fernandes next on four each. The tables below are built only from goals where the match feed records an assist provider.',
    meta: 'Archive scope: 2010–11 to 2026–27 · Assist data from match events',
    sections: [
      {
        heading: 'Archive assists leaders',
        intro: [
          `Assists are counted from Goal events carrying an “assist by” provider in the ${modernStats.total} archive derbies. Because the feed does not record an assist for every goal, these totals reflect recorded assists rather than a complete historical assists register.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'assists', label: 'Assists' },
              { key: 'goals', label: 'Goals' },
              { key: 'total', label: 'Goals + assists' }
            ],
            rows: modernStats.topAssists.slice(0, 15).map((assist, index) => {
              const goals = modernStats.topScorers.find((scorer) => scorer.player === assist.player)?.goals ?? 0;
              return {
                rank: index + 1,
                player: assist.player,
                club: clubNameFromSet(assist.clubs),
                assists: assist.assists,
                goals,
                total: goals + assist.assists
              };
            }),
            note: 'Recorded assists only. Own goals and unassisted goals are not credited to a provider.'
          }
        ]
      },
      {
        heading: 'Most assists in a single archive derby',
        intro: [
          'Only a handful of players have recorded two or more assists in a single Manchester derby in the modern data. Joleon Lescott’s three assists in the 6–1 win of October 2011 is the record in the feed.'
        ],
        tables: [
          {
            columns: [
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'assists', label: 'Assists' },
              { key: 'match', label: 'Match' },
              { key: 'date', label: 'Date' },
              { key: 'competition', label: 'Competition' }
            ],
            rows: modernStats.singleMatchAssists
              .sort((a, b) => b.assists - a.assists || b.date.localeCompare(a.date))
              .map((item) => ({
                href: item.href,
                player: item.player,
                club: item.club,
                assists: item.assists,
                match: item.match,
                date: item.date,
                competition: item.competition
              })),
            note: 'Includes every recorded player with two or more assists in a single archive derby.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'Who has the most assists in Manchester derby history?',
        a: `In the site’s 2010–2026 archive, Bernardo Silva has the most recorded assists with ${modernStats.topAssists[0]?.assists ?? 7}. Kevin De Bruyne and Bruno Fernandes are next on 4 each.`
      },
      {
        q: 'Who recorded the most assists in a single Manchester derby?',
        a: 'Joleon Lescott recorded three assists in Manchester City’s 6–1 win over Manchester United at Old Trafford on 23 October 2011 — the highest single-match total in the modern match feed.'
      },
      {
        q: 'Why does the assists table start in 2010?',
        a: 'The site’s event-level match archive begins in the 2010–11 season. Older derbies have reliable scores and line-ups in the record books, but not a complete, consistent assist-provider feed, so the data table is limited to the modern archive.'
      }
    ],
    related: RELATED_ALL['most-assists']
  };

  const fastestGoalsPage: RecordPage = {
    slug: 'fastest-goals',
    title: 'Fastest Goals in Manchester Derby History',
    pageTitle: 'Fastest Manchester Derby Goals — Quickest Strikes on Record | Manchester Derby',
    description: 'İlkay Gündoğan’s 12-second FA Cup final goal is the fastest in Manchester derby history. See the quickest recorded archive goals from Dzeko, Bruno Fernandes, De Bruyne and more.',
    eyebrow: 'Records · Fastest goals',
    lead: 'İlkay Gündoğan’s opener after 12 seconds of the 2023 FA Cup final is the fastest goal in Manchester derby history. In the site’s event archive, Edin Dzeko’s strike after one minute in March 2014 leads the integer-minute records.',
    meta: 'Historical record to 2026 · Archive fastest goals from match event minutes',
    sections: [
      {
        heading: 'The fastest goal in Manchester derby history',
        intro: [
          'İlkay Gündoğan scored after 12 seconds of the 2023 FA Cup final at Wembley on 3 June 2023. It is the fastest goal ever scored in an FA Cup final and the quickest recorded in a Manchester derby.',
          'The match event feed on this site records goal minutes as whole numbers, so a 12-second goal would appear as the first minute. The archive table below therefore lists the quickest goals by the minute shown in the data.'
        ],
        facts: [
          { value: '12 sec', label: 'Gündoğan, 2023 FA Cup final', tone: 'city' },
          { value: "1'", label: 'Dzeko, archive quickest', tone: 'city' },
          { value: "2'", label: 'Bruno Fernandes, next in archive', tone: 'united' },
          { value: "5'", label: 'De Bruyne, 2022', tone: 'city' }
        ]
      },
      {
        heading: 'Fastest goals in the archive (1881–2026)',
        intro: [
          `Every goal with a recorded minute in the ${stats.total} archive derbies, ordered from quickest to slowest. Historical goals with unknown minutes are excluded from this table. Own goals are marked “OG” and credited to the team that benefited.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'minute', label: 'Minute' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'match', label: 'Match' },
              { key: 'date', label: 'Date' },
              { key: 'competition', label: 'Competition' }
            ],
            rows: stats.fastestGoals.slice(0, 15).map((goal, index) => ({
              href: goal.href,
              rank: index + 1,
              minute: `${goal.minute}'`,
              player: goal.ownGoal ? `${goal.player} (OG)` : goal.player,
              club: goal.club,
              match: goal.match,
              date: goal.date,
              competition: goal.competition
            })),
            note: 'Minutes are taken directly from the match event feed. Matches without event-level data are not included.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'What is the fastest goal in Manchester derby history?',
        a: 'İlkay Gündoğan scored after 12 seconds for Manchester City in the 2023 FA Cup final against Manchester United at Wembley. It is the fastest goal in the history of the FA Cup final and the fastest recorded Manchester derby goal.'
      },
      {
        q: 'What is the fastest Premier League Manchester derby goal?',
        a: 'In the modern archive, Edin Dzeko scored after one minute for Manchester City at Old Trafford on 25 March 2014. Bruno Fernandes scored after two minutes for United at the Etihad on 7 March 2021.'
      },
      {
        q: 'Who has scored the fastest goal for Manchester United in the archive?',
        a: 'Bruno Fernandes’s goal after two minutes at the Etihad Stadium on 7 March 2021 is the quickest United goal in the archive event data. Marcus Rashford’s eighth-minute goal in March 2024 is the next quickest United goal in the feed.'
      }
    ],
    related: RELATED_ALL['fastest-goals']
  };

  return [
    topScorersPage,
    bestGoalsPage,
    biggestVictoriesPage,
    greatestMatchesPage,
    headToHeadPage,
    mostAppearancesPage,
    mostAssistsPage,
    fastestGoalsPage
  ];
}
