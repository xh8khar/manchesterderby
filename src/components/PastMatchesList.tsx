import { useEffect, useState } from 'react';
import { config } from '../config';
import { fetchMatches } from '../lib/api';
import { TEAMS, type TeamKey } from '../lib/constants';
import { fixturesFor } from '../lib/derby';
import type { Match } from '../lib/types';
import MatchRow from './MatchRow';

interface PastMatchesListProps {
  teamKey: TeamKey;
  initialMatches: Match[];
}

export default function PastMatchesList({ teamKey, initialMatches }: PastMatchesListProps) {
  const team = TEAMS[teamKey];
  const [matches, setMatches] = useState(initialMatches);

  useEffect(() => {
    if (import.meta.env.DEV) return;
    let cancelled = false;
    fetchMatches(config.api.past)
      .then((all) => {
        if (cancelled) return;
        const fresh = fixturesFor(teamKey, all).sort(
          (a, b) => new Date(b.kickoff_utc).getTime() - new Date(a.kickoff_utc).getTime()
        );
        if (fresh.length) setMatches(fresh);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [teamKey]);

  return (
    <>
      <div className="section-head">
        <div>
          <h2>
            <img src={team.logo} alt="" />
            {team.name} Past Results
          </h2>
          <p className="section-sub">All finished {team.name} matches in the archive, newest first.</p>
        </div>
        <span className="count-badge">{matches.length} matches</span>
      </div>

      {matches.length === 0 ? (
        <div className="empty-state">
          <strong>No past matches</strong>
          There are no finished {team.name} matches in the archive.
        </div>
      ) : (
        <div className="match-list">
          {matches.map((match) => (
            <MatchRow key={match.match_id} match={match} perspectiveTeamKey={teamKey} />
          ))}
        </div>
      )}
    </>
  );
}
