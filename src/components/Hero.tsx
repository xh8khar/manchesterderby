import { useEffect, useState } from 'react';
import { fetchAllMatches } from '../lib/api';
import { TEAMS } from '../lib/constants';
import { computeSummary, findNextDerby, isDerby, type DerbySummary } from '../lib/derby';
import type { Match } from '../lib/types';
import FormPills from './FormPills';
import NextDerbyCard from './NextDerbyCard';

interface HeroProps {
  initialSummary: DerbySummary;
  initialNextDerby: Match | null;
}

export default function Hero({ initialSummary, initialNextDerby }: HeroProps) {
  const [summary, setSummary] = useState(initialSummary);
  const [nextDerby, setNextDerby] = useState(initialNextDerby);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAllMatches()
      .then(({ past, city, united }) => {
        if (cancelled) return;
        setSummary(computeSummary(past.filter(isDerby)));
        setNextDerby(findNextDerby([...city, ...united]));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const total = Math.max(1, summary.total);
  const pct = (value: number) => `${Math.max(0, (value / total) * 100).toFixed(2)}%`;

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Manchester City vs Manchester United</p>
          <h1 id="hero-title">
            The Manchester <span className="hero-accent">Derby</span>
          </h1>
          <p className="hero-sub">
            Every Manchester City vs Manchester United meeting, the head-to-head record, and what comes next for
            both teams — from 1881 to the next kick-off.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#archive">Explore every derby </a>
            <a className="btn btn--ghost" href="/history/">Read the rivalry story</a>
          </div>
          {summary.recent.length > 0 && (
            <div className="hero-form">
              <span>City&apos;s last {summary.recent.length} derbies</span>
              <FormPills form={summary.recent.join('')} />
            </div>
          )}
        </div>
        <NextDerbyCard match={nextDerby} now={now} />
      </section>

      <section className="h2h-band" aria-label="Head-to-head record">
        <div className="h2h-head">
          <div>
            <p className="eyebrow">Head-to-head</p>
            <h2>The derby record</h2>
          </div>
          <p className="h2h-total">
            <strong>{summary.total}</strong> matches in the archive
          </p>
        </div>
        <div
          className="h2h-bar"
          role="img"
          aria-label={`City ${summary.cityWins} wins, ${summary.draws} draws, United ${summary.unitedWins} wins`}
        >
          <span className="h2h-bar-city" style={{ width: pct(summary.cityWins) }} />
          <span className="h2h-bar-draw" style={{ width: pct(summary.draws) }} />
          <span className="h2h-bar-united" style={{ width: pct(summary.unitedWins) }} />
        </div>
        <div className="h2h-grid">
          <div className="h2h-side h2h-side--city">
            <span className="h2h-crest">
              <img src={TEAMS.city.logo} alt="" />
            </span>
            <div>
              <strong>{summary.cityWins}</strong>
              <span>City wins</span>
            </div>
          </div>
          <div className="h2h-draws">
            <strong>{summary.draws}</strong>
            <span>Draws</span>
          </div>
          <div className="h2h-side h2h-side--united">
            <span className="h2h-crest">
              <img src={TEAMS.united.logo} alt="" />
            </span>
            <div>
              <strong>{summary.unitedWins}</strong>
              <span>United wins</span>
            </div>
          </div>
        </div>
        <div className="h2h-foot">
          <div className="h2h-goals">
            <span>Goals · City – United</span>
            <strong>
              {summary.cityGoals} <i>–</i> {summary.unitedGoals}
            </strong>
          </div>
          <div className="h2h-goals h2h-goals--right">
            <span>Archive span</span>
            <strong>2010 – 2026</strong>
          </div>
        </div>
      </section>
    </>
  );
}
