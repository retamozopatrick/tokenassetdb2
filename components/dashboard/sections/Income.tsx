'use client';

import { I } from '../icons';
import { SparkLine } from '../SparkLine';
import {
  incomeStatements,
  totalMonthlyIncome,
  formatCurrency,
} from '../data';

export function Income() {
  const last6 = incomeStatements.slice().reverse();
  const series = last6.map((m) => ({ date: m.month.split(' ')[0].slice(0, 3), value: m.total }));
  const total6m = last6.reduce((s, m) => s + m.total, 0);
  const lifetime = total6m * 2.6; // illustrative

  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Income</div>
          <h1 className="h-title">Earnings, <span className="accent">paid monthly.</span></h1>
          <div className="h-sub">Distributions are calculated and paid via smart contract on the 15th of each month.</div>
        </div>
        <button className="btn btn-secondary btn-sm">
          Download statement <I.download width={14} height={14} />
        </button>
      </div>

      <div className="ta-kpi-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <div className="ta-kpi is-hero">
          <div className="ta-kpi-label"><I.spark width={13} height={13} className="ico" /> This month</div>
          <div className="ta-kpi-value">{formatCurrency(totalMonthlyIncome())}</div>
          <div className="ta-kpi-meta">
            <span className="ta-delta is-pos">+3.2%</span><span>vs. April</span>
          </div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.calendar width={13} height={13} className="ico" /> Last 6 months</div>
          <div className="ta-kpi-value">{formatCurrency(total6m)}</div>
          <div className="ta-kpi-meta">Compounded into your portfolio</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.coins width={13} height={13} className="ico" /> Lifetime earned</div>
          <div className="ta-kpi-value">{formatCurrency(lifetime, { decimals: 0 })}</div>
          <div className="ta-kpi-meta">Since first investment · Aug 2024</div>
        </div>
      </div>

      <div className="ta-card ta-chart-card">
        <div className="ta-chart-head">
          <div className="left">
            <div className="label">Monthly income trend</div>
            <div className="value">{formatCurrency(totalMonthlyIncome())}</div>
            <div className="meta"><span>Last 6 distributions</span></div>
          </div>
        </div>
        <SparkLine data={series} format={(v) => formatCurrency(v)} height={220} />
      </div>

      <div className="ta-row-2">
        <div className="ta-card">
          <div className="ta-card-head"><h3>Monthly statements</h3><span className="caption">Most recent first</span></div>
          <div className="ta-income-stmt">
            {incomeStatements.map((stmt) => (
              <div key={stmt.month} className="ta-income-row">
                <div>
                  <div className="month">{stmt.month}</div>
                  <div className="src">
                    Real estate {formatCurrency(stmt.sources.realEstate)} · Fixed income {formatCurrency(stmt.sources.fixedIncome)}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="amt">{formatCurrency(stmt.total)}</div>
                  <div className="src">Paid via smart contract</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ta-stack">
          <div className="ta-card">
            <div className="ta-card-head"><h3>By asset type</h3></div>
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
            <div className="ta-card-head"><h3>Tax docs</h3><span className="caption">2025</span></div>
            <div className="ta-doc-list">
              <a className="ta-doc">
                <div className="ta-doc-icon"><I.doc width={18} height={18} /></div>
                <div className="ta-doc-meta">
                  <div className="ttl">2025 Annual income summary</div>
                  <div className="sub">Generated Jan 31, 2026 · 320 KB · PDF</div>
                </div>
                <I.download width={16} height={16} />
              </a>
              <a className="ta-doc">
                <div className="ta-doc-icon"><I.doc width={18} height={18} /></div>
                <div className="ta-doc-meta">
                  <div className="ttl">Withholding statement</div>
                  <div className="sub">Per-jurisdiction breakdown · 180 KB · PDF</div>
                </div>
                <I.download width={16} height={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
