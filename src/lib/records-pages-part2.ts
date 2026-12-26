import { TEAMS } from './constants';
import type { ArchiveStats, RecordPage } from './records-types';
import { RELATED_ALL } from './records-related';

export function buildRecordPagesPartTwo(stats: ArchiveStats, modernStats: ArchiveStats): RecordPage[] {
  const bothClubsPage: RecordPage = {
    slug: 'players-who-played-for-both',
    title: 'Players Who Played for Both Manchester United and Manchester City',
    pageTitle: 'Players Who Played for Both Man United and Man City — Full List | Manchester Derby',
    description: 'Billy Meredith, Sandy Turnbull, Denis Law, Peter Schmeichel, Carlos Tevez, Jadon Sancho and more — the players and managers who represented both Manchester United and Manchester City.',
    eyebrow: 'Records · Crossing the divide',
    lead: 'Direct moves between Manchester United and Manchester City are rare, which makes the players who wore both shirts all the more memorable. From the 1906 quartet of Meredith, Turnbull, Burgess and Bannister to Denis Law, Carlos Tevez and Jadon Sancho, here is the crossover record.',
    meta: 'Players and managers who represented both clubs',
    sections: [
      {
        heading: 'Players who played for both clubs',
        intro: [
          'The list includes players who made competitive appearances for both Manchester City and Manchester United, whether through direct transfer, a short spell or an academy route.',
          'No player in the site’s 2010–2026 derby archive appeared for both clubs inside the archive window, which reflects how rare direct crossings have become in the modern game.'
        ],
        tables: [
          {
            columns: [
              { key: 'player', label: 'Player' },
              { key: 'city', label: 'Manchester City' },
              { key: 'united', label: 'Manchester United' },
              { key: 'note', label: 'Note' }
            ],
            rows: [
              { player: 'Billy Meredith', city: '1894–1906, 1921–1924', united: '1906–1921', note: 'Welsh winger who moved in the 1906 quartet and became a United great.' },
              { player: 'Sandy Turnbull', city: '1902–1906', united: '1906–1915', note: 'Moved with Meredith; scored in the 1909 FA Cup final.' },
              { player: 'Herbert Burgess', city: '1903–1906', united: '1906–1910', note: 'Full-back who crossed in 1906.' },
              { player: 'Jimmy Bannister', city: '1901–1906', united: '1906–1909', note: 'Forward in the same 1906 transfer group.' },
              { player: 'Denis Law', city: '1960–1961, 1973–1974', united: '1962–1973', note: 'United legend whose 1974 back-heel helped send them down.' },
              { player: 'Brian Kidd', city: '1976–1979', united: '1967–1974', note: 'Scored for both clubs and later coached at both.' },
              { player: 'Peter Schmeichel', city: '2002–2003', united: '1991–1999', note: 'Treble-winning goalkeeper who finished his career at City.' },
              { player: 'Andy Cole', city: '2005–2006', united: '1995–2001', note: 'Prolific United striker who joined City late in his career.' },
              { player: 'Andrei Kanchelskis', city: '2001 (loan)', united: '1991–1995', note: 'Hat-trick hero of the 5–0 derby in 1994; later had a loan spell at City from Rangers.' },
              { player: 'Mark Hughes', city: '2000–2002', united: '1989–1995', note: 'Played for both and later managed City.' },
              { player: 'Shaun Goater', city: '1998–2003', united: '1989–1990', note: 'Released by United as a youngster; became a Maine Road hero.' },
              { player: 'Owen Hargreaves', city: '2011–2012', united: '2007–2011', note: 'Midfielder who moved directly from United to City.' },
              { player: 'Carlos Tevez', city: '2009–2013', united: '2007–2009', note: 'The “Welcome to Manchester” signing.' },
              { player: 'Jadon Sancho', city: 'Academy 2015–2017', united: '2021–', note: 'Left City’s academy for Dortmund before joining United.' }
            ],
            note: 'Spells are listed for senior competitive football unless marked as an academy spell. Some short or loan spells are shown by year.'
          }
        ]
      },
      {
        heading: 'Managers and coaches who crossed the divide',
        intro: [
          'The dugout has its own crossover history, led by Ernest Mangnall — the only man to manage both clubs — and Matt Busby, who played for City before building the modern United.'
        ],
        tables: [
          {
            columns: [
              { key: 'name', label: 'Name' },
              { key: 'city', label: 'Manchester City role' },
              { key: 'united', label: 'Manchester United role' },
              { key: 'note', label: 'Note' }
            ],
            rows: [
              { name: 'Ernest Mangnall', city: 'Manager, 1912–1924', united: 'Manager, 1903–1912', note: 'The only man to manage both clubs; won United’s first league title and FA Cup.' },
              { name: 'Matt Busby', city: 'Player, 1928–1936', united: 'Manager, 1945–1969', note: 'Over 200 appearances for City before creating the Busby Babes.' },
              { name: 'Brian Kidd', city: 'Coach / assistant', united: 'Player and coach', note: 'Won trophies with United and later worked on City’s coaching staff.' },
              { name: 'Steve Coppell', city: 'Manager, 1996', united: 'Player, 1975–1983', note: 'Played over 300 games for United before a 32-day spell as City manager.' },
              { name: 'Mark Hughes', city: 'Player and manager', united: 'Player', note: 'Played for both clubs and managed City from 2008 to 2009.' }
            ]
          }
        ]
      },
      {
        heading: 'Direct transfer timeline',
        intro: [
          'Direct moves between the two clubs tend to be remembered for decades. These are the landmark crossings in the modern era.'
        ],
        tables: [
          {
            columns: [
              { key: 'year', label: 'Year' },
              { key: 'player', label: 'Player' },
              { key: 'direction', label: 'Direction' },
              { key: 'note', label: 'Note' }
            ],
            rows: [
              { year: 1906, player: 'Meredith, Turnbull, Burgess, Bannister', direction: 'City → United', note: 'The four-player move after City’s financial scandal.' },
              { year: 1962, player: 'Denis Law', direction: 'City → United', note: 'Became United’s leading scorer of the era.' },
              { year: 1974, player: 'Denis Law', direction: 'United → City', note: 'Returned to City and scored the famous back-heel.' },
              { year: 2002, player: 'Peter Schmeichel', direction: 'United → City', note: 'Joined City after his United career ended.' },
              { year: 2009, player: 'Carlos Tevez', direction: 'United → City', note: 'Moved across the city after two years at Old Trafford.' },
              { year: 2011, player: 'Owen Hargreaves', direction: 'United → City', note: 'Signed for City after leaving United.' },
              { year: 2021, player: 'Jadon Sancho', direction: 'City academy → United', note: 'Returned to Manchester via Borussia Dortmund.' }
            ]
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'Did Denis Law play for both Manchester clubs?',
        a: 'Yes. Denis Law played for Manchester City before joining Manchester United in 1962, where he became a club legend. He returned to City and scored the back-heel against United in April 1974 that helped send his former club down.'
      },
      {
        q: 'Has anyone managed both Manchester City and Manchester United?',
        a: 'Ernest Mangnall is the only man to have managed both clubs, moving from United to City in 1912. Matt Busby played for City and managed United, while Steve Coppell played for United and had a brief spell managing City.'
      },
      {
        q: 'Who was the last player to move directly between Manchester United and Manchester City?',
        a: 'Owen Hargreaves moved from Manchester United to Manchester City in 2011. Jadon Sancho later joined United from Borussia Dortmund in 2021 after previously being in City’s academy.'
      }
    ],
    related: RELATED_ALL['players-who-played-for-both']
  };

  const resultsBySeasonPage: RecordPage = {
    slug: 'results-by-season',
    title: 'Manchester Derby Results by Season',
    pageTitle: 'Manchester Derby Results by Season — Every Season From 1881–82 | Manchester Derby',
    description: 'Every Manchester derby result by season from 1881–82 to 2026–27: wins, draws, goals and the full match-by-match record with dates, venues and competitions.',
    eyebrow: 'Records · Season by season',
    lead: 'From the first meeting in November 1881 to City’s win at Old Trafford in September 2026, this page breaks down every Manchester derby season by season and lists all archive matches.',
    meta: 'Archive scope: 1881–82 to 2026–27 · Every recorded derby, including two friendlies',
    sections: [
      {
        heading: 'Season-by-season derby record',
        intro: [
          `The summary table is calculated from the final scores of all ${stats.total} archive derbies from 1881 to 2026. The ${stats.highestScoringSeason.season} season produced the most goals of any campaign in the archive — ${stats.highestScoringSeason.goals} in ${stats.highestScoringSeason.matches} matches.`
        ],
        tables: [
          {
            columns: [
              { key: 'season', label: 'Season' },
              { key: 'played', label: 'Matches' },
              { key: 'cityWins', label: 'City W' },
              { key: 'draws', label: 'D' },
              { key: 'unitedWins', label: 'United W' },
              { key: 'cityGoals', label: 'City goals' },
              { key: 'unitedGoals', label: 'United goals' },
              { key: 'aggregate', label: 'City record' }
            ],
            rows: stats.seasonRows,
            note: 'W/D/L is shown from Manchester City’s perspective. The 1881–82 total includes the first friendly; 2017–18 includes the International Champions Cup friendly in Houston.'
          }
        ]
      },
      {
        heading: 'All archive derby results',
        intro: [
          'Every derby in the archive, newest first. Select a match to open its line-ups, scorers, events and match stats.'
        ],
        tables: [
          {
            columns: [
              { key: 'season', label: 'Season' },
              { key: 'date', label: 'Date' },
              { key: 'match', label: 'Match' },
              { key: 'competition', label: 'Competition' },
              { key: 'venue', label: 'Venue' },
              { key: 'result', label: 'Result' }
            ],
            rows: stats.allMatchRows,
            note: 'Venues are taken from the match feed, with blank source venues filled from the home club’s stadium and known neutral finals recorded at Wembley.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'How many Manchester derbies are there in each season?',
        a: 'Most seasons have two league derbies, with extra meetings in the FA Cup, League Cup and Community Shield. In the modern archive, 2011–12 and 2019–20 each featured four derbies. The all-time table also includes early cup replays and the 1881 and 2017 friendlies.'
      },
      {
        q: 'Which season had the most goals in Manchester derbies?',
        a: `In the archive, ${stats.highestScoringSeason.season} produced the most derby goals: ${stats.highestScoringSeason.goals} across ${stats.highestScoringSeason.matches} matches.`
      },
      {
        q: 'How have Manchester City and United done in the archive by season?',
        a: `Across the ${stats.total} archive derbies, City have ${stats.cityWins} wins, United ${stats.unitedWins} and there have been ${stats.draws} draws. The table lists every season’s W/D/L record and goals from 1881–82 onward.`
      }
    ],
    related: RELATED_ALL['results-by-season']
  };

  const managersPage: RecordPage = {
    slug: 'managers',
    title: 'Most Successful Managers in Manchester Derby History',
    pageTitle: 'Most Successful Manchester Derby Managers — Wins, Records & Duels | Manchester Derby',
    description: 'Sir Alex Ferguson, Matt Busby, Pep Guardiola and every manager’s all-time Manchester derby record from 1881 to 2026, plus manager-vs-manager duels.',
    eyebrow: 'Records · Managers',
    lead: 'Sir Alex Ferguson has the most derby wins in the all-time archive, followed by Matt Busby and Pep Guardiola. Here is every manager’s record from 1881 to 2026 and the head-to-head duels between them.',
    meta: 'All-time manager records to 13 September 2026 · Match data from 1881',
    sections: [
      {
        heading: 'Manager records in the all-time archive (1881–2026)',
        intro: [
          'Manager records are calculated from every archive match with a known manager, assigned to the manager of each club from 1881 to 2026. Guardiola’s name variants are merged and caretaker tags are removed.',
          'The table is ordered by wins, then win percentage. Points per game uses three points for a win and one for a draw.'
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'manager', label: 'Manager' },
              { key: 'club', label: 'Club' },
              { key: 'matches', label: 'Matches' },
              { key: 'wins', label: 'Wins' },
              { key: 'draws', label: 'Draws' },
              { key: 'losses', label: 'Losses' },
              { key: 'winPct', label: 'Win %' },
              { key: 'goalsFor', label: 'GF' },
              { key: 'goalsAgainst', label: 'GA' },
              { key: 'ppg', label: 'PPG' }
            ],
            rows: stats.managers.map((manager, index) => ({
              rank: index + 1,
              manager: manager.manager,
              club: manager.club,
              matches: manager.matches,
              wins: manager.wins,
              draws: manager.draws,
              losses: manager.losses,
              winPct: `${Math.round((manager.wins / Math.max(1, manager.matches)) * 100)}%`,
              goalsFor: manager.goalsFor,
              goalsAgainst: manager.goalsAgainst,
              ppg: ((manager.wins * 3 + manager.draws) / Math.max(1, manager.matches)).toFixed(2)
            })),
            note: 'Enzo Maresca’s single match is City’s 1–0 win at Old Trafford on 13 September 2026; Michael Carrick’s two matches are United’s January 2026 win and September 2026 defeat. Historical managers are included from the 1880 Rewind archive.'
          }
        ]
      },
      {
        heading: 'Manager head-to-head duels in the archive',
        intro: [
          'The fixture has produced several long-running dugout rivalries across the decades. The table includes every pairing where both managers are known.'
        ],
        tables: [
          {
            columns: [
              { key: 'cityManager', label: 'Manchester City manager' },
              { key: 'unitedManager', label: 'Manchester United manager' },
              { key: 'matches', label: 'Matches' },
              { key: 'cityWins', label: 'City wins' },
              { key: 'draws', label: 'Draws' },
              { key: 'unitedWins', label: 'United wins' }
            ],
            rows: stats.managerDuels.slice(0, 12).map((duel) => ({ ...duel })),
            note: 'Only matches where both managers are known are included in the duel table.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'Which manager has the best Manchester derby record?',
        a: `In the all-time archive, ${stats.managers[0]?.manager ?? 'Sir Alex Ferguson'} has the most derby wins as a manager, with ${stats.managers[0]?.wins ?? 26} victories in ${stats.managers[0]?.matches ?? 47} matches. ${stats.managers[1]?.manager ?? 'Matt Busby'} is next with ${stats.managers[1]?.wins ?? 16} wins, followed by ${stats.managers[2]?.manager ?? 'Pep Guardiola'} on ${stats.managers[2]?.wins ?? 13}.`
      },
      {
        q: 'Who has managed both Manchester City and Manchester United?',
        a: 'Ernest Mangnall is the only man to manage both clubs, moving from United to City in 1912. Matt Busby played for City and managed United, while Steve Coppell played for United and had a brief spell as City manager.'
      },
      {
        q: 'How did Sir Alex Ferguson do in the archive?',
        a: `Sir Alex Ferguson appears in ${stats.managers.find((manager) => manager.manager === 'Sir Alex Ferguson')?.matches ?? 47} all-time archive derbies as Manchester United manager, with ${stats.managers.find((manager) => manager.manager === 'Sir Alex Ferguson')?.wins ?? 26} wins, ${stats.managers.find((manager) => manager.manager === 'Sir Alex Ferguson')?.draws ?? 10} draws and ${stats.managers.find((manager) => manager.manager === 'Sir Alex Ferguson')?.losses ?? 11} defeats.`
      }
    ],
    related: RELATED_ALL['managers']
  };

  const comebacksPage: RecordPage = {
    slug: 'biggest-comebacks',
    title: 'Most Dramatic Comebacks in Manchester Derby History',
    pageTitle: 'Biggest Manchester Derby Comebacks — Dramatic Turnarounds | Manchester Derby',
    description: 'Manchester derby comebacks from 2–0 down, late turnarounds and every archived match with recorded goal minutes where a team came from behind to avoid defeat.',
    eyebrow: 'Records · Comebacks',
    lead: 'The Manchester derby has a habit of turning a story on its head. United have twice recovered from two goals down to win 3–2 in the modern era, while late goals at both ends have rewritten results in the space of minutes. Below are the biggest comebacks in history and every archived comeback with a complete goal timeline.',
    meta: 'Historical comebacks to 2026 · Archived comebacks calculated from goal events with recorded minutes',
    sections: [
      {
        heading: 'Biggest comebacks in derby history',
        intro: [
          'A comeback here means a team came from behind to win or draw. The largest deficit overcome in a Manchester derby is two goals, recovered by United in 1990, 1993, 2011 and 2018.'
        ],
        tables: [
          {
            columns: [
              { key: 'date', label: 'Date' },
              { key: 'match', label: 'Match' },
              { key: 'team', label: 'Team behind' },
              { key: 'deficit', label: 'Deficit' },
              { key: 'result', label: 'Result' },
              { key: 'competition', label: 'Competition' },
              { key: 'note', label: 'Key moment' }
            ],
            rows: [
              { date: '7 Nov 1993', match: 'Man City 2–3 Man United', team: 'Man United', deficit: '2 goals', result: 'Won', competition: 'Premier League', note: 'City led 2–0 through a Niall Quinn double; Eric Cantona scored twice before Roy Keane hit the 87th-minute winner.' },
              { date: '27 Oct 1990', match: 'Man City 3–3 Man United', team: 'Man United', deficit: '2 goals', result: 'Drew', competition: 'First Division', note: 'United trailed 2–0 and then 3–1 at Maine Road; Brian McClair completed his brace with an 83rd-minute equaliser.' },
              { date: '7 Aug 2011', match: 'Man City 2–3 Man United', team: 'Man United', deficit: '2 goals', result: 'Won', competition: 'Community Shield', note: 'United recovered from 2–0 down at Wembley with Nani scoring twice, including the 90th-minute winner.' },
              { date: '7 Apr 2018', match: 'Man City 2–3 Man United', team: 'Man United', deficit: '2 goals', result: 'Won', competition: 'Premier League', note: 'Paul Pogba scored twice in two minutes after half-time; Chris Smalling won it on 69 minutes.' },
              { date: '12 Apr 2015', match: 'Man United 4–2 Man City', team: 'Man United', deficit: '1 goal', result: 'Won', competition: 'Premier League', note: 'City led through Agüero; United replied through Young, Fellaini, Mata and Smalling.' },
              { date: '14 Jan 2023', match: 'Man United 2–1 Man City', team: 'Man United', deficit: '1 goal', result: 'Won', competition: 'Premier League', note: 'Bruno Fernandes and Marcus Rashford turned the match after Jack Grealish had put City ahead.' },
              { date: '3 Mar 2024', match: 'Man City 3–1 Man United', team: 'Man City', deficit: '1 goal', result: 'Won', competition: 'Premier League', note: 'Marcus Rashford gave United the lead; Phil Foden scored twice before Haaland sealed it.' },
              { date: '10 Aug 2024', match: 'Man City 1–1 Man United', team: 'Man City', deficit: '1 goal', result: 'Drew', competition: 'Community Shield', note: 'Bernardo Silva equalised in the 89th minute; United went on to win the shootout.' },
              { date: '15 Dec 2024', match: 'Man City 1–2 Man United', team: 'Man United', deficit: '1 goal', result: 'Won', competition: 'Premier League', note: 'Bruno Fernandes equalised on 88 minutes and Amad Diallo scored the winner on 90.' }
            ]
          }
        ]
      },
      {
        heading: 'Every archived comeback from completed goal timelines',
        intro: [
          `The table below is generated from goal-event sequences in the ${stats.total} archive derbies where every goal has a recorded minute. It lists each match where a side trailed by at least one goal and still avoided defeat.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'date', label: 'Date' },
              { key: 'match', label: 'Match' },
              { key: 'teamBehind', label: 'Team behind' },
              { key: 'deficit', label: 'Trailed by' },
              { key: 'result', label: 'Result' },
              { key: 'competition', label: 'Competition' }
            ],
            rows: stats.comebacks.map((comeback, index) => ({
              href: comeback.href,
              rank: index + 1,
              date: comeback.date,
              match: comeback.match,
              teamBehind: comeback.teamBehind,
              deficit: `${comeback.deficit} goal${comeback.deficit === 1 ? '' : 's'}`,
              result: comeback.result,
              competition: comeback.competition
            })),
            note: 'Matches without complete goal minutes are excluded from this data table; historical goal times are often unknown, so this is a data-led subset rather than a complete historical list.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'What is the biggest comeback in Manchester derby history?',
        a: 'The biggest deficit overcome in a Manchester derby is two goals. Manchester United came from 2–0 down to win 3–2 at Maine Road on 7 November 1993, drew 3–3 from 2–0 and 3–1 down on 27 October 1990, won the 2011 Community Shield from 2–0 down and repeated the two-goal comeback at the Etihad Stadium on 7 April 2018.'
      },
      {
        q: 'What was the latest Manchester derby turnaround?',
        a: 'On 15 December 2024 at the Etihad, Manchester City led 1–0 until the 88th minute. Bruno Fernandes equalised and Amad Diallo scored the 90th-minute winner as United won 2–1.'
      },
      {
        q: 'Did City almost complete a comeback in 2012?',
        a: 'Yes. City trailed 0–2 at home to United on 9 December 2012, fought back to 2–2 with goals from Yaya Touré and Pablo Zabaleta, but Robin van Persie scored a 92nd-minute winner for United. It is not counted in the comeback table because City did not avoid defeat.'
      }
    ],
    related: RELATED_ALL['biggest-comebacks']
  };

  const redCardsPage: RecordPage = {
    slug: 'red-card-records',
    title: 'Manchester Derby Red Card Records',
    pageTitle: 'Manchester Derby Red Cards — Every Sending Off & Record | Manchester Derby',
    description: 'Every red card and sending-off in the 1881–2026 Manchester derby archive, plus the first derby red card, the 1973 double dismissal and Roy Keane’s 2001 sending off.',
    eyebrow: 'Records · Discipline',
    lead: 'The Manchester derby is rarely a quiet afternoon, but red cards are still relatively rare. This page lists every recorded dismissal in the site’s archive from 1881 to 2026, alongside the landmark sendings-off in derby history.',
    meta: 'Archive discipline to 13 September 2026 · Historical landmarks to 2026',
    sections: [
      {
        heading: 'Red cards in the archive (1881–2026)',
        intro: [
          `The archive records ${stats.redCards.length} dismissals across the recorded derby data: ${stats.redCards.filter((card) => card.club === TEAMS.united.short).length} for Manchester United and ${stats.redCards.filter((card) => card.club === TEAMS.city.short).length} for Manchester City. Both straight red cards and second-yellow dismissals are included.`
        ],
        tables: [
          {
            columns: [
              { key: 'date', label: 'Date' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'minute', label: 'Minute' },
              { key: 'type', label: 'Type' },
              { key: 'match', label: 'Match' },
              { key: 'competition', label: 'Competition' }
            ],
            rows: stats.redCards.map((card) => ({
              href: card.href,
              date: card.date,
              player: card.player,
              club: card.club,
              minute: card.minute > 0 ? `${card.minute}'` : '—',
              type: card.type,
              match: card.match,
              competition: card.competition
            })),
            note: 'Dismissals are counted from Card events labelled Red or YellowRed. Minutes are shown where recorded; historical dismissal minutes are often unknown.'
          },
          {
            title: 'Disciplinary summary by club',
            columns: [
              { key: 'club', label: 'Club' },
              { key: 'yellow', label: 'Yellow cards' },
              { key: 'red', label: 'Red cards' }
            ],
            rows: stats.cardSummary.map((row) => ({ ...row })),
            note: 'Yellow cards and dismissals recorded in the archive event feed.'
          }
        ]
      },
      {
        heading: 'Landmark red cards in derby history',
        intro: [
          'Sending-offs have punctuated the rivalry since the Edwardian era. These are the most notable red cards outside or alongside the modern archive data.'
        ],
        tables: [
          {
            columns: [
              { key: 'date', label: 'Date' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'note', label: 'What happened' }
            ],
            rows: [
              { date: '1909', player: 'Sandy Turnbull', club: 'Man United', note: 'The first player sent off in a Manchester derby, during a United win over City.' },
              { date: '1973', player: 'Mike Doyle and Lou Macari', club: 'Man City / Man United', note: 'Both were sent off at Maine Road in a 0–0 draw and initially refused to leave the pitch, forcing the referee to take both teams off.' },
              { date: '2001', player: 'Roy Keane', club: 'Man United', note: 'Sent off at Old Trafford for a knee-high challenge on Alf-Inge Haaland in a 1–1 draw.' },
              { date: '2011', player: 'Jonny Evans', club: 'Man United', note: 'Straight red early in the second half of City’s 6–1 win at Old Trafford.' }
            ]
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'How many red cards have there been in Manchester derbies?',
        a: `In the site’s archive from 1881 to 2026, ${stats.redCards.length} dismissals are recorded: ${stats.redCards.filter((card) => card.club === TEAMS.united.short).length} for Manchester United and ${stats.redCards.filter((card) => card.club === TEAMS.city.short).length} for Manchester City. Historical card records are less complete than modern ones.`
      },
      {
        q: 'Who was the first player sent off in a Manchester derby?',
        a: 'Sandy Turnbull of Manchester United was the first player sent off in a Manchester derby, in 1909. He had earlier played for Manchester City before moving to United in the 1906 transfer quartet.'
      },
      {
        q: 'Who was sent off in the 2011 Manchester derby at Old Trafford?',
        a: 'Manchester United defender Jonny Evans was sent off in the 47th minute of City’s 6–1 win at Old Trafford on 23 October 2011.'
      }
    ],
    related: RELATED_ALL['red-card-records']
  };

  const youngestGoalscorersPage: RecordPage = {
    slug: 'youngest-goalscorers',
    title: 'Youngest Goalscorers in Manchester Derby History',
    pageTitle: 'Youngest Manchester Derby Goalscorers — Giggs, Rashford, Mainoo | Manchester Derby',
    description: 'Ryan Giggs, Marcus Rashford, Kobbie Mainoo, Alejandro Garnacho and the youngest players to score in a Manchester derby, with ages calculated from verified birth dates.',
    eyebrow: 'Records · Young scorers',
    lead: 'Ryan Giggs’s first senior goal at 17 years and 156 days remains the benchmark for young Manchester derby scorers, while Marcus Rashford, Kobbie Mainoo and Alejandro Garnacho have all announced themselves in the fixture in the modern era.',
    meta: 'Ages calculated on the date of each goal · Archive goals from 2010–11 to 2026–27',
    sections: [
      {
        heading: 'Youngest goalscorers in the Manchester derby',
        intro: [
          'Ages below are calculated from public birth dates and the date of each player’s first derby goal in the modern archive. Ryan Giggs’s 1991 goal is included from the historical record.',
          'Only players with verified birth dates and a confirmed derby goal date are ranked in this table.'
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'player', label: 'Player' },
              { key: 'club', label: 'Club' },
              { key: 'match', label: 'Match' },
              { key: 'date', label: 'Date' },
              { key: 'age', label: 'Age at goal' }
            ],
            rows: stats.youngestScorers,
            note: 'Match and goal dates come from the archive; eligible historical scorers with verified birth dates are included alongside the modern record.'
          }
        ]
      },
      {
        heading: 'Young derby scorers in the modern archive',
        intro: [
          'The 2010s and 2020s have produced several teenage and early-twenties derby scorers. Marcus Rashford’s winner at the Etihad in March 2016 came on his derby debut, while Kobbie Mainoo and Alejandro Garnacho both scored in the 2024 FA Cup final at Wembley.'
        ],
        facts: stats.youngestScorers.slice(0, 4).map((row) => ({
          value: String(row.age),
          label: `${row.player}, ${row.date}`
        }))
      }
    ],
    faqs: [
      {
        q: 'Who is the youngest goalscorer in Manchester derby history?',
        a: 'Ryan Giggs is the youngest scorer in the modern record books, scoring for Manchester United against Manchester City on 4 May 1991 at 17 years and 156 days. In the site archive from 2010 onward, Marcus Rashford is the youngest at 18 years and 141 days.'
      },
      {
        q: 'How old was Marcus Rashford when he scored his first Manchester derby goal?',
        a: 'Marcus Rashford was 18 years and 141 days old when he scored the only goal of Manchester United’s 1–0 win at the Etihad Stadium on 20 March 2016.'
      },
      {
        q: 'Who were the youngest scorers in the 2024 FA Cup final?',
        a: 'Kobbie Mainoo scored at 19 years and 36 days and Alejandro Garnacho at 19 years and 329 days as Manchester United beat Manchester City 2–1 at Wembley on 25 May 2024.'
      }
    ],
    related: RELATED_ALL['youngest-goalscorers']
  };

  const highestScoringPage: RecordPage = {
    slug: 'highest-scoring-matches',
    title: 'Manchester Derby Highest-Scoring Matches',
    pageTitle: 'Highest-Scoring Manchester Derby Matches — Most Goals in a Derby | Manchester Derby',
    description: 'The highest-scoring Manchester derby matches: City’s 6–3 in 2022, the 6–1 in 2011, United’s 4–3 in 2009 and every high-scoring classic ranked by total goals.',
    eyebrow: 'Records · Goals galore',
    lead: 'The 6–3 at the Etihad Stadium in October 2022 is the highest-scoring Manchester derby ever played, with nine goals and two hat-tricks. Here are the other goal-filled classics and every high-scoring match in the 1881–2026 archive.',
    meta: 'All-time classics to 2026 · Archive totals from match scores',
    sections: [
      {
        heading: 'Highest-scoring Manchester derby matches in history',
        intro: [
          'Ranked by total goals in official competitive matches. United’s 7–1 wartime win in 1941 produced eight goals but is excluded as a wartime league match.'
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'result', label: 'Result' },
              { key: 'goals', label: 'Total goals' },
              { key: 'date', label: 'Date' },
              { key: 'competition', label: 'Competition' },
              { key: 'note', label: 'Note' }
            ],
            rows: [
              { rank: 1, result: 'Man City 6–3 Man United', goals: 9, date: '2 Oct 2022', competition: 'Premier League', note: 'Foden and Haaland both scored hat-tricks.' },
              { rank: 2, result: 'Man City 6–1 Man United', goals: 7, date: '23 Oct 2011', competition: 'Premier League', note: 'City’s biggest modern derby win.' },
              { rank: 3, result: 'Man United 4–3 Man City', goals: 7, date: '20 Sep 2009', competition: 'Premier League', note: 'Michael Owen scored the 95th-minute winner.' },
              { rank: 4, result: 'Man United 5–1 Man City', goals: 6, date: '23 Sep 1989', competition: 'First Division', note: 'United’s 5–1 win at Maine Road.' },
              { rank: 5, result: 'Man United 4–2 Man City', goals: 6, date: '12 Apr 2015', competition: 'Premier League', note: 'United came from behind.' },
              { rank: 6, result: 'Man City 3–3 Man United', goals: 6, date: '27 Oct 1990', competition: 'First Division', note: 'A six-goal draw at Maine Road.' },
              { rank: 7, result: 'Man City 2–3 Man United', goals: 5, date: '9 Dec 2012', competition: 'Premier League', note: 'Van Persie scored a 92nd-minute free kick.' },
              { rank: 8, result: 'Man City 2–3 Man United', goals: 5, date: '7 Apr 2018', competition: 'Premier League', note: 'Pogba brace and Smalling winner.' },
              { rank: 9, result: 'Man City 2–3 Man United', goals: 5, date: '8 Jan 2012', competition: 'FA Cup', note: 'Rooney scored twice; City fought back from 0–3.' },
              { rank: 10, result: 'Man City 2–3 Man United', goals: 5, date: '7 Aug 2011', competition: 'Community Shield', note: 'United recovered from 0–2 down at Wembley.' },
              { rank: 11, result: 'Man City 4–1 Man United', goals: 5, date: '22 Sep 2013', competition: 'Premier League', note: 'Agüero scored twice.' },
              { rank: 12, result: 'Man City 4–1 Man United', goals: 5, date: '6 Mar 2022', competition: 'Premier League', note: 'De Bruyne and Mahrez both scored braces.' },
              { rank: 13, result: 'Man United 5–0 Man City', goals: 5, date: '10 Nov 1994', competition: 'Premier League', note: 'Kanchelskis scored a hat-trick.' },
              { rank: 14, result: 'Man City 5–0 Man United', goals: 5, date: '12 Feb 1955', competition: 'First Division', note: 'City’s 5–0 away win at Old Trafford.' }
            ]
          }
        ]
      },
      {
        heading: 'Highest-scoring archive derbies: 1881–2026',
        intro: [
          `The table below is generated from final scores in the ${stats.total} archive derbies. The archive average is ${stats.averageGoals} goals per match, and the 2022 6–3 is the only nine-goal game in the data.`
        ],
        tables: [
          {
            columns: [
              { key: 'rank', label: '#' },
              { key: 'match', label: 'Match' },
              { key: 'date', label: 'Date' },
              { key: 'competition', label: 'Competition' },
              { key: 'venue', label: 'Venue' },
              { key: 'goals', label: 'Total goals' },
              { key: 'margin', label: 'Winning margin' }
            ],
            rows: stats.highestScoring.map((row, index) => ({ ...row, rank: index + 1 })),
            note: 'Sorted by total goals, then winning margin. All archive matches are included, including the 1881 and 2017 friendlies.'
          }
        ]
      }
    ],
    faqs: [
      {
        q: 'What is the highest-scoring Manchester derby ever?',
        a: 'Manchester City 6–3 Manchester United at the Etihad Stadium on 2 October 2022 is the highest-scoring competitive Manchester derby, with nine goals. Phil Foden and Erling Haaland both scored hat-tricks.'
      },
      {
        q: 'How many goals are scored in a typical Manchester derby?',
        a: `In the site’s archive from 1881 to 2026, the ${stats.total} derbies have produced ${stats.cityGoals + stats.unitedGoals} goals — an average of ${stats.averageGoals} per match.`
      },
      {
        q: 'Which Manchester derby had the most goals before 2022?',
        a: 'Manchester City’s 6–1 win at Old Trafford on 23 October 2011 and Manchester United’s 4–3 win at Old Trafford on 20 September 2009 each produced seven goals. United’s 5–1 win at Maine Road in 1989 and the 4–2 at Old Trafford in 2015 produced six.'
      }
    ],
    related: RELATED_ALL['highest-scoring-matches']
  };

  return [
    bothClubsPage,
    resultsBySeasonPage,
    managersPage,
    comebacksPage,
    redCardsPage,
    youngestGoalscorersPage,
    highestScoringPage
  ];
}
