import { TEAMS, type TeamKey } from '../lib/constants';
import { outcomeForTeam, scoreline, shortName, teamKey } from '../lib/derby';
import { formatDate, seasonOf, venueOf } from '../lib/format';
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

  return (
    <a className="match-row" href={`/match/${match.match_id}/`} aria-label={label}>
      <div className="match-date">
        <strong><LocalTime iso={match.kickoff_utc} mode="shortDate" /></strong>
        <span>
          <LocalTime iso={match.kickoff_utc} mode="year" /> · {seasonOf(match.kickoff_utc)}
        </span>
      </div>
      <div className="match-teams">
        <div className={`match-team${homeKey ? ` match-team--${homeKey}` : ''}${home > away ? ' is-winner' : ''}`}>
          <img src={match.home.logo} alt="" loading="lazy" />
          <span>{shortName(match.home)}</span>
        </div>
        <div className="match-score">
          {home} – {away}
          <small>FT</small>
        </div>
        <div className={`match-team match-team--away${awayKey ? ` match-team--${awayKey}` : ''}${away > home ? ' is-winner' : ''}`}>
          <img src={match.away.logo} alt="" loading="lazy" />
          <span>{shortName(match.away)}</span>
        </div>
      </div>
      <div className="match-meta">
        {result && <span className={`pill pill--result pill--result-${result}`}>{RESULT_LABELS[result]}</span>}
        <span className="pill">{match.league}</span>
        <span className="venue">{venueOf(match)}</span>
      </div>
      
    </a>
  );
}
