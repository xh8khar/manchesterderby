import { useEffect, useMemo, useState } from 'react';
import { config } from '../config';
import { fetchMatches } from '../lib/api';
import { DERBY_VENUES } from '../lib/constants';
import { isDerby } from '../lib/derby';
import { seasonOf, venueCategory } from '../lib/format';
import type { Match } from '../lib/types';
import MatchRow from './MatchRow';

interface Filters {
  competition: string;
  season: string;
  venue: string;
}

const DEFAULT_FILTERS: Filters = { competition: 'all', season: 'all', venue: 'all' };

function sortDerbies(matches: Match[]): Match[] {
  return [...matches].sort((a, b) => new Date(b.kickoff_utc).getTime() - new Date(a.kickoff_utc).getTime());
}

export default function DerbyHistory({ initialDerbies }: { initialDerbies: Match[] }) {
  const [derbies, setDerbies] = useState(initialDerbies);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  useEffect(() => {
    if (import.meta.env.DEV) return;
    let cancelled = false;
    fetchMatches(config.api.past)
      .then((matches) => {
        if (cancelled) return;
        const fresh = sortDerbies(matches.filter(isDerby));
        if (fresh.length) setDerbies(fresh);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const competitions = useMemo(
    () => [...new Set(derbies.map((m) => m.league))].sort(),
    [derbies]
  );
  const seasons = useMemo(
    () => [...new Set(derbies.map((m) => seasonOf(m.kickoff_utc)))].sort().reverse(),
    [derbies]
  );

  const matches = useMemo(
    () =>
      derbies
        .filter((m) => filters.competition === 'all' || m.league === filters.competition)
        .filter((m) => filters.season === 'all' || seasonOf(m.kickoff_utc) === filters.season)
        .filter((m) => filters.venue === 'all' || venueCategory(m) === filters.venue),
    [derbies, filters]
  );

  const groups = useMemo(() => {
    const map = new Map<string, Match[]>();
    for (const match of matches) {
      const season = seasonOf(match.kickoff_utc);
      if (!map.has(season)) map.set(season, []);
      map.get(season)!.push(match);
    }
    return [...map.entries()];
  }, [matches]);

  const hasFilters = filters.competition !== 'all' || filters.season !== 'all' || filters.venue !== 'all';

  const updateFilter = (key: keyof Filters) => (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const countLabel = matches.length === derbies.length
    ? `${matches.length} derbies`
    : `${matches.length} of ${derbies.length} derbies`;

  return (
    <>
      <div className="section-head">
        <div>
          <p className="kicker">The archive</p>
          <h2>Every derby, <em>season by season</em></h2>
          <p className="section-sub">
            Every meeting between Manchester City and Manchester United in the archive, newest first.
          </p>
        </div>
        <span className="count-badge">{countLabel}</span>
      </div>

      <div className="filter-bar">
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
        <div className="field">
          <label htmlFor="filter-venue">Venue</label>
          <select id="filter-venue" value={filters.venue} onChange={updateFilter('venue')}>
            <option value="all">All venues</option>
            {DERBY_VENUES.map((venue) => (
              <option key={venue} value={venue}>{venue}</option>
            ))}
          </select>
        </div>
        {hasFilters && (
          <button className="filter-reset" type="button" onClick={() => setFilters(DEFAULT_FILTERS)}>
            Reset filters
          </button>
        )}
      </div>

      {matches.length === 0 ? (
        <div className="empty-state">
          <strong>No derbies match these filters</strong>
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
                <MatchRow key={match.match_id} match={match} />
              ))}
            </div>
          </section>
        ))
      )}
    </>
  );
}
