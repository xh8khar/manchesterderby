import { TEAMS, type TeamKey } from '../lib/constants';
import { outcomeForTeam, scoreline, shortName, teamKey } from '../lib/derby';
import { formatDate, seasonOf, venueOf } from '../lib/format';
import { allScorers } from '../lib/match-data';
import { matchUrl } from '../lib/match-slug';
import type { Match } from '../lib/types';
import LocalTime from './LocalTime';

interface MatchRowProps {
  match: Match;
  perspectiveTeamKey?: TeamKey;
}

const RESULT_LABELS = { W: 'Win', D: 'Draw', L: 'Loss' } as const;

export default function MatchRow({ match, perspectiveTeamKey }: MatchRowProps) {
  const { home, away } = scoreline(match);
  const homeKey = teamKey(match.home.team_id);
  const awayKey = teamKey(match.away.team_id);
  const dateLabel = formatDate(match.kickoff_utc, 'longDate', 'UTC');
  const label = `${match.home.name} ${home} ${away} ${match.away.name}, ${dateLabel}`;

  const result = perspectiveTeamKey ? outcomeForTeam(match, TEAMS[perspectiveTeamKey].id) : null;
  const scorers = allScorers(match);
  const homeScorers = scorers.filter((scorer) => scorer.side === 'home');
  const awayScorers = scorers.filter((scorer) => scorer.side === 'away');
  const events = Array.isArray(match.events) ? match.events : [];
  const goalCount = events.filter((event) => event.type === 'Goal').length || home + away;
  const cardCount = events.filter((event) => event.type === 'Card').length;

  return (
    <a className="match-row" href={matchUrl(match)} aria-label={label}>
      <div className="match-date">
        <strong><LocalTime iso={match.kickoff_utc} mode="shortDate" /></strong>
        <span>
          <LocalTime iso={match.kickoff_utc} mode="year" /> · {seasonOf(match.kickoff_utc)}
        </span>
      </div>
      <div className="match-row-main">
        <div className="match-teams">
          <div className="match-team-col match-team-col--home">
            <div className={`match-team${homeKey ? ` match-team--${homeKey}` : ''}${home > away ? ' is-winner' : ''}`}>
              <img src={match.home.logo} alt="" loading="lazy" />
              <span>{shortName(match.home)}</span>
            </div>
            {homeScorers.length > 0 && (
              <div className="match-scorers-side match-scorers-side--home">
                {homeScorers.map((scorer, index) => (
                  <span key={`${scorer.player}-${scorer.minute}-${index}`} className={scorer.own_goal ? 'is-og' : undefined}>
                    <b>{scorer.player}</b> {Number(scorer.minute)}&prime;{scorer.own_goal ? ' (OG)' : ''}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="match-score">
            {home} – {away}
            <small>FT</small>
          </div>
          <div className="match-team-col match-team-col--away">
            <div className={`match-team match-team--away${awayKey ? ` match-team--${awayKey}` : ''}${away > home ? ' is-winner' : ''}`}>
              <img src={match.away.logo} alt="" loading="lazy" />
              <span>{shortName(match.away)}</span>
            </div>
            {awayScorers.length > 0 && (
              <div className="match-scorers-side match-scorers-side--away">
                {awayScorers.map((scorer, index) => (
                  <span key={`${scorer.player}-${scorer.minute}-${index}`} className={scorer.own_goal ? 'is-og' : undefined}>
                    <b>{scorer.player}</b> {Number(scorer.minute)}&prime;{scorer.own_goal ? ' (OG)' : ''}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="match-meta">
        {result && <span className={`pill pill--result pill--result-${result}`}>{RESULT_LABELS[result]}</span>}
        <span className="pill">{match.league}</span>
        <span className="venue">{venueOf(match)}</span>
        {(goalCount > 0 || cardCount > 0) && (
          <span className="match-meta-stats">
            {goalCount > 0 ? `${goalCount} goal${goalCount === 1 ? '' : 's'}` : ''}
            {goalCount > 0 && cardCount > 0 ? ' · ' : ''}
            {cardCount > 0 ? `${cardCount} card${cardCount === 1 ? '' : 's'}` : ''}
          </span>
        )}
      </div>
    </a>
  );
}
