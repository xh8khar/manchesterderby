import { useEffect, useState } from 'react';
import { fetchMatchById } from '../lib/api';
import { TEAMS } from '../lib/constants';
import { isDerby, scoreline, shortName, teamKey } from '../lib/derby';
import { venueOf } from '../lib/format';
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

export default function MatchDetail({ matchId, serverMatch }: MatchDetailProps) {
  const [match, setMatch] = useState<Match | null>(() => parseServerMatch(serverMatch));
  const [notFound, setNotFound] = useState(false);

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

  const infoItems: Array<{ label: string; value: string }> = [
    {
      label: 'Competition',
      value: `${match.league}${match.round ? ` · Round ${match.round}` : ''}`
    },
    {
      label: 'Venue',
      value: [venueOf(match), match.venue_city, match.venue_country].filter(Boolean).join(', ')
    }
  ];
  if (match.referee) infoItems.push({ label: 'Referee', value: match.referee });
  if (match.attendance) {
    const capacity = match.stadium_capacity ? ` of ${Number(match.stadium_capacity).toLocaleString('en-US')}` : '';
    infoItems.push({ label: 'Attendance', value: `${Number(match.attendance).toLocaleString('en-US')}${capacity}` });
  }
  if (match.home_manager) infoItems.push({ label: `${shortName(match.home)} manager`, value: match.home_manager });
  if (match.away_manager) infoItems.push({ label: `${shortName(match.away)} manager`, value: match.away_manager });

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
            </div>
            <div className="m-score">
              <strong>{finished ? `${home} – ${away}` : 'VS'}</strong>
              <span>{finished ? 'Full time' : <LocalTime iso={match.kickoff_utc} mode="time" />}</span>
            </div>
            <div className={`m-team${awayKey ? ` m-team--${awayKey}` : ''}`}>
              <img src={match.away.logo} alt={match.away.name} />
              <div className="m-team-name">{match.away.name}</div>
              <div className="m-team-role">Away</div>
            </div>
          </div>
        </div>

        <div className="m-body">
          <section>
            <h3 className="m-section-title">Match info</h3>
            <div className="m-grid">
              <div className="m-info">
                <div className="m-info-label">Kick-off (local time)</div>
                <div className="m-info-value">
                  <LocalTime iso={match.kickoff_utc} mode="datetime" />
                </div>
              </div>
              {infoItems.map((item, index) => (
                <div className="m-info" key={`${item.label}-${index}`}>
                  <div className="m-info-label">{item.label}</div>
                  <div className="m-info-value">{item.value}</div>
                </div>
              ))}
            </div>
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

          {hasLineupData ? (
            <section>
              <h3 className="m-section-title">{finished ? 'Line-ups' : 'Squads & availability'}</h3>
              <div className="m-lineups">
                <LineupCard team={match.home} side="home" keyName={homeKey} lineups={lineups} finished={finished} />
                <LineupCard team={match.away} side="away" keyName={awayKey} lineups={lineups} finished={finished} />
              </div>
            </section>
          ) : !finished ? (
            <div className="m-note">Line-ups will be confirmed closer to kick-off.</div>
          ) : null}

          {potm && potm.name && (
            <section>
              <h3 className="m-section-title">Player of the match</h3>
              <div className="m-info">
                <div className="m-info-value">{potm.name}</div>
                {(() => {
                  const extras = [
                    potm.team ? `Team: ${potm.team}` : '',
                    potm.rating ? `Rating: ${potm.rating}` : '',
                    potm.minutes_played ? `Minutes: ${potm.minutes_played}` : ''
                  ].filter(Boolean);
                  return extras.length ? (
                    <div className="m-info-label" style={{ margin: '6px 0 0' }}>{extras.join(' · ')}</div>
                  ) : null;
                })()}
              </div>
            </section>
          )}

          {weather && Boolean(weather.description || weather.temperature) && (
            <section>
              <h3 className="m-section-title">Weather</h3>
              <div className="m-note">
                {[
                  weather.description,
                  weather.temperature ? `${weather.temperature}°C` : '',
                  weather.wind_speed ? `Wind ${weather.wind_speed} km/h${weather.wind_direction ? ` ${weather.wind_direction}` : ''}` : '',
                  weather.humidity ? `Humidity ${weather.humidity}%` : ''
                ].filter(Boolean).join(' · ')}
              </div>
            </section>
          )}
        </div>
      </article>
    </div>
  );
}

function LineupCard({
  team,
  side,
  keyName,
  lineups,
  finished
}: {
  team: TeamSide;
  side: 'home' | 'away';
  keyName: ReturnType<typeof teamKey>;
  lineups: Lineups;
  finished: boolean;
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

      {players.length > 0 && (
        <>
          <div className="lineup-subtitle">{finished ? 'Starting XI' : 'Players'}</div>
          <ol className="player-list">
            {players.map((name, index) => (
              <li key={`${name}-${index}`}>
                <span className="num">{index + 1}</span>
                {name}
              </li>
            ))}
          </ol>
        </>
      )}

      {subs.length > 0 && (
        <>
          <div className="lineup-subtitle">Substitutes</div>
          <ul className="player-list player-list--subs">
            {subs.map((name, index) => (
              <li key={`${name}-${index}`}>{name}</li>
            ))}
          </ul>
        </>
      )}

      {missing.length > 0 && (
        <>
          <div className="lineup-subtitle">Unavailable</div>
          <ul className="player-list player-list--missing">
            {missing.map((name, index) => (
              <li key={`${name}-${index}`}>{name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
