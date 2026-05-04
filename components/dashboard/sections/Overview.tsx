'use client';

import { useState } from 'react';
import { I } from '../icons';
import { SparkLine } from '../SparkLine';
import {
  investments,
  opportunities,
  portfolioSeries,
  totalPortfolioValue,
  totalInvested,
  totalMonthlyIncome,
  blendedYield,
  formatCurrency,
  shortDate,
} from '../data';

type Range = '1M' | '6M' | '1Y' | 'ALL';

const statusLabel = {
  funding: 'Funding',
  active: 'Active',
  rented: 'Rented',
} as const;

type Props = {
  onSelectInvestment: (id: string) => void;
  onNavigate: (key: string) => void;
};

export function Overview({ onSelectInvestment, onNavigate }: Props) {
  const [range, setRange] = useState<Range>('6M');

  const totalValue = totalPortfolioValue();
  const invested = totalInvested();
  const gain = totalValue - invested;
  const gainPct = (gain / invested) * 100;
  const monthly = totalMonthlyIncome();
  const yieldPct = blendedYield();

  const series = portfolioSeries[range];
  const last = series[series.length - 1].value;
  const first = series[0].value;
  const seriesDelta = ((last - first) / first) * 100;

  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Overview · May 2026</div>
          <h1 className="h-title">
            Welcome back, <span className="accent">Daniel.</span>
          </h1>
          <div className="h-sub">Your portfolio is up {gainPct.toFixed(1)}% since you started investing.</div>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate('opportunities')}>
          New investment
          <span className="arrow"><I.arrowUpRight width={14} height={14} strokeWidth={2.4} /></span>
        </button>
      </div>

      {/* KPI grid */}
      <div className="ta-kpi-grid">
        <div className="ta-kpi is-hero">
          <div className="ta-kpi-label"><I.briefcase width={13} height={13} className="ico" /> Total portfolio</div>
          <div className="ta-kpi-value">{formatCurrency(totalValue)}<span className="unit">USD</span></div>
          <div className="ta-kpi-meta">
            <span className="ta-delta is-pos">+{gainPct.toFixed(2)}%</span>
            <span>vs. invested</span>
          </div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.coins width={13} height={13} className="ico" /> Total invested</div>
          <div className="ta-kpi-value">{formatCurrency(invested)}</div>
          <div className="ta-kpi-meta">Across {investments.length} assets</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.spark width={13} height={13} className="ico" /> Monthly income</div>
          <div className="ta-kpi-value">{formatCurrency(monthly)}</div>
          <div className="ta-kpi-meta">
            <span className="ta-delta is-pos">+3.2%</span>
            <span>vs. last month</span>
          </div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.gauge width={13} height={13} className="ico" /> Estimated yield</div>
          <div className="ta-kpi-value">{yieldPct.toFixed(2)}<span className="unit">% APY</span></div>
          <div className="ta-kpi-meta">
            <I.calendar width={12} height={12} />
            <span>Next payout · {shortDate(investments[0].nextPayout)}</span>
          </div>
        </div>
      </div>

      {/* Chart card */}
      <div className="ta-card ta-chart-card">
        <div className="ta-chart-head">
          <div className="left">
            <div className="label">Portfolio value</div>
            <div className="value">{formatCurrency(last)}</div>
            <div className="meta">
              <span className={`ta-delta ${seriesDelta >= 0 ? 'is-pos' : 'is-neg'}`}>
                {seriesDelta >= 0 ? '+' : ''}{seriesDelta.toFixed(2)}%
              </span>
              <span>over {range === 'ALL' ? 'all time' : range.toLowerCase()}</span>
            </div>
          </div>
          <div className="ta-range" role="tablist">
            {(['1M', '6M', '1Y', 'ALL'] as Range[]).map((r) => (
              <button key={r} className={r === range ? 'is-active' : ''} onClick={() => setRange(r)}>
                {r}
              </button>
            ))}
          </div>
        </div>
        <SparkLine data={series} format={(v) => formatCurrency(v)} />
      </div>

      {/* Investments + opportunities row */}
      <div className="ta-row-2">
        <div className="ta-card">
          <div className="ta-card-head">
            <h3>My investments</h3>
            <button className="ta-pill" onClick={() => onNavigate('investments')}>
              View all <I.chev width={12} height={12} />
            </button>
          </div>
          <div className="ta-inv-list">
            {investments.slice(0, 4).map((inv) => (
              <div key={inv.id} className="ta-inv-row" onClick={() => onSelectInvestment(inv.id)} role="button" tabIndex={0}>
                <div className="ta-inv-img" style={{ backgroundImage: `url(${inv.img})` }} />
                <div className="ta-inv-name">
                  <div className="n">{inv.name}</div>
                  <div className="l">
                    <span className={`ta-status is-${inv.status}`}><span className="dot" /> {statusLabel[inv.status]}</span>
                    <span>· {inv.loc}</span>
                  </div>
                </div>
                <div className="ta-inv-cell">
                  <div className="k">Value</div>
                  <div className="v">{formatCurrency(inv.currentValue)}</div>
                </div>
                <div className="ta-inv-cell">
                  <div className="k">Monthly</div>
                  <div className="v">{formatCurrency(inv.monthlyIncome)}</div>
                </div>
                <div className="ta-inv-cell">
                  <div className="k">Ownership</div>
                  <div className="v">{inv.ownership.toFixed(2)}%</div>
                  <div className="v-sub">Next · {shortDate(inv.nextPayout)}</div>
                </div>
                <div className="ta-chev"><I.chev /></div>
              </div>
            ))}
          </div>
        </div>

        {/* Income breakdown */}
        <div className="ta-stack">
          <div className="ta-card">
            <div className="ta-card-head"><h3>This month</h3><span className="caption">Income breakdown</span></div>
            <div className="ta-kpi-value" style={{ marginBottom: 18 }}>
              {formatCurrency(monthly)}<span className="unit">earned</span>
            </div>
            <div className="ta-breakdown">
              <div className="ta-breakdown-bar">
                <span className="lbl">Real estate</span>
                <div className="track"><div className="fill" style={{ width: '88%' }} /></div>
                <span className="pct">88%</span>
              </div>
              <div className="ta-breakdown-bar tone-2">
                <span className="lbl">Fixed income</span>
                <div className="track"><div className="fill" style={{ width: '12%' }} /></div>
                <span className="pct">12%</span>
              </div>
              <div className="ta-breakdown-bar tone-3">
                <span className="lbl">Other</span>
                <div className="track"><div className="fill" style={{ width: '0%' }} /></div>
                <span className="pct">0%</span>
              </div>
            </div>
          </div>

          <div className="ta-card">
            <div className="ta-card-head">
              <h3>Next payout</h3>
              <span className="caption">May 15</span>
            </div>
            <div className="ta-kpi-value">{formatCurrency(monthly)}</div>
            <div className="ta-kpi-meta" style={{ marginTop: 14 }}>
              Distributed via smart contract — direct to your wallet.
            </div>
            <button className="btn btn-secondary btn-sm" style={{ marginTop: 18 }}
                    onClick={() => onNavigate('income')}>
              View income statement <I.chev width={14} height={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Opportunities */}
      <div style={{ marginTop: 32 }}>
        <div className="ta-card-head">
          <h3 className="ta-h2">Opportunities <span className="accent">for you.</span></h3>
          <button className="ta-pill" onClick={() => onNavigate('opportunities')}>
            See all <I.chev width={12} height={12} />
          </button>
        </div>
        <div className="ta-opp-grid">
          {opportunities.map((o) => (
            <div key={o.id} className="ta-opp">
              <div className="ta-opp-img" style={{ backgroundImage: `url(${o.img})` }}>
                <div className={`ta-status ${o.fundedPct < 100 ? 'is-funding' : 'is-active'}`}>
                  <span className="dot" />
                  {o.fundedPct < 100 ? 'Funding' : 'Active'}
                </div>
                <div className="yield-badge">
                  <div className="y">{o.apy.toFixed(1)}%</div>
                  <div className="yl">Est. APY</div>
                </div>
              </div>
              <div className="ta-opp-body">
                <div>
                  <div className="ta-opp-name">{o.name}</div>
                  <div className="ta-opp-loc"><I.pin width={12} height={12} /> {o.loc}</div>
                </div>
                <div>
                  <div className="ta-progress-row">
                    <span>Funded <b>{o.fundedPct}%</b></span>
                    <span>Min. <b>${o.minInvestment}</b></span>
                  </div>
                  <div className="ta-progress"><div className="fill" style={{ width: `${o.fundedPct}%` }} /></div>
                </div>
                <button className="btn btn-primary btn-sm ta-opp-cta">
                  Invest now
                  <span className="arrow"><I.arrowUpRight width={14} height={14} strokeWidth={2.4} /></span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
