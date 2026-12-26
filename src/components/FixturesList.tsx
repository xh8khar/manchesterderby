import { useEffect, useState } from 'react';
import { config } from '../config';
import { fetchMatches } from '../lib/api';
import { TEAMS, type TeamKey } from '../lib/constants';
import { fixturesFor, isDerby, shortName } from '../lib/derby';
import { formatDate, seasonOf, statusInfo, venueOf } from '../lib/format';
import { matchUrl } from '../lib/match-slug';
import type { Match } from '../lib/types';
import LocalTime from './LocalTime';

interface FixturesListProps {
  teamKey: TeamKey;
  initialFixtures: Match[];
}

export default function FixturesList({ teamKey, initialFixtures }: FixturesListProps) {
  const team = TEAMS[teamKey];
  const [fixtures, setFixtures] = useState(initialFixtures);

  useEffect(() => {
    if (import.meta.env.DEV) return;
    let cancelled = false;
    fetchMatches(config.api[teamKey])
      .then((matches) => {
        if (cancelled) return;
        const fresh = fixturesFor(teamKey, matches);
        if (fresh.length) setFixtures(fresh);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [teamKey]);

  const season = fixtures.length ? seasonOf(fixtures[0].kickoff_utc) : '';

  return (
    <>
      <div className="section-head">
        <div>
          <h2>
            <img src={team.logo} alt="" />
            {team.name} Fixtures
          </h2>
          <p className="section-sub">Upcoming matches from the {season} season.</p>
        </div>
        <span className="count-badge">
          {fixtures.length} match{fixtures.length === 1 ? '' : 'es'}
        </span>
      </div>

      {fixtures.length === 0 ? (
        <div className="empty-state">
          <strong>No upcoming fixtures</strong>
          There are no scheduled matches for {team.name} in the archive.
        </div>
      ) : (
        <div className="match-list">
          {fixtures.map((match) => (
            <FixtureRow key={match.match_id} match={match} teamKey={teamKey} />
          ))}
        </div>
      )}
    </>
  );
}

function FixtureRow({ match, teamKey }: { match: Match; teamKey: TeamKey }) {
  const team = TEAMS[teamKey];
  const isHome = Number(match.home.team_id) === team.id;
  const opponent = isHome ? match.away : match.home;
  const derby = isDerby(match);
  const status = statusInfo(match);
  const dateLabel = formatDate(match.kickoff_utc, 'longDate', 'UTC');
  const label = `${isHome ? 'Home against' : 'Away at'} ${opponent.name}, ${dateLabel}`;

  return (
    <a className="match-row fixture-row" href={matchUrl(match)} aria-label={label}>
      <div className="match-date">
        <strong><LocalTime iso={match.kickoff_utc} mode="shortDate" /></strong>
        <span>
          <LocalTime iso={match.kickoff_utc} mode="time" /> · {seasonOf(match.kickoff_utc)}
        </span>
      </div>
      <div className="fixture-opponent">
        <span
          className={`ha-tag ha-tag--${isHome ? 'H' : 'A'}`}
          title={isHome ? 'Home' : 'Away'}
        >
          {isHome ? 'H' : 'A'}
        </span>
        <img src={opponent.logo} alt="" loading="lazy" />
        <div className="opp-text">
          <div className="opp-name">{isHome ? 'vs' : 'at'} {shortName(opponent) || opponent.name}</div>
          <div className="opp-sub">
            {match.league}
            {match.round ? ` · Round ${match.round}` : ''}
          </div>
        </div>
      </div>
      <div className="match-meta">
        {derby && <span className="pill pill--derby">Derby</span>}
        <span className={`pill ${status.cls}`}>{status.label}</span>
        <span className="venue">{venueOf(match)}</span>
      </div>
    </a>
  );
}
