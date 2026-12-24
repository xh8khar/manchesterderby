import { shortName, teamKey } from '../lib/derby';
import { countdownText, venueOf } from '../lib/format';
import { matchUrl } from '../lib/match-slug';
import type { Match } from '../lib/types';
import LocalTime from './LocalTime';

interface NextDerbyCardProps {
  match: Match | null;
  now: number | null;
}

export default function NextDerbyCard({ match, now }: NextDerbyCardProps) {
  if (!match) {
    return (
      <aside className="next-derby" id="next-derby" aria-label="Next derby">
        <div className="nd-head">
          <span className="nd-label">
            <span className="pulse-dot" />
            Next derby
          </span>
        </div>
        <p className="nd-empty">No upcoming derby is scheduled yet.</p>
      </aside>
    );
  }

  const homeKey = teamKey(match.home.team_id) ?? 'city';
  const awayKey = teamKey(match.away.team_id) ?? 'united';
  const countdown = now === null ? 'Upcoming' : countdownText(match.kickoff_utc, now);

  return (
    <aside className="next-derby" id="next-derby" aria-label="Next derby">
      <div className="nd-head">
        <span className="nd-label">
          <span className="pulse-dot" />
          Next derby
        </span>
        <span className="nd-countdown">{countdown}</span>
      </div>
      <div className="nd-teams">
        <div className={`nd-team nd-team--${homeKey}`}>
          <img src={match.home.logo} alt={match.home.name} />
          <span>{shortName(match.home)}</span>
        </div>
        <span className="nd-vs">VS</span>
        <div className={`nd-team nd-team--${awayKey}`}>
          <img src={match.away.logo} alt={match.away.name} />
          <span>{shortName(match.away)}</span>
        </div>
      </div>
      <div className="nd-meta">
        <div className="nd-meta-row">
          <span>Competition</span>
          <strong>
            {match.league}
            {match.round ? ` · Round ${match.round}` : ''}
          </strong>
        </div>
        <div className="nd-meta-row">
          <span>Date</span>
          <strong>
            <LocalTime iso={match.kickoff_utc} mode="datetime" />
          </strong>
        </div>
        <div className="nd-meta-row">
          <span>Venue</span>
          <strong>{venueOf(match)}</strong>
        </div>
      </div>
      <div className="nd-actions">
        <a className="btn btn--light" href={matchUrl(match)}>
          Match details 
        </a>
        <a className="nd-preview" href="/next-derby/">
          Preview, stats &amp; FAQs 
        </a>
      </div>
    </aside>
  );
}
