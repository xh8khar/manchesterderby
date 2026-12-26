import type { APIRoute } from 'astro';
import { config } from '../config';
import { TEAMS } from '../lib/constants';
import { cityOutcome, computeSummary, scoreline, shortName } from '../lib/derby';
import { formatDate, venueOf } from '../lib/format';
import { getArchiveDerbies, getUpcomingDerby } from '../lib/server-data';
import { getSquad } from '../lib/squad';
import { matchUrl } from '../lib/match-slug';
import { RECORDS_NAV, recordHref } from '../lib/records-nav';
import type { Match } from '../lib/types';

const SITE = config.site.url.replace(/\/$/, '');

function venueGroup(match: Match): string {
  const venue = venueOf(match).toLowerCase();
  if (/etihad|city of manchester/.test(venue)) return 'Etihad Stadium';
  if (/old trafford/.test(venue)) return 'Old Trafford';
  if (/wembley/.test(venue)) return 'Wembley Stadium';
  return 'Other venues';
}

function venueRow(derbies: Match[], label: string) {
  const matches = derbies.filter((match) => venueGroup(match) === label);
  const row = { label, matches: matches.length, cityWins: 0, draws: 0, unitedWins: 0, cityGoals: 0, unitedGoals: 0 };
  for (const match of matches) {
    const { home, away } = scoreline(match);
    const cityHome = Number(match.home.team_id) === TEAMS.city.id;
    row.cityGoals += cityHome ? home : away;
    row.unitedGoals += cityHome ? away : home;
    const outcome = cityOutcome(match);
    if (outcome === 'W') row.cityWins += 1;
    else if (outcome === 'L') row.unitedWins += 1;
    else row.draws += 1;
  }
  return row;
}

export const GET: APIRoute = async () => {
  const [derbies, nextDerby] = await Promise.all([getArchiveDerbies(), getUpcomingDerby()]);
  const summary = computeSummary(derbies);
  const goalTotal = summary.cityGoals + summary.unitedGoals;
  const goalsPerGame = (goalTotal / Math.max(1, summary.total)).toFixed(2);
  const venueLabels = ['Etihad Stadium', 'Old Trafford', 'Wembley Stadium', 'Other venues'];
  const venueRows = venueLabels.map((label) => venueRow(derbies, label));
  const recent = derbies.slice(0, 8);
  const last = derbies[0];
  const cityCoach = getSquad('city').coach;
  const unitedCoach = getSquad('united').coach;
  const cityManager = cityCoach?.name || 'To be confirmed';
  const unitedManager = unitedCoach?.name || 'To be confirmed';

  const nextDateLong = nextDerby ? formatDate(nextDerby.kickoff_utc, 'longDate', 'UTC') : 'To be confirmed';
  const nextDateShort = nextDerby
    ? `${formatDate(nextDerby.kickoff_utc, 'shortDate', 'UTC')} ${formatDate(nextDerby.kickoff_utc, 'year', 'UTC')}`
    : 'TBC';
  const nextTime = nextDerby
    ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' }).format(new Date(nextDerby.kickoff_utc))
    : 'TBC';
  const roundText = (round: string | undefined) => (!round ? '' : /^\d+$/.test(round) ? `matchday ${round}` : round);
  const roundLabel = (round: string | undefined) => (!round ? '' : /^\d+$/.test(round) ? `Matchday ${round}` : `${round.charAt(0).toUpperCase()}${round.slice(1)}`);
  const nextVenue = nextDerby ? venueOf(nextDerby) : 'To be confirmed';
  const nextCompetition = nextDerby?.league || 'To be confirmed';
  const nextRound = nextDerby?.round ? `Matchday ${nextDerby.round}` : 'Round to be confirmed';
  const etihad = venueRows[0];
  const lastScore = last ? scoreline(last) : { home: 0, away: 0 };
  const lastCityHome = last ? Number(last.home.team_id) === TEAMS.city.id : true;
  const lastCityGoals = lastCityHome ? lastScore.home : lastScore.away;
  const lastUnitedGoals = lastCityHome ? lastScore.away : lastScore.home;
  const lastOutcome = last ? cityOutcome(last) : null;
  const lastOutcomeText = lastOutcome === 'W' ? 'Manchester City won' : lastOutcome === 'L' ? 'Manchester United won' : 'The points were shared';
  const updated = formatDate(new Date().toISOString(), 'longDate', 'UTC');

  const scoreLabel = (match: Match) => `${shortName(match.home)} ${match.home.score}–${match.away.score} ${shortName(match.away)}`;
  const dateLabel = (match: Match) => `${formatDate(match.kickoff_utc, 'shortDate', 'UTC')} ${formatDate(match.kickoff_utc, 'year', 'UTC')}`;
  const longDate = (match: Match) => formatDate(match.kickoff_utc, 'longDate', 'UTC');

  const faqs: Array<{ q: string; a: string }> = [
    {
      q: 'When is the next Manchester derby?',
      a: `The next Manchester derby is scheduled for ${nextDateLong}, when ${nextDerby?.home.name || 'Manchester City'} host ${nextDerby?.away.name || 'Manchester United'} at ${nextVenue}. The fixture is listed as ${nextCompetition}, ${nextRound}. Kick-off is listed for ${nextTime} UTC. Dates and kick-off times can change for broadcast or cup scheduling, so check official club channels before making plans.`
    },
    {
      q: 'Where is the next Manchester derby played?',
      a: `The next derby is at ${nextVenue} in Manchester, the home of Manchester City. Manchester City are the home side and Manchester United are the visitors.`
    },
    {
      q: 'What competition is the next Manchester derby in?',
      a: `The next meeting is listed as ${nextCompetition}, ${nextRound}, for the 2026/27 season. It is the return league derby of the campaign: City won the first meeting 1–0 at Old Trafford on 13 September 2026.`
    },
    {
      q: 'Who has the better head-to-head record in the Manchester derby?',
      a: `In the Manchester Derby archive from 2010–11 onwards there have been ${summary.total} derbies: Manchester City have won ${summary.cityWins}, Manchester United have won ${summary.unitedWins}, and ${summary.draws} have been drawn. City lead the archive goals ${summary.cityGoals}–${summary.unitedGoals}. In the all-time competitive record up to 13 September 2026, Manchester United lead 81 wins to City's 63, with 55 draws. The archive starts in 2010–11; the all-time record runs from 1881.`
    },
    {
      q: 'How many goals have City and United scored in the archive derby?',
      a: `The ${summary.total} archive derbies have produced ${goalTotal} goals: Manchester City ${summary.cityGoals}, Manchester United ${summary.unitedGoals}, an average of ${goalsPerGame} per game.`
    },
    {
      q: 'What happened in the last Manchester derby?',
      a: last
        ? `The most recent derby in the archive was played on ${longDate(last)} at ${venueOf(last)}: ${scoreLabel(last)}. ${lastOutcomeText} ${lastCityGoals}–${lastUnitedGoals} at ${venueOf(last)} in the ${last.league}${last.round ? ` (${roundText(last.round)})` : ''}.`
        : 'There is no completed Manchester derby in the archive yet.'
    },
    {
      q: 'What is Manchester City and Manchester United’s recent derby form?',
      a: `Looking only at the last five derby meetings in the archive, reading from most recent to oldest, Manchester City’s form is ${summary.recent.join('-')}, while Manchester United’s corresponding record is ${summary.recent.map((r) => (r === 'W' ? 'L' : r === 'L' ? 'W' : 'D')).join('-')}. This is derby form only, not overall league form.`
    },
    {
      q: 'Who are the managers for the next Manchester derby?',
      a: `Manchester City are listed with head coach ${cityManager}${cityCoach?.country ? ` (${cityCoach.country})` : ''} and Manchester United with head coach ${unitedManager}${unitedCoach?.country ? ` (${unitedCoach.country})` : ''} in the current 2026/27 squad listings. Managerial changes can happen before the match.`
    },
    {
      q: 'How have derbies at the Etihad Stadium gone?',
      a: `In the archive, ${etihad.matches} derbies have been played at the Etihad Stadium, a total that includes the club’s former City of Manchester Stadium home. Manchester City have won ${etihad.cityWins}, Manchester United have won ${etihad.unitedWins}, and ${etihad.draws} have ended level, with goals ${etihad.cityGoals}–${etihad.unitedGoals} in City’s favour.`
    },
    {
      q: 'Where can I buy tickets for the next Manchester derby?',
      a: 'Tickets are sold by Manchester City and Manchester United through their official ticketing channels, not by this site. Check the official club websites for sale dates, eligibility rules and official resale options. Be cautious of unofficial sellers.'
    },
    {
      q: 'Is the next Manchester derby on TV or streaming?',
      a: 'Broadcast and streaming listings vary by country and are announced closer to the match. Check the official Premier League and club websites for confirmed coverage in your region. Manchester Derby is an independent fan site and does not provide streams or broadcast links.'
    },
    {
      q: 'What is the Manchester derby?',
      a: 'The Manchester derby is the local rivalry between Manchester City and Manchester United, two clubs from the same city whose grounds are roughly four miles apart. The first meeting was in 1881 between St Mark’s (later City) and Newton Heath (later United). It is one of English football’s oldest and most closely followed rivalries, and United lead the all-time competitive head-to-head 81–63 with 55 draws as of 13 September 2026.'
    }
  ];

  const lines: string[] = [
    '# Manchester Derby',
    '',
    '> Independent fan reference site for the Manchester City vs Manchester United derby: fixtures, head-to-head records, match archive, squads and long-form history. Not affiliated with either club, the Premier League or the FA.',
    '',
    `Last updated: ${updated}`,
    `Canonical next derby page: ${SITE}/next-derby/`,
    '',
    '## Next Manchester Derby',
    '',
    `- Fixture: ${nextDerby?.home.name || 'Manchester City'} vs ${nextDerby?.away.name || 'Manchester United'}`,
    `- Date: ${nextDateLong} (${nextDateShort})`,
    `- Kick-off: ${nextTime} UTC`,
    `- Venue: ${nextVenue}, Manchester`,
    `- Competition: ${nextCompetition}, ${nextRound}, 2026/27 season`,
    `- Match page: ${nextDerby ? `${SITE}${matchUrl(nextDerby)}` : `${SITE}/next-derby/`}`,
    '',
    '## Head-to-head record (archive, 2010–2026)',
    '',
    `- Meetings: ${summary.total}`,
    `- Manchester City wins: ${summary.cityWins}`,
    `- Draws: ${summary.draws}`,
    `- Manchester United wins: ${summary.unitedWins}`,
    `- Goals: Manchester City ${summary.cityGoals}, Manchester United ${summary.unitedGoals} (${goalTotal} total, ${goalsPerGame} per meeting)`,
    '- All-time competitive record to 13 September 2026: 199 meetings, Manchester United 81 wins, Manchester City 63 wins, 55 draws',
    '',
    '### By venue',
    '',
    '| Venue | Matches | City wins | Draws | United wins | City goals | United goals |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...venueRows.filter((r) => r.matches > 0).map((r) => `| ${r.label} | ${r.matches} | ${r.cityWins} | ${r.draws} | ${r.unitedWins} | ${r.cityGoals} | ${r.unitedGoals} |`),
    `| Archive total | ${summary.total} | ${summary.cityWins} | ${summary.draws} | ${summary.unitedWins} | ${summary.cityGoals} | ${summary.unitedGoals} |`,
    '',
    "Note: Etihad Stadium includes the club's former City of Manchester Stadium home. Matches with a blank venue in the source are grouped under the home club's stadium.",
    '',
    '### Recent meetings (most recent first)',
    '',
    ...recent.map((m) => `- ${dateLabel(m)} — ${scoreLabel(m)} at ${venueOf(m)} (${m.league}${m.round ? `, ${roundLabel(m.round) === 'Final' ? 'final' : roundText(m.round)}` : ''})`),
    '',
    '### Current managers (2026/27 squad listings)',
    '',
    `- Manchester City: ${cityManager}${cityCoach?.country ? ` (${cityCoach.country})` : ''}`,
    `- Manchester United: ${unitedManager}${unitedCoach?.country ? ` (${unitedCoach.country})` : ''}`,
    '',
    '## Frequently asked questions',
    '',
    ...faqs.flatMap((item) => [`### ${item.q}`, '', item.a, '']),
    '## Key pages',
    '',
    `- [Next Manchester Derby — date, venue, H2H stats and FAQs](${SITE}/next-derby/): Full preview page with match details, head-to-head tables, recent meetings, managers and all FAQs.`,
    `- [Derby history and head-to-head](${SITE}/): Every Manchester derby in the archive with filterable results.`,
    `- [The Derby Story](${SITE}/history/): Long-form history of the rivalry from 1881 to the present.`,
    `- [Manchester City hub](${SITE}/man-city/): City fixtures, past results, full 2026/27 squad and manager.`,
    `- [Manchester United hub](${SITE}/man-united/): United fixtures, past results, full 2026/27 squad and manager.`,
    `- [All past matches](${SITE}/past-matches/): Searchable archive of finished City, United and derby matches.`,
    `- [Manchester derby tickets](${SITE}/manchester-derby-tickets/): Ticket sale windows, prices, official club links and away allocation explained.`,
    `- [Where to watch the Manchester derby](${SITE}/where-to-watch-manchester-derby/): UK and US TV channels, streaming, highlights and radio coverage.`,
    `- [Manchester derby stats and records](${SITE}/articles/manchester-derby-records/): All-time top scorers, archive leaders, biggest wins and head-to-head records.`,
    `- [Manchester derby records hub](${SITE}/records/): All 15 record pages with data tables, historical records and FAQs.`,
    ...RECORDS_NAV.map((item) => `- [${item.label}](${SITE}${recordHref(item.slug)}): ${item.description}`),
    `- [Manchester derby rivalry guide](${SITE}/articles/manchester-derby-guide/): Rivals, club differences, chants and common Derbyshire mix-ups.`,
    `- [Guides and stories](${SITE}/articles/): Features on classic derbies, records, shared players, stadiums and first-time guides.`,
    `- [Manchester derby visitor guides](${SITE}/articles/best-accommodation-manchester-derby/): Practical guides for visiting supporters — accommodation, transport, pubs, food, stadium tours, airport transfers, family and budget tips.`,
    '',
    '## Data notes',
    '',
    '- Archive scope: Manchester derbies from the 2010–11 season through 13 September 2026.',
    '- All-time head-to-head: 199 competitive meetings to 13 September 2026; includes every competitive derby since 1881.',
    '- Squad and manager listings: current 2026/27 first-team squads sourced from FotMob.',
    '- Kick-off times: listed in UTC in this file; the website shows times in the visitor’s local time zone where available.',
    '- Fixture dates, kick-off times and broadcast details can change; confirm with official club or Premier League channels.',
    ''
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
