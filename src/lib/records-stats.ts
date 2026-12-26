import { TEAMS } from './constants';
import { cityOutcome, isCityHome, scoreline, shortName } from './derby';
import { formatDate, seasonOf, venueOf } from './format';
import { matchUrl } from './match-slug';
import type {
  AppStat,
  ArchiveStats,
  AssistStat,
  ComebackRow,
  ManagerDuelStat,
  ManagerStat,
  RecordRow,
  RedCardRow,
  ScorerStat
} from './records-types';
import type { Match, MatchEvent } from './types';

const NAME_ALIASES: Record<string, string> = {
  'Sergio Aguero': 'Sergio Agüero',
  'Yaya Toure': 'Yaya Touré',
  'David de Gea': 'David De Gea',
  'Kevin de Bruyne': 'Kevin De Bruyne',
  'Nicolas Otamendi': 'Nicolás Otamendi',
  'Lisandro Martinez': 'Lisandro Martínez',
  'Ruben Dias': 'Rúben Dias',
  'Josko Gvardiol': 'Joško Gvardiol',
  'Mateo Kovacic': 'Mateo Kovačić',
  'Altay Bayindir': 'Altay Bayındır',
  'Andre Onana': 'André Onana',
  'Joao Cancelo': 'João Cancelo',
  'Angel Di Maria': 'Ángel Di Maria',
  'Javier Hernandez': 'Javier Hernández',
  'Ilkay Gundogan': 'Ilkay Gündoğan'
};

const MANAGER_OVERRIDES: Record<string, { home: string; away: string }> = {
  '2011-02-12': { home: 'Sir Alex Ferguson', away: 'Roberto Mancini' },
  '2011-04-16': { home: 'Roberto Mancini', away: 'Sir Alex Ferguson' },
  '2011-08-07': { home: 'Roberto Mancini', away: 'Sir Alex Ferguson' },
  '2011-10-23': { home: 'Sir Alex Ferguson', away: 'Roberto Mancini' },
  '2012-01-08': { home: 'Roberto Mancini', away: 'Sir Alex Ferguson' },
  '2020-01-07': { home: 'Ole Gunnar Solskjær', away: 'Pep Guardiola' },
  '2020-01-29': { home: 'Pep Guardiola', away: 'Ole Gunnar Solskjær' },
  '2020-03-08': { home: 'Ole Gunnar Solskjær', away: 'Pep Guardiola' },
  '2023-06-03': { home: 'Pep Guardiola', away: 'Erik ten Hag' }
};

const VENUE_OVERRIDES: Record<string, string> = {
  '2011-04-16': 'Wembley Stadium',
  '2011-08-07': 'Wembley Stadium',
  '2017-07-21': 'Houston, USA (friendly)',
  '2023-06-03': 'Wembley Stadium'
};

const BIRTH_DATES: Record<string, string> = {
  'Ryan Giggs': '1973-11-29',
  'Marcus Rashford': '1997-10-31',
  'Kobbie Mainoo': '2005-04-19',
  'Alejandro Garnacho': '2004-07-01',
  'Danny Welbeck': '1990-11-26',
  'Jadon Sancho': '2000-03-25',
  'Erling Haaland': '2000-07-21',
  'Phil Foden': '2000-05-28'
};

function canonicalName(raw: string | undefined): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  return NAME_ALIASES[trimmed] ?? trimmed;
}

function canonicalManager(raw: string | undefined): string {
  const name = String(raw || '').trim();
  if (!name) return '';
  if (name === 'Josep Guardiola') return 'Pep Guardiola';
  return name.replace(/\s*\(Caretaker\)\s*/i, ' ').trim();
}

function matchDateKey(match: Match): string {
  return String(match.kickoff_utc || '').slice(0, 10);
}

function dateLabel(iso: string): string {
  const short = formatDate(iso, 'shortDate', 'UTC');
  const year = formatDate(iso, 'year', 'UTC');
  return short && year ? `${short} ${year}` : '';
}

function matchVenue(match: Match): string {
  const override = VENUE_OVERRIDES[matchDateKey(match)];
  if (override) return override;
  const venue = venueOf(match);
  if (/city of manchester/i.test(venue)) return 'Etihad Stadium';
  return venue;
}

function venueGroup(match: Match): string {
  const venue = matchVenue(match).toLowerCase();
  if (/etihad|city of manchester/.test(venue)) return 'Etihad Stadium';
  if (/old trafford/.test(venue)) return 'Old Trafford';
  if (/wembley/.test(venue)) return 'Wembley Stadium';
  return 'Neutral venue';
}

function competitionLabel(match: Match): string {
  if (/champions cup/i.test(match.league)) return 'Champions Cup (friendly)';
  return match.league || 'Competition';
}

function isCompetitive(match: Match): boolean {
  return !/champions cup|friendly|friendlies/i.test(match.league);
}

function scoreLabel(match: Match): string {
  const { home, away } = scoreline(match);
  return `${shortName(match.home)} ${home}–${away} ${shortName(match.away)}`;
}

function teamShort(match: Match, side: 'home' | 'away'): string {
  const isCity = Number(match[side].team_id) === TEAMS.city.id;
  return isCity ? TEAMS.city.short : TEAMS.united.short;
}

function managersFor(match: Match): { home: string; away: string } {
  const override = MANAGER_OVERRIDES[matchDateKey(match)];
  if (override) {
    return { home: canonicalManager(override.home), away: canonicalManager(override.away) };
  }
  return {
    home: canonicalManager(match.home_manager),
    away: canonicalManager(match.away_manager)
  };
}

function managerPair(match: Match): { city: string; united: string } {
  const { home, away } = managersFor(match);
  const cityIsHome = isCityHome(match);
  return {
    city: cityIsHome ? home : away,
    united: cityIsHome ? away : home
  };
}

function isRedCard(event: MatchEvent): boolean {
  const card = String(event.card || '').toLowerCase();
  return card === 'red' || card === 'yellowred';
}

function ageAt(birth: string, at: string): string {
  const born = new Date(`${birth}T00:00:00Z`);
  const day = new Date(`${at}T00:00:00Z`);
  if (Number.isNaN(born.getTime()) || Number.isNaN(day.getTime())) return '';
  let years = day.getUTCFullYear() - born.getUTCFullYear();
  let months = day.getUTCMonth() - born.getUTCMonth();
  let days = day.getUTCDate() - born.getUTCDate();
  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), 0)).getUTCDate();
    days += prevMonth;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return `${years}y ${months === 0 ? '' : `${months}m `}${days}d`.trim();
}

function emptyAggregate() {
  return { played: 0, cityWins: 0, draws: 0, unitedWins: 0, cityGoals: 0, unitedGoals: 0 };
}

function addToAggregate(agg: ReturnType<typeof emptyAggregate>, match: Match): void {
  const { home, away } = scoreline(match);
  const cityHome = isCityHome(match);
  const cityScore = cityHome ? home : away;
  const unitedScore = cityHome ? away : home;
  agg.played += 1;
  agg.cityGoals += cityScore;
  agg.unitedGoals += unitedScore;
  const outcome = cityOutcome(match);
  if (outcome === 'W') agg.cityWins += 1;
  else if (outcome === 'L') agg.unitedWins += 1;
  else agg.draws += 1;
}

function clubLabel(clubs: Set<string>): string {
  const list = [...clubs];
  if (list.length > 1) return 'Both clubs';
  return list[0] || '';
}

export function computeArchiveStats(derbies: Match[]): ArchiveStats {
  const sorted = [...derbies].sort(
    (a, b) => new Date(a.kickoff_utc).getTime() - new Date(b.kickoff_utc).getTime()
  );
  const overall = emptyAggregate();
  const competitive = emptyAggregate();

  const scorers = new Map<string, ScorerStat>();
  const assists = new Map<string, AssistStat>();
  const apps = new Map<string, AppStat>();
  const plMinutes = new Map<string, { player: string; apps: number; minutes: number; clubs: Set<string> }>();
  const managers = new Map<string, ManagerStat>();
  const duels = new Map<string, ManagerDuelStat>();
  const fastestGoals: ArchiveStats['fastestGoals'] = [];
  const hatTricks: ArchiveStats['hatTricks'] = [];
  const singleMatchAssists: ArchiveStats['singleMatchAssists'] = [];
  const redCards: RedCardRow[] = [];
  const comebacks: ComebackRow[] = [];
  const cardSummary = new Map<string, { yellow: number; red: number }>();
  const competitionAgg = new Map<string, ReturnType<typeof emptyAggregate>>();
  const venueAgg = new Map<string, ReturnType<typeof emptyAggregate>>();
  const seasonAgg = new Map<string, ReturnType<typeof emptyAggregate>>();
  const allMatchRows: RecordRow[] = [];
  const firstGoalByPlayer = new Map<
    string,
    { dateIso: string; date: string; match: string; club: string; href: string }
  >();

  for (const match of sorted) {
    addToAggregate(overall, match);
    if (isCompetitive(match)) addToAggregate(competitive, match);

    const comp = competitionLabel(match);
    const compAgg = competitionAgg.get(comp) ?? emptyAggregate();
    addToAggregate(compAgg, match);
    competitionAgg.set(comp, compAgg);

    const venue = venueGroup(match);
    const venueA = venueAgg.get(venue) ?? emptyAggregate();
    addToAggregate(venueA, match);
    venueAgg.set(venue, venueA);

    const season = seasonOf(match.kickoff_utc);
    const seasonA = seasonAgg.get(season) ?? emptyAggregate();
    addToAggregate(seasonA, match);
    seasonAgg.set(season, seasonA);

    const { home, away } = scoreline(match);
    const outcome = cityOutcome(match);
    const result = outcome === 'W' ? 'City win' : outcome === 'L' ? 'United win' : 'Draw';
    allMatchRows.push({
      href: matchUrl(match),
      season,
      date: dateLabel(match.kickoff_utc),
      match: scoreLabel(match),
      competition: comp,
      venue: matchVenue(match),
      result
    });

    const { city: cityMgr, united: unitedMgr } = managerPair(match);
    const managerEntries: Array<[string, string, boolean]> = [
      [cityMgr, TEAMS.city.short, isCityHome(match)],
      [unitedMgr, TEAMS.united.short, !isCityHome(match)]
    ];
    for (const [manager, club, isHomeSide] of managerEntries) {
      if (!manager) continue;
      const key = `${manager}|${club}`;
      const stat = managers.get(key) ?? {
        manager,
        club,
        matches: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        goalsFor: 0,
        goalsAgainst: 0
      };
      const teamScore = isHomeSide ? home : away;
      const oppScore = isHomeSide ? away : home;
      stat.matches += 1;
      stat.goalsFor += teamScore;
      stat.goalsAgainst += oppScore;
      if (teamScore > oppScore) stat.wins += 1;
      else if (teamScore === oppScore) stat.draws += 1;
      else stat.losses += 1;
      managers.set(key, stat);
    }

    if (cityMgr && unitedMgr) {
      const key = `${cityMgr}|${unitedMgr}`;
      const duel = duels.get(key) ?? {
        cityManager: cityMgr,
        unitedManager: unitedMgr,
        matches: 0,
        cityWins: 0,
        draws: 0,
        unitedWins: 0
      };
      duel.matches += 1;
      if (outcome === 'W') duel.cityWins += 1;
      else if (outcome === 'L') duel.unitedWins += 1;
      else duel.draws += 1;
      duels.set(key, duel);
    }

    const events = [...(match.events || [])].sort(
      (a, b) => Number(a.minute || 0) - Number(b.minute || 0)
    );
    const perMatchGoals = new Map<string, { goals: number; club: string }>();
    const perMatchAssists = new Map<string, { assists: number; club: string }>();

    for (const event of events) {
      if (event.type === 'Goal') {
        const side = event.team === 'home' ? 'home' : 'away';
        const club = teamShort(match, side);
        const goalMinute = Number(event.minute || 0);
        if (event.own_goal) {
          if (goalMinute > 0) {
            fastestGoals.push({
              minute: goalMinute,
              player: canonicalName(event.player),
              club,
              match: scoreLabel(match),
              date: dateLabel(match.kickoff_utc),
              competition: comp,
              ownGoal: true,
              href: matchUrl(match)
            });
          }
        } else {
          const player = canonicalName(event.player);
          if (player) {
            const current = scorers.get(player) ?? { player, goals: 0, clubs: new Set<string>() };
            current.goals += 1;
            current.clubs.add(club);
            scorers.set(player, current);
            if (!firstGoalByPlayer.has(player)) {
              firstGoalByPlayer.set(player, {
                dateIso: matchDateKey(match),
                date: dateLabel(match.kickoff_utc),
                match: scoreLabel(match),
                club,
                href: matchUrl(match)
              });
            }
            const tally = perMatchGoals.get(player) ?? { goals: 0, club };
            tally.goals += 1;
            perMatchGoals.set(player, tally);
          }
          if (goalMinute > 0) {
            fastestGoals.push({
              minute: goalMinute,
              player,
              club,
              match: scoreLabel(match),
              date: dateLabel(match.kickoff_utc),
              competition: comp,
              ownGoal: false,
              href: matchUrl(match)
            });
          }
        }
        const assistMatch = /^assist by (.+)$/i.exec(String(event.assist || '').trim());
        if (assistMatch) {
          const assister = canonicalName(assistMatch[1]);
          if (assister) {
            const current = assists.get(assister) ?? {
              player: assister,
              assists: 0,
              clubs: new Set<string>()
            };
            current.assists += 1;
            current.clubs.add(club);
            assists.set(assister, current);
            const tally = perMatchAssists.get(assister) ?? { assists: 0, club };
            tally.assists += 1;
            perMatchAssists.set(assister, tally);
          }
        }
      } else if (event.type === 'Card') {
        const side = event.team === 'home' ? 'home' : 'away';
        const club = teamShort(match, side);
        const card = String(event.card || '').toLowerCase();
        const summary = cardSummary.get(club) ?? { yellow: 0, red: 0 };
        if (isRedCard(event)) {
          summary.red += 1;
          redCards.push({
            date: dateLabel(match.kickoff_utc),
            iso: match.kickoff_utc,
            player: canonicalName(event.player),
            club,
            minute: Number(event.minute || 0),
            type: card === 'yellowred' ? 'Second yellow' : 'Straight red',
            match: scoreLabel(match),
            competition: comp,
            href: matchUrl(match)
          });
        } else if (card === 'yellow') {
          summary.yellow += 1;
        }
        cardSummary.set(club, summary);
      }
    }

    for (const [player, tally] of perMatchGoals) {
      if (tally.goals >= 3) {
        hatTricks.push({
          player,
          club: tally.club,
          goals: tally.goals,
          match: scoreLabel(match),
          date: dateLabel(match.kickoff_utc),
          competition: comp,
          href: matchUrl(match)
        });
      }
    }
    for (const [player, tally] of perMatchAssists) {
      if (tally.assists >= 2) {
        singleMatchAssists.push({
          player,
          club: tally.club,
          assists: tally.assists,
          match: scoreLabel(match),
          date: dateLabel(match.kickoff_utc),
          competition: comp,
          href: matchUrl(match)
        });
      }
    }

    const lineups = match.lineups;
    for (const side of ['home', 'away'] as const) {
      const club = teamShort(match, side);
      const starters = lineups?.[`${side}_players`] || [];
      const minutesMap = new Map<string, number>();
      for (const raw of starters) {
        const player = canonicalName(raw);
        if (!player) continue;
        minutesMap.set(player, 90);
      }
      const startedPlayers = new Set(minutesMap.keys());
      for (const event of events) {
        if (event.team !== side) continue;
        if (event.type === 'Substitution') {
          const outgoing = canonicalName(event.player_out);
          const incoming = canonicalName(event.player_in);
          const minute = Number(event.minute || 0);
          if (outgoing && minutesMap.has(outgoing)) {
            minutesMap.set(outgoing, Math.min(minutesMap.get(outgoing) ?? 90, minute));
          }
          if (incoming && !minutesMap.has(incoming)) {
            minutesMap.set(incoming, Math.max(0, 90 - minute));
          }
        } else if (event.type === 'Card' && isRedCard(event)) {
          const player = canonicalName(event.player);
          const minute = Number(event.minute || 0);
          if (player && minute > 0 && minutesMap.has(player)) {
            minutesMap.set(player, Math.min(minutesMap.get(player) ?? 90, minute));
          }
        }
      }
      for (const [player, minutes] of minutesMap) {
        const stat = apps.get(player) ?? {
          player,
          apps: 0,
          starts: 0,
          subs: 0,
          minutes: 0,
          clubs: new Set<string>()
        };
        stat.apps += 1;
        if (startedPlayers.has(player)) stat.starts += 1;
        else stat.subs += 1;
        stat.minutes += minutes;
        stat.clubs.add(club);
        apps.set(player, stat);
        if (match.league === 'Premier League') {
          const plStat = plMinutes.get(player) ?? {
            player,
            apps: 0,
            minutes: 0,
            clubs: new Set<string>()
          };
          plStat.apps += 1;
          plStat.minutes += minutes;
          plStat.clubs.add(club);
          plMinutes.set(player, plStat);
        }
      }
    }

    if (events.length > 0) {
      let homeScore = 0;
      let awayScore = 0;
      let hasUnknownGoalMinute = false;
      const sequence: Array<{ home: number; away: number }> = [];
      for (const event of events) {
        if (event.type !== 'Goal') continue;
        if (Number(event.minute || 0) <= 0) hasUnknownGoalMinute = true;
        if (event.team === 'home') homeScore += 1;
        else awayScore += 1;
        sequence.push({ home: homeScore, away: awayScore });
      }
      if (!hasUnknownGoalMinute && homeScore === home && awayScore === away) {
        for (const side of ['home', 'away'] as const) {
          let maxDeficit = 0;
          for (const step of sequence) {
            const teamScore = side === 'home' ? step.home : step.away;
            const oppScore = side === 'home' ? step.away : step.home;
            if (oppScore - teamScore > maxDeficit) maxDeficit = oppScore - teamScore;
          }
          if (maxDeficit > 0) {
            const teamFinal = side === 'home' ? home : away;
            const oppFinal = side === 'home' ? away : home;
            if (teamFinal >= oppFinal) {
              comebacks.push({
                date: dateLabel(match.kickoff_utc),
                iso: match.kickoff_utc,
                match: scoreLabel(match),
                teamBehind: teamShort(match, side),
                deficit: maxDeficit,
                result: teamFinal > oppFinal ? 'Won' : 'Drew',
                competition: comp,
                venue: matchVenue(match),
                href: matchUrl(match)
              });
            }
          }
        }
      }
    }
  }

  const topScorers = [...scorers.values()].sort(
    (a, b) => b.goals - a.goals || a.player.localeCompare(b.player)
  );
  const topAssists = [...assists.values()].sort(
    (a, b) => b.assists - a.assists || a.player.localeCompare(b.player)
  );
  const topApps = [...apps.values()].sort(
    (a, b) => b.apps - a.apps || b.starts - a.starts || a.player.localeCompare(b.player)
  );
  const plMinutesRows = [...plMinutes.values()]
    .sort((a, b) => b.minutes - a.minutes || b.apps - a.apps || a.player.localeCompare(b.player))
    .slice(0, 10)
    .map((row) => ({
      player: row.player,
      club: clubLabel(row.clubs),
      apps: row.apps,
      minutes: row.minutes
    }));

  fastestGoals.sort((a, b) => a.minute - b.minute || b.date.localeCompare(a.date));
  redCards.sort((a, b) => b.iso.localeCompare(a.iso));
  comebacks.sort((a, b) => b.deficit - a.deficit || b.iso.localeCompare(a.iso));

  const managerRows = [...managers.values()].sort(
    (a, b) =>
      b.wins - a.wins ||
      b.wins / Math.max(1, b.matches) - a.wins / Math.max(1, a.matches) ||
      b.matches - a.matches ||
      a.manager.localeCompare(b.manager)
  );
  const duelRows = [...duels.values()].sort(
    (a, b) =>
      b.matches - a.matches || b.cityWins - a.cityWins || a.cityManager.localeCompare(b.cityManager)
  );

  const aggregateRows = (
    map: Map<string, ReturnType<typeof emptyAggregate>>,
    labelKey: string,
    totalLabel: string
  ): RecordRow[] => {
    const rows: RecordRow[] = [...map.entries()].map(([label, agg]) => ({
      [labelKey]: label,
      played: agg.played,
      cityWins: agg.cityWins,
      draws: agg.draws,
      unitedWins: agg.unitedWins,
      cityGoals: agg.cityGoals,
      unitedGoals: agg.unitedGoals
    }));
    rows.push({
      [labelKey]: totalLabel,
      played: overall.played,
      cityWins: overall.cityWins,
      draws: overall.draws,
      unitedWins: overall.unitedWins,
      cityGoals: overall.cityGoals,
      unitedGoals: overall.unitedGoals
    });
    return rows;
  };

  const competitionRows = aggregateRows(competitionAgg, 'competition', 'All competitions');
  competitionRows.sort((a, b) => {
    if (String(a.competition).startsWith('All')) return 1;
    if (String(b.competition).startsWith('All')) return -1;
    return Number(b.played) - Number(a.played);
  });
  const venueRows = aggregateRows(venueAgg, 'venue', 'Archive total');
  venueRows.sort((a, b) => {
    if (String(a.venue).startsWith('Archive')) return 1;
    if (String(b.venue).startsWith('Archive')) return -1;
    return Number(b.played) - Number(a.played);
  });

  const seasonRows: RecordRow[] = [...seasonAgg.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([season, agg]) => ({
      season,
      played: agg.played,
      cityWins: agg.cityWins,
      draws: agg.draws,
      unitedWins: agg.unitedWins,
      cityGoals: agg.cityGoals,
      unitedGoals: agg.unitedGoals,
      aggregate: `${agg.cityWins}W ${agg.draws}D ${agg.unitedWins}L`
    }));

  let highestScoringSeason = { season: '—', goals: 0, matches: 0 };
  for (const [season, agg] of seasonAgg) {
    const goals = agg.cityGoals + agg.unitedGoals;
    if (goals > highestScoringSeason.goals) {
      highestScoringSeason = { season, goals, matches: agg.played };
    }
  }

  const biggestWins: RecordRow[] = sorted
    .map((match) => {
      const { home, away } = scoreline(match);
      const margin = Math.abs(home - away);
      const total = home + away;
      return { match, margin, total };
    })
    .sort(
      (a, b) =>
        b.margin - a.margin ||
        b.total - a.total ||
        new Date(b.match.kickoff_utc).getTime() - new Date(a.match.kickoff_utc).getTime()
    )
    .slice(0, 15)
    .map(({ match, margin }) => ({
      href: matchUrl(match),
      match: scoreLabel(match),
      date: dateLabel(match.kickoff_utc),
      competition: competitionLabel(match),
      venue: matchVenue(match),
      margin: `${margin} goals`
    }));

  const highestScoring: RecordRow[] = sorted
    .map((match) => {
      const { home, away } = scoreline(match);
      const total = home + away;
      const margin = Math.abs(home - away);
      return { match, total, margin };
    })
    .sort(
      (a, b) =>
        b.total - a.total ||
        b.margin - a.margin ||
        new Date(b.match.kickoff_utc).getTime() - new Date(a.match.kickoff_utc).getTime()
    )
    .slice(0, 15)
    .map(({ match, total, margin }) => ({
      href: matchUrl(match),
      match: scoreLabel(match),
      date: dateLabel(match.kickoff_utc),
      competition: competitionLabel(match),
      venue: matchVenue(match),
      goals: `${total} goals`,
      margin: `${margin}`
    }));

  const youngestScorers: RecordRow[] = Object.entries(BIRTH_DATES)
    .map(([player, birth]) => {
      const goal = firstGoalByPlayer.get(player);
      const goalDate = player === 'Ryan Giggs' ? '1991-05-04' : goal?.dateIso || '';
      if (!goalDate) return null;
      const born = new Date(`${birth}T00:00:00Z`).getTime();
      const day = new Date(`${goalDate}T00:00:00Z`).getTime();
      return {
        player,
        club: player === 'Ryan Giggs' ? 'Man United' : goal?.club || '',
        match: player === 'Ryan Giggs' ? 'Man United 1–0 Man City' : goal?.match || '',
        date: player === 'Ryan Giggs' ? '4 May 1991' : goal?.date || '',
        age: ageAt(birth, goalDate),
        ageDays: Math.round((day - born) / 86400000),
        href: player === 'Ryan Giggs' ? undefined : goal?.href
      };
    })
    .filter((row): row is NonNullable<typeof row> => Boolean(row))
    .sort((a, b) => a.ageDays - b.ageDays)
    .map((row, index) => ({
      href: row.href,
      rank: index + 1,
      player: row.player,
      club: row.club,
      match: row.match,
      date: row.date,
      age: row.age
    }));

  const cardSummaryRows = [...cardSummary.entries()]
    .map(([club, value]) => ({ club, yellow: value.yellow, red: value.red }))
    .sort((a, b) => a.club.localeCompare(b.club));

  const contributionMap = new Map<string, { player: string; club: string; goals: number; assists: number }>();
  for (const scorer of topScorers) {
    contributionMap.set(scorer.player, {
      player: scorer.player,
      club: clubLabel(scorer.clubs),
      goals: scorer.goals,
      assists: 0
    });
  }
  for (const assister of topAssists) {
    const current = contributionMap.get(assister.player) ?? {
      player: assister.player,
      club: clubLabel(assister.clubs),
      goals: 0,
      assists: 0
    };
    current.assists = assister.assists;
    if (!current.club) current.club = clubLabel(assister.clubs);
    contributionMap.set(assister.player, current);
  }
  const goalContributionRows: RecordRow[] = [...contributionMap.values()]
    .map((row) => ({ ...row, total: row.goals + row.assists }))
    .sort((a, b) => b.total - a.total || b.goals - a.goals || a.player.localeCompare(b.player))
    .slice(0, 15)
    .map((row, index) => ({
      rank: index + 1,
      player: row.player,
      club: row.club,
      goals: row.goals,
      assists: row.assists,
      total: row.total
    }));

  const totalGoals = overall.cityGoals + overall.unitedGoals;

  return {
    total: overall.played,
    cityWins: overall.cityWins,
    draws: overall.draws,
    unitedWins: overall.unitedWins,
    cityGoals: overall.cityGoals,
    unitedGoals: overall.unitedGoals,
    competitiveTotal: competitive.played,
    competitiveCityWins: competitive.cityWins,
    competitiveDraws: competitive.draws,
    competitiveUnitedWins: competitive.unitedWins,
    competitiveCityGoals: competitive.cityGoals,
    competitiveUnitedGoals: competitive.unitedGoals,
    averageGoals: (totalGoals / Math.max(1, overall.played)).toFixed(2),
    highestScoringSeason,
    topScorers,
    topAssists,
    topApps,
    plMinutes: plMinutesRows,
    fastestGoals,
    hatTricks,
    singleMatchAssists,
    redCards,
    cardSummary: cardSummaryRows,
    comebacks,
    managers: managerRows,
    managerDuels: duelRows,
    competitionRows,
    venueRows,
    seasonRows,
    biggestWins,
    highestScoring,
    allMatchRows: allMatchRows.reverse(),
    youngestScorers,
    goalContributionRows,
    matchesOldToNew: sorted
  };
}

export function clubNameFromSet(clubs: Set<string>): string {
  return clubLabel(clubs);
}
