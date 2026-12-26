import { useEffect, useState } from 'react';
import { fetchMatchById } from '../lib/api';
import { TEAMS } from '../lib/constants';
import { isDerby, scoreline, shortName, teamKey } from '../lib/derby';
import { venueOf } from '../lib/format';
import {
  cardKind,
  eventDescription,
  eventsFor,
  scorersForSide,
  statGroups,
  type StatRow
} from '../lib/match-data';
import type { Lineups, Match, TeamSide } from '../lib/types';
import FormPills from './FormPills';
import LocalTime from './LocalTime';

interface MatchDetailProps {
  matchId: string;
  serverMatch: string | null;
}

function parseServerMatch(serverMatch: string | null): Match | null {
  if (!serverMatch) return null;
  try {
    return JSON.parse(serverMatch) as Match;
  } catch {
    return null;
  }
}

function InfoIcon({ name }: { name: 'clock' | 'trophy' | 'pin' | 'users' | 'ref' | 'calendar' }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true
  };
  if (name === 'clock') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }
  if (name === 'trophy') {
    return (
      <svg {...common}>
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
        <path d="M7 6H4a3 3 0 0 0 3 3" />
        <path d="M17 6h3a3 3 0 0 1-3 3" />
      </svg>
    );
  }
  if (name === 'pin') {
    return (
      <svg {...common}>
        <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    );
  }
  if (name === 'users') {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 14.5a5 5 0 0 1 5 5.5" />
      </svg>
    );
  }
  if (name === 'ref') {
    return (
      <svg {...common}>
        <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </svg>
  );
}

export default function MatchDetail({ matchId, serverMatch }: MatchDetailProps) {
  const [match, setMatch] = useState<Match | null>(() => parseServerMatch(serverMatch));
  const [notFound, setNotFound] = useState(false);
  const [activeStatGroup, setActiveStatGroup] = useState(0);
  const [activeEventSide, setActiveEventSide] = useState<'all' | 'home' | 'away'>('all');
  const [activeLineupTab, setActiveLineupTab] = useState<'starters' | 'subs' | 'missing'>('starters');

  useEffect(() => {
    let cancelled = false;
    fetchMatchById(matchId)
      .then((fresh) => {
        if (cancelled) return;
        if (fresh) setMatch(fresh);
        else if (!match) setNotFound(true);
      })
      .catch(() => {
        if (!cancelled && !match) setNotFound(true);
      });
    return () => {
      cancelled = true;
    };
  }, [matchId]);

  if (!match) {
    return (
      <div className="match-page">
        <a className="back-link" href="/"> Back to derby history</a>
        <div className="empty-state">
          <strong>{notFound ? 'Match not found' : 'Loading match…'}</strong>
          {notFound && 'This match is not available in the API data.'}
        </div>
      </div>
    );
  }

  const { home, away } = scoreline(match);
  const finished = String(match.status || '').toUpperCase() === 'FINISHED';
  const homeKey = teamKey(match.home.team_id);
  const awayKey = teamKey(match.away.team_id);

  const activeTeamKey = homeKey ?? awayKey;
  const derby = isDerby(match);
  let backHref = '/past-matches/';
  let backLabel = 'Back to past matches';
  if (!finished && activeTeamKey) {
    backHref = activeTeamKey === 'city' ? '/man-city/' : '/man-united/';
    backLabel = `Back to ${TEAMS[activeTeamKey].name}`;
  } else if (finished && derby) {
    backHref = '/';
    backLabel = 'Back to derby history';
  }

  const venueName = venueOf(match);
  const venueLocation = [match.venue_city, match.venue_country].filter(Boolean).join(', ');
  const attendance = Number(match.attendance) || 0;
  const capacity = Number(match.stadium_capacity) || 0;
  const attendancePct = attendance && capacity ? Math.min(100, Math.round((attendance / capacity) * 100)) : 0;
  const roundLabel = match.round
    ? /^\d+$/.test(match.round)
      ? `Matchday ${match.round}`
      : `${match.round.charAt(0).toUpperCase()}${match.round.slice(1)}`
    : '';
  const hasManagers = Boolean(match.home_manager || match.away_manager);

  const form = match.pregame_form || {};
  const hasForm = Boolean(form.home || form.away);
  const h2h = match.h2h || {};
  const h2hTotal = (Number(h2h.homeWins) || 0) + (Number(h2h.draws) || 0) + (Number(h2h.awayWins) || 0);
  const lineups = match.lineups || {};
  const hasLineupData = (
    ['home_players', 'away_players', 'home_subs', 'away_subs', 'home_missing_players', 'away_missing_players'] as const
  ).some((key) => Array.isArray(lineups[key]) && lineups[key]!.length > 0);
  const potm = match.player_of_the_match;
  const weather = match.weather;
  const homeScorers = scorersForSide(match, 'home');
  const awayScorers = scorersForSide(match, 'away');
  const events = eventsFor(match);
  const stats = statGroups(match);

  return (
    <div className="match-page">
      <a className="back-link" href={backHref}> {backLabel}</a>

      <article className="match-page-card">
        <div className="m-top">
          <div className="m-comp">
            {match.league_logo && <img src={match.league_logo} alt="" />}
            <span>{match.league}</span>
            {match.round && <span>· Round {match.round}</span>}
            <span>· <LocalTime iso={match.kickoff_utc} mode="longDate" /></span>
          </div>
          <div className="m-scoreboard">
            <div className={`m-team${homeKey ? ` m-team--${homeKey}` : ''}`}>
              <img src={match.home.logo} alt={match.home.name} />
              <div className="m-team-name">{match.home.name}</div>
              <div className="m-team-role">Home</div>
              {homeScorers.length > 0 && (
                <ul className="m-team-scorers m-team-scorers--home">
                  {homeScorers.map((scorer, index) => (
                    <li key={`${scorer.player}-${scorer.minute}-${index}`}>
                      <b>{scorer.player}</b>{Number(scorer.minute) > 0 ? <> {Number(scorer.minute)}&prime;</> : null}{scorer.own_goal ? ' (OG)' : ''}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="m-score">
              <strong>{finished ? `${home} – ${away}` : 'VS'}</strong>
              <span>{finished ? 'Full time' : <LocalTime iso={match.kickoff_utc} mode="time" />}</span>
            </div>
            <div className={`m-team${awayKey ? ` m-team--${awayKey}` : ''}`}>
              <img src={match.away.logo} alt={match.away.name} />
              <div className="m-team-name">{match.away.name}</div>
              <div className="m-team-role">Away</div>
              {awayScorers.length > 0 && (
                <ul className="m-team-scorers m-team-scorers--away">
                  {awayScorers.map((scorer, index) => (
                    <li key={`${scorer.player}-${scorer.minute}-${index}`}>
                      <b>{scorer.player}</b>{Number(scorer.minute) > 0 ? <> {Number(scorer.minute)}&prime;</> : null}{scorer.own_goal ? ' (OG)' : ''}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="m-body">
          <section>
            <div className="m-section-head">
              <h3 className="m-section-title">Match info</h3>
              {match.league_logo && <img className="m-section-logo" src={match.league_logo} alt="" />}
            </div>
            <div className="m-facts">
              <div className="m-fact m-fact--time">
                <span className="m-fact-icon"><InfoIcon name="clock" /></span>
                <div className="m-fact-body">
                  <span className="m-fact-label">Kick-off · local time</span>
                  <strong className="m-fact-value">
                    <LocalTime iso={match.kickoff_utc} mode="datetime" />
                  </strong>
                </div>
              </div>
              <div className="m-fact">
                <span className="m-fact-icon"><InfoIcon name="trophy" /></span>
                <div className="m-fact-body">
                  <span className="m-fact-label">Competition</span>
                  <strong className="m-fact-value">{match.league}</strong>
                  {roundLabel && <span className="m-fact-sub">{roundLabel}</span>}
                </div>
              </div>
              <div className="m-fact">
                <span className="m-fact-icon"><InfoIcon name="pin" /></span>
                <div className="m-fact-body">
                  <span className="m-fact-label">Venue</span>
                  <strong className="m-fact-value">{venueName}</strong>
                  {venueLocation && <span className="m-fact-sub">{venueLocation}</span>}
                </div>
              </div>
              {attendance > 0 && (
                <div className="m-fact m-fact--attendance">
                  <span className="m-fact-icon"><InfoIcon name="users" /></span>
                  <div className="m-fact-body">
                    <span className="m-fact-label">Attendance</span>
                    <strong className="m-fact-value">{attendance.toLocaleString('en-US')}</strong>
                    {capacity > 0 && (
                      <span className="m-fact-sub">
                        of {capacity.toLocaleString('en-US')} capacity · {attendancePct}% full
                      </span>
                    )}
                    {capacity > 0 && (
                      <div className="m-attend-bar" aria-hidden="true">
                        <span style={{ width: `${attendancePct}%` }} />
                      </div>
                    )}
                  </div>
                </div>
              )}
              {match.referee && (
                <div className="m-fact">
                  <span className="m-fact-icon"><InfoIcon name="ref" /></span>
                  <div className="m-fact-body">
                    <span className="m-fact-label">Referee</span>
                    <strong className="m-fact-value">{match.referee}</strong>
                  </div>
                </div>
              )}
            </div>
            {hasManagers && (
              <div className="m-bosses">
                {[
                  { side: 'home' as const, team: match.home, key: homeKey, manager: match.home_manager },
                  { side: 'away' as const, team: match.away, key: awayKey, manager: match.away_manager }
                ]
                  .filter((item) => Boolean(item.manager))
                  .map((item) => (
                    <div className={`m-boss${item.key ? ` m-boss--${item.key}` : ''}`} key={item.side}>
                      <img src={item.team.logo} alt="" />
                      <div>
                        <span>Manager · {item.team.name}</span>
                        <strong>{item.manager}</strong>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </section>

          {hasForm && (
            <section>
              <h3 className="m-section-title">Form — last 5 matches</h3>
              <div className="m-form-grid">
                {[match.home, match.away].map((team, index) => {
                  const value = index === 0 ? form.home : form.away;
                  const hasValue = /[WDL]/i.test(String(value || ''));
                  return (
                    <div className="m-form-card" key={team.team_id}>
                      <div className="who">
                        <img src={team.logo} alt="" />
                        <span>{shortName(team)}</span>
                      </div>
                      {hasValue ? <FormPills form={value || ''} /> : <span className="pill">No form data</span>}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {h2hTotal > 0 && (
            <section>
              <h3 className="m-section-title">Head-to-head before kick-off</h3>
              <div className="m-h2h">
                <div className={`m-h2h-item m-h2h-item--${homeKey || 'city'}`}>
                  <strong>{Number(h2h.homeWins) || 0}</strong>
                  <span>{shortName(match.home)} wins</span>
                </div>
                <div className="m-h2h-item">
                  <strong>{Number(h2h.draws) || 0}</strong>
                  <span>Draws</span>
                </div>
                <div className={`m-h2h-item m-h2h-item--${awayKey || 'united'}`}>
                  <strong>{Number(h2h.awayWins) || 0}</strong>
                  <span>{shortName(match.away)} wins</span>
                </div>
              </div>
            </section>
          )}

          {hasLineupData ? (() => {
            const lineupTabs: Array<{ value: 'starters' | 'subs' | 'missing'; label: string }> = [
              { value: 'starters', label: finished ? 'Starting XI' : 'Players' },
              { value: 'subs', label: 'Substitutes' },
              { value: 'missing', label: 'Unavailable' }
            ];
            return (
              <section>
                <h3 className="m-section-title">{finished ? 'Line-ups' : 'Squads & availability'}</h3>
                <div className="m-stat-tabs lineup-tabs" role="tablist" aria-label="Line-ups by category">
                  {lineupTabs.map((tab) => (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={activeLineupTab === tab.value}
                      className={`m-stat-tab${activeLineupTab === tab.value ? ' is-active' : ''}`}
                      onClick={() => setActiveLineupTab(tab.value)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="m-lineups">
                  <LineupCard team={match.home} side="home" keyName={homeKey} lineups={lineups} finished={finished} tab={activeLineupTab} />
                  <LineupCard team={match.away} side="away" keyName={awayKey} lineups={lineups} finished={finished} tab={activeLineupTab} />
                </div>
              </section>
            );
          })() : !finished ? (
            <div className="m-note">Line-ups will be confirmed closer to kick-off.</div>
          ) : null}

          {potm && potm.name && (
            <section>
              <h3 className="m-section-title">Player of the match</h3>
              <div className="m-potm">
                <span className="m-potm-star" aria-hidden="true">★</span>
                <div className="m-potm-main">
                  <span className="m-potm-kicker">Star of the match</span>
                  <strong>{potm.name}</strong>
                  {potm.team && <span className="m-potm-team">{potm.team}</span>}
                </div>
                {(potm.rating || potm.minutes_played) && (
                  <div className="m-potm-stats">
                    {potm.rating && (
                      <div>
                        <strong>{potm.rating}</strong>
                        <span>Rating</span>
                      </div>
                    )}
                    {potm.minutes_played && (
                      <div>
                        <strong>{potm.minutes_played}&prime;</strong>
                        <span>Minutes</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          )}

          {events.length > 0 && (() => {
            const filteredEvents = activeEventSide === 'all'
              ? events
              : events.filter((event) => (event.team === 'away' ? 'away' : 'home') === activeEventSide);
            const filteredGoals = filteredEvents.filter((event) => event.type === 'Goal').length;
            const filteredCards = filteredEvents.filter((event) => event.type === 'Card').length;
            const filteredSubs = filteredEvents.filter((event) => event.type === 'Substitution').length;
            const sideOptions: Array<{ value: 'all' | 'home' | 'away'; label: string }> = [
              { value: 'all', label: 'All events' },
              { value: 'home', label: shortName(match.home) },
              { value: 'away', label: shortName(match.away) }
            ];
            return (
              <section>
                <h3 className="m-section-title">Match events</h3>
                <div className="m-stat-tabs" role="tablist" aria-label="Match events by club">
                  {sideOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      role="tab"
                      aria-selected={activeEventSide === option.value}
                      className={`m-stat-tab${activeEventSide === option.value ? ' is-active' : ''}`}
                      onClick={() => setActiveEventSide(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <div className="m-event-summary">
                  <span>{filteredGoals} goal{filteredGoals === 1 ? '' : 's'}</span>
                  <span>{filteredCards} card{filteredCards === 1 ? '' : 's'}</span>
                  <span>{filteredSubs} substitution{filteredSubs === 1 ? '' : 's'}</span>
                </div>
                {filteredEvents.length === 0 ? (
                  <div className="m-note">No events listed for this club.</div>
                ) : (
                  <ol className="m-timeline">
                    {filteredEvents.map((event, index) => {
                      const side = event.team === 'away' ? 'away' : 'home';
                      const keyName = side === 'home' ? homeKey : awayKey;
                      const kind = event.type === 'Card' ? cardKind(event) : null;
                      return (
                        <li
                          key={`${event.minute}-${event.type}-${index}`}
                          className={`m-event m-event--${side}${keyName ? ` m-event--${keyName}` : ''}`}
                        >
                          <span className="m-event-minute">{Number(event.minute) > 0 ? <>{Number(event.minute)}&prime;</> : '—'}</span>
                          <span className={`m-event-icon m-event-icon--${event.type.toLowerCase()}${kind ? ` m-event-icon--${kind}` : ''}`} aria-hidden="true">
                            {event.type === 'Goal' ? 'G' : event.type === 'Card' ? 'C' : 'S'}
                          </span>
                          <div className="m-event-body">
                            <strong>{eventDescription(event)}</strong>
                            <span>
                              {shortName(side === 'home' ? match.home : match.away)}
                              {event.type === 'Goal' && event.home_score !== undefined && event.away_score !== undefined
                                ? ` · ${event.home_score}–${event.away_score}`
                                : ''}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </section>
            );
          })()}

          {stats.length > 0 && (() => {
            const currentIndex = Math.min(activeStatGroup, stats.length - 1);
            const currentGroup = stats[currentIndex];
            return (
              <section>
                <h3 className="m-section-title">Match statistics</h3>
                <div className="m-stats">
                  <div className="m-stats-head">
                    <div className={`m-stats-team${homeKey ? ` m-stats-team--${homeKey}` : ''}`}>
                      <img src={match.home.logo} alt="" />
                      <span>{shortName(match.home)}</span>
                    </div>
                    <div className={`m-stats-team m-stats-team--away${awayKey ? ` m-stats-team--${awayKey}` : ''}`}>
                      <img src={match.away.logo} alt="" />
                      <span>{shortName(match.away)}</span>
                    </div>
                  </div>
                  <div className="m-stat-tabs" role="tablist" aria-label="Match statistics categories">
                    {stats.map((group, index) => (
                      <button
                        key={group.label}
                        type="button"
                        role="tab"
                        aria-selected={index === currentIndex}
                        className={`m-stat-tab${index === currentIndex ? ' is-active' : ''}`}
                        onClick={() => setActiveStatGroup(index)}
                      >
                        {group.label}
                      </button>
                    ))}
                  </div>
                  <div className="m-stat-group" role="tabpanel" aria-label={currentGroup.label}>
                    {currentGroup.rows.map((row) => (
                      <StatBar key={row.key} row={row} />
                    ))}
                  </div>
                </div>
              </section>
            );
          })()}

          {weather && Boolean(weather.description || weather.temperature) && (
            <section>
              <h3 className="m-section-title">Weather</h3>
              <div className="m-note">
                {[
                  weather.description,
                  weather.temperature ? `${weather.temperature}°C` : '',
                  weather.wind_speed ? `Wind ${weather.wind_speed} km/h${weather.wind_direction ? ` ${weather.wind_direction}` : ''}` : '',
                  weather.humidity ? `Humidity ${weather.humidity}%` : '',
                  weather.precipitation ? `Precipitation ${weather.precipitation}%` : '',
                  weather.cloud_cover ? `Cloud cover ${weather.cloud_cover}%` : ''
                ].filter(Boolean).join(' · ')}
              </div>
            </section>
          )}
        </div>
      </article>
    </div>
  );
}

function StatBar({ row }: { row: StatRow }) {
  return (
    <div className="m-stat-row">
      <div className="m-stat-values">
        <strong>{typeof row.home === 'number' ? row.home.toLocaleString('en-US') : row.home}</strong>
        <span>{row.title}</span>
        <strong>{typeof row.away === 'number' ? row.away.toLocaleString('en-US') : row.away}</strong>
      </div>
      <div className="m-stat-bar" aria-hidden="true">
        <span className="m-stat-bar-home" style={{ width: `${row.homePct}%` }} />
        <span className="m-stat-bar-away" style={{ width: `${row.awayPct}%` }} />
      </div>
    </div>
  );
}

function LineupCard({
  team,
  side,
  keyName,
  lineups,
  finished,
  tab
}: {
  team: TeamSide;
  side: 'home' | 'away';
  keyName: ReturnType<typeof teamKey>;
  lineups: Lineups;
  finished: boolean;
  tab: 'starters' | 'subs' | 'missing';
}) {
  const players = lineups[`${side}_players`] ?? [];
  const subs = lineups[`${side}_subs`] ?? [];
  const missing = lineups[`${side}_missing_players`] ?? [];
  const formation = lineups[`${side}_formation`] ?? '';
  const hasAny = players.length > 0 || subs.length > 0 || missing.length > 0;

  return (
    <div className={`lineup-card${keyName ? ` lineup-card--${keyName}` : ''}`}>
      <div className="lineup-head">
        <div className="team">
          <img src={team.logo} alt="" />
          <span>{shortName(team)}</span>
        </div>
        {formation && <span className="formation-badge">{formation}</span>}
      </div>

      {!hasAny && <div className="m-note">No lineup information yet.</div>}

      {hasAny && tab === 'starters' && (
        <>
          <div className="lineup-subtitle">{finished ? 'Starting XI' : 'Players'}</div>
          {players.length > 0 ? (
            <ol className="player-list">
              {players.map((name, index) => (
                <li key={`${name}-${index}`}>
                  <span className="num">{index + 1}</span>
                  {name}
                </li>
              ))}
            </ol>
          ) : (
            <div className="m-note">No starting players listed.</div>
          )}
        </>
      )}

      {hasAny && tab === 'subs' && (
        <>
          <div className="lineup-subtitle">Substitutes</div>
          {subs.length > 0 ? (
            <ul className="player-list player-list--subs">
              {subs.map((name, index) => (
                <li key={`${name}-${index}`}>{name}</li>
              ))}
            </ul>
          ) : (
            <div className="m-note">No substitutes listed.</div>
          )}
        </>
      )}

      {hasAny && tab === 'missing' && (
        <>
          <div className="lineup-subtitle">Unavailable</div>
          {missing.length > 0 ? (
            <ul className="player-list player-list--missing">
              {missing.map((name, index) => (
                <li key={`${name}-${index}`}>{name}</li>
              ))}
            </ul>
          ) : (
            <div className="m-note">No unavailable players listed.</div>
          )}
        </>
      )}
    </div>
  );
}
