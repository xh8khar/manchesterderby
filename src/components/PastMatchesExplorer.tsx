import { useEffect, useMemo, useState } from 'react';
import { config } from '../config';
import { fetchMatches } from '../lib/api';
import { TEAMS, type TeamKey } from '../lib/constants';
import { isDerby } from '../lib/derby';
import { seasonOf } from '../lib/format';
import type { Match } from '../lib/types';
import MatchRow from './MatchRow';

type TeamFilter = 'all' | 'city' | 'united' | 'derby';

interface Filters {
  team: TeamFilter;
  competition: string;
  season: string;
}

const DEFAULT_FILTERS: Filters = { team: 'all', competition: 'all', season: 'all' };

const TEAM_OPTIONS: Array<{ value: TeamFilter; label: string }> = [
  { value: 'all', label: 'All matches' },
  { value: 'city', label: 'Man City' },
  { value: 'united', label: 'Man United' },
  { value: 'derby', label: 'Derbies' }
];

function sortDesc(matches: Match[]): Match[] {
  return [...matches].sort((a, b) => new Date(b.kickoff_utc).getTime() - new Date(a.kickoff_utc).getTime());
}

function matchesTeam(match: Match, teamId: number): boolean {
  return Number(match.home.team_id) === teamId || Number(match.away.team_id) === teamId;
}

export default function PastMatchesExplorer({ initialMatches }: { initialMatches: Match[] }) {
  const [matches, setMatches] = useState(initialMatches);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  useEffect(() => {
    if (import.meta.env.DEV) return;
    let cancelled = false;
    fetchMatches(config.api.past)
      .then((all) => {
        if (cancelled) return;
        const fresh = sortDesc(all);
        if (fresh.length) setMatches(fresh);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const competitions = useMemo(
    () => [...new Set(matches.map((m) => m.league))].sort(),
    [matches]
  );
  const seasons = useMemo(
    () => [...new Set(matches.map((m) => seasonOf(m.kickoff_utc)))].sort().reverse(),
    [matches]
  );

  const filtered = useMemo(
    () =>
      matches
        .filter((m) => {
          if (filters.team === 'all') return true;
          if (filters.team === 'derby') return isDerby(m);
          return matchesTeam(m, TEAMS[filters.team].id);
        })
        .filter((m) => filters.competition === 'all' || m.league === filters.competition)
        .filter((m) => filters.season === 'all' || seasonOf(m.kickoff_utc) === filters.season),
    [matches, filters]
  );

  const groups = useMemo(() => {
    const map = new Map<string, Match[]>();
    for (const match of filtered) {
      const season = seasonOf(match.kickoff_utc);
      if (!map.has(season)) map.set(season, []);
      map.get(season)!.push(match);
    }
    return [...map.entries()];
  }, [filtered]);

  const hasFilters = filters.team !== 'all' || filters.competition !== 'all' || filters.season !== 'all';

  const updateFilter = (key: keyof Filters) => (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const perspectiveTeamKey: TeamKey | undefined =
    filters.team === 'city' || filters.team === 'united' ? filters.team : undefined;

  const countLabel = filtered.length === matches.length
    ? `${filtered.length} matches`
    : `${filtered.length} of ${matches.length} matches`;

  return (
    <>
      <div className="section-head">
        <div>
          <p className="kicker">Results archive</p>
          <h2>Every finished match</h2>
          <p className="section-sub">
            Manchester City, Manchester United, and every derby result — filter by team, competition, or season.
          </p>
        </div>
        <span className="count-badge">{countLabel}</span>
      </div>

      <div className="filter-bar">
        <div className="field field--seg">
          <label>Team</label>
          <div className="segmented" role="group" aria-label="Filter by team">
            {TEAM_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                data-team={option.value}
                className={filters.team === option.value ? 'is-on' : undefined}
                aria-pressed={filters.team === option.value}
                onClick={() => setFilters((prev) => ({ ...prev, team: option.value }))}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <label htmlFor="filter-comp">Competition</label>
          <select id="filter-comp" value={filters.competition} onChange={updateFilter('competition')}>
            <option value="all">All competitions</option>
            {competitions.map((competition) => (
              <option key={competition} value={competition}>{competition}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="filter-season">Season</label>
          <select id="filter-season" value={filters.season} onChange={updateFilter('season')}>
            <option value="all">All seasons</option>
            {seasons.map((season) => (
              <option key={season} value={season}>{season}</option>
            ))}
          </select>
        </div>
        {hasFilters && (
          <button className="filter-reset" type="button" onClick={() => setFilters(DEFAULT_FILTERS)}>
            Reset filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <strong>No matches match these filters</strong>
          Try clearing a filter to see more matches.
        </div>
      ) : (
        groups.map(([season, items]) => (
          <section className="season-group" key={season} aria-label={`Season ${season}`}>
            <header className="season-head">
              <h3>{season}</h3>
              <span>{items.length} {items.length === 1 ? 'match' : 'matches'}</span>
            </header>
            <div className="match-list">
              {items.map((match) => (
                <MatchRow
                  key={match.match_id}
                  match={match}
                  perspectiveTeamKey={perspectiveTeamKey}
                />
              ))}
            </div>
          </section>
        ))
      )}
    </>
  );
}
