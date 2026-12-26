import { TEAMS } from './constants';
import { cityOutcome, isDerby, scoreline, shortName, teamKey, type DerbySummary } from './derby';
import { formatDate, seasonOf, venueOf } from './format';
import { eventsFor, scorerMinuteText, scorersForSide, statGroups } from './match-data';
import { getSquad } from './squad';
import type { Match } from './types';

export interface MatchFaq {
  q: string;
  a: string;
}

function utcTime(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC'
  }).format(new Date(iso));
}

function roundText(round: string): string {
  return /^\d+$/.test(round) ? `matchday ${round}` : round;
}

function roundLabel(round: string): string {
  return /^\d+$/.test(round) ? `Matchday ${round}` : `${round.charAt(0).toUpperCase()}${round.slice(1)}`;
}

function managerFor(match: Match, side: 'home' | 'away', allowCurrentSquad: boolean): { name: string; country: string } | null {
  const direct = side === 'home' ? match.home_manager : match.away_manager;
  if (direct) return { name: direct, country: '' };
  if (!allowCurrentSquad) return null;
  const team = side === 'home' ? match.home : match.away;
  const key = teamKey(team.team_id);
  if (!key) return null;
  const coach = getSquad(key).coach;
  return coach ? { name: coach.name, country: coach.country } : null;
}

export function buildMatchFaqs(match: Match, archiveSummary: DerbySummary | null): MatchFaq[] {
  const finished = String(match.status || '').toUpperCase() === 'FINISHED';
  const { home, away } = scoreline(match);
  const venue = venueOf(match);
  const dateLong = formatDate(match.kickoff_utc, 'longDate', 'UTC');
  const dateShort = `${formatDate(match.kickoff_utc, 'shortDate', 'UTC')} ${formatDate(match.kickoff_utc, 'year', 'UTC')}`;
  const timeUtc = utcTime(match.kickoff_utc);
  const season = seasonOf(match.kickoff_utc);
  const round = match.round ? roundText(match.round) : '';
  const competition = `${match.league}${round ? ` (${round})` : ''}`;
  const score = `${shortName(match.home)} ${home}–${away} ${shortName(match.away)}`;
  const derby = isDerby(match);
  const h2h = match.h2h || {};
  const h2hTotal = (Number(h2h.homeWins) || 0) + (Number(h2h.draws) || 0) + (Number(h2h.awayWins) || 0);
  const form = match.pregame_form || {};
  const hasForm = Boolean(form.home || form.away);
  const lineups = match.lineups || {};
  const homeMissing = lineups.home_missing_players ?? [];
  const awayMissing = lineups.away_missing_players ?? [];
  const homeManager = managerFor(match, 'home', !finished);
  const awayManager = managerFor(match, 'away', !finished);
  const potm = match.player_of_the_match;

  const faqs: MatchFaq[] = [];

  faqs.push({
    q: finished ? 'When and where was this match played?' : 'When and where is this match played?',
    a: finished
      ? `The match was played on ${dateLong} at ${venue}. ${match.home.name} were the home side and ${match.away.name} were the away side.`
      : `The match is scheduled for ${dateLong} at ${venue}, with kick-off listed for ${timeUtc} UTC. ${match.home.name} are the home side and ${match.away.name} are the away side. Kick-off times can change, so confirm with official club channels.`
  });

  faqs.push({
    q: finished ? 'What competition was this match in?' : 'What competition is this match in?',
    a: `${finished ? 'It was' : 'It is'} a ${match.league} fixture${round ? ` (${round})` : ''} from the ${season} season.`
  });

  if (finished) {
    faqs.push({
      q: 'What was the final score?',
      a: `The match finished ${score} at ${venue}. ${shortName(match.home)} scored ${home} and ${shortName(match.away)} scored ${away}.`
    });
  } else {
    faqs.push({
      q: 'What time does the match kick off?',
      a: `Kick-off is listed for ${timeUtc} UTC on ${dateShort}. The page displays kick-off in your local time zone where available; broadcast picks and scheduling changes can alter the time, so check official club channels before kick-off.`
    });
  }

  faqs.push({
    q: finished ? 'Who were the managers for this match?' : 'Who are the managers for this match?',
    a: homeManager && awayManager
      ? `${finished ? 'The match data lists' : 'The current 2026/27 listings have'} ${homeManager.name}${homeManager.country ? ` (${homeManager.country})` : ''} with ${match.home.name} and ${awayManager.name}${awayManager.country ? ` (${awayManager.country})` : ''} with ${match.away.name}. Managerial changes can happen, so check club news closer to kick-off.`
      : 'Manager information for this fixture is not listed in the match data yet. Check the club pages or official club channels for the latest team staff.'
  });

  if (finished) {
    const hasStarting = (lineups.home_players?.length ?? 0) > 0 || (lineups.away_players?.length ?? 0) > 0;
    faqs.push({
      q: 'Where can I find the line-ups?',
      a: hasStarting
        ? 'The starting line-ups, substitutes, formations and unavailable players in the match data are listed on this page under Line-ups.'
        : 'Detailed line-up information is not available in the match data for this fixture. The match card above shows the verified score, venue, managers and other match information where available.'
    });
  } else {
    const missingText = [
      homeMissing.length ? `${homeMissing.length} unavailable player${homeMissing.length === 1 ? '' : 's'} for ${shortName(match.home)}` : '',
      awayMissing.length ? `${awayMissing.length} unavailable player${awayMissing.length === 1 ? '' : 's'} for ${shortName(match.away)}` : ''
    ].filter(Boolean).join(' and ');
    faqs.push({
      q: 'Have the line-ups been announced?',
      a: `Official starting line-ups have not been confirmed yet. Starting XIs are usually announced about an hour before kick-off, and this page updates with squads and availability as the data becomes available.${missingText ? ` The data feed currently lists ${missingText}.` : ''}`
    });
  }

  if (derby && archiveSummary) {
    faqs.push({
      q: 'What is the Manchester derby head-to-head record?',
      a: `In the all-time Manchester Derby archive there have been ${archiveSummary.total} meetings, including friendlies: Manchester City ${archiveSummary.cityWins} wins, Manchester United ${archiveSummary.unitedWins} wins and ${archiveSummary.draws} draws. City lead the archive goals ${archiveSummary.cityGoals}–${archiveSummary.unitedGoals}. The official 199-match competitive record to 13 September 2026 is United 81 wins, City 63 wins and 55 draws.`
    });
    faqs.push({
      q: 'What is the recent derby form for both clubs?',
      a: `Looking only at the last five derby meetings in the archive, reading from most recent to oldest, Manchester City’s form is ${archiveSummary.recent.join('-')}, while Manchester United’s corresponding record is ${archiveSummary.recent.map((result) => (result === 'W' ? 'L' : result === 'L' ? 'W' : 'D')).join('-')}. This is derby form only, not overall league form.`
    });
  } else if (h2hTotal > 0) {
    faqs.push({
      q: 'What was the head-to-head record before kick-off?',
      a: `The match data lists ${Number(h2h.homeWins) || 0} wins for ${match.home.name}, ${Number(h2h.draws) || 0} draws and ${Number(h2h.awayWins) || 0} wins for ${match.away.name}.`
    });
  } else if (hasForm) {
    faqs.push({
      q: 'What form did the teams bring into the match?',
      a: `${shortName(match.home)} came into the match with form ${form.home || 'not listed'}, while ${shortName(match.away)} had form ${form.away || 'not listed'}. Form strings run from the most recent match to the oldest, with W for win, D for draw and L for loss.`
    });
  }

  if (hasForm && ((derby && archiveSummary) || h2hTotal > 0)) {
    faqs.push({
      q: 'What form did the teams bring into the match?',
      a: `${shortName(match.home)} came into the match with form ${form.home || 'not listed'}, while ${shortName(match.away)} had form ${form.away || 'not listed'}. Form strings run from the most recent match to the oldest, with W for win, D for draw and L for loss.`
    });
  }

  if (finished) {
    const homeScorers = scorersForSide(match, 'home');
    const awayScorers = scorersForSide(match, 'away');
    if (homeScorers.length > 0 || awayScorers.length > 0) {
      faqs.push({
        q: 'Who scored in this match?',
        a: [
          homeScorers.length > 0
            ? `${shortName(match.home)}: ${homeScorers.map(scorerMinuteText).join(', ')}.`
            : `${shortName(match.home)} did not score.`,
          awayScorers.length > 0
            ? `${shortName(match.away)}: ${awayScorers.map(scorerMinuteText).join(', ')}.`
            : `${shortName(match.away)} did not score.`
        ].join(' ')
      });
    }

    const events = eventsFor(match);
    if (events.length > 0) {
      const goals = events.filter((event) => event.type === 'Goal').length;
      const cards = events.filter((event) => event.type === 'Card').length;
      const subs = events.filter((event) => event.type === 'Substitution').length;
      faqs.push({
        q: 'What were the key events in this match?',
        a: `The match data records ${goals} goal${goals === 1 ? '' : 's'}, ${cards} card${cards === 1 ? '' : 's'} and ${subs} substitution${subs === 1 ? '' : 's'}. The full minute-by-minute timeline is shown on this page under Match events.`
      });
    }

    const stats = statGroups(match);
    if (stats.length > 0) {
      const possession = match.stats?.BallPossesion;
      const xg = match.stats?.expected_goals;
      const parts = [
        possession ? `possession ${possession.home}%–${possession.away}%` : '',
        xg ? `expected goals ${xg.home}–${xg.away}` : ''
      ].filter(Boolean);
      faqs.push({
        q: 'What do the match statistics show?',
        a: `${parts.length > 0 ? `The data lists ${parts.join(' and ')}. ` : ''}A fuller statistical comparison is shown on this page under Match statistics.`
      });
    }

    if (potm?.name) {
      const extras = [
        potm.team ? `for ${potm.team}` : '',
        potm.rating ? `with a rating of ${potm.rating}` : '',
        potm.minutes_played ? `in ${potm.minutes_played} minutes` : ''
      ].filter(Boolean).join(' ');
      faqs.push({
        q: 'Who was the player of the match?',
        a: `${potm.name} was the player of the match${extras ? ` ${extras}` : ''}.`
      });
    } else {
      faqs.push({
        q: 'How many goals were scored in the match?',
        a: `There were ${home + away} goals in the match: ${shortName(match.home)} ${home}, ${shortName(match.away)} ${away}.`
      });
    }
  } else {
    faqs.push({
      q: 'Where can I buy tickets or watch this match?',
      a: 'Tickets are sold by the two clubs through their official ticketing channels, and broadcast or streaming details are confirmed closer to kick-off and vary by country. Check the official club and competition websites for tickets and coverage in your region. Manchester Derby is an independent fan site and does not sell tickets or provide streams.'
    });
  }

  return faqs;
}
