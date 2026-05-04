'use client';

import { I } from '../icons';
import { SparkLine } from '../SparkLine';
import { proIncomeSeries, proCostSeries, formatCurrency } from '../data';

export function ProDashboard() {
  const lastIncome = proIncomeSeries[proIncomeSeries.length - 1].value;
  const lastCost = proCostSeries[proCostSeries.length - 1].value;
  const noi = lastIncome - lastCost;

  return (
    <>
      <div className="ta-pro-banner">
        <span className="badge">Pro</span>
        <span>Institutional view · aggregated metrics across the entire TokenAsset structure.</span>
      </div>

      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Institutional</div>
          <h1 className="h-title">Operating <span className="accent">performance.</span></h1>
          <div className="h-sub">Net operating income, occupancy and capital structure across the portfolio.</div>
        </div>
        <button className="btn btn-secondary btn-sm">
          Export full report <I.download width={14} height={14} />
        </button>
      </div>

      {/* KPIs */}
      <div className="ta-kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="ta-kpi is-hero">
          <div className="ta-kpi-label"><I.spark width={13} height={13} className="ico" /> Net operating income</div>
          <div className="ta-kpi-value">{formatCurrency(noi, { decimals: 0 })}</div>
          <div className="ta-kpi-meta"><span className="ta-delta is-pos">+4.4%</span><span>MoM</span></div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.coins width={13} height={13} className="ico" /> Gross income</div>
          <div className="ta-kpi-value">{formatCurrency(lastIncome, { decimals: 0 })}</div>
          <div className="ta-kpi-meta">May 2026</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.briefcase width={13} height={13} className="ico" /> AUM</div>
          <div className="ta-kpi-value">$11.7<span className="unit">M</span></div>
          <div className="ta-kpi-meta">Across 14 assets</div>
        </div>
      </div>

      <div className="ta-kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.gauge width={13} height={13} className="ico" /> Occupancy rate</div>
          <div className="ta-kpi-value">94.2<span className="unit">%</span></div>
          <div className="ta-kpi-meta">Stabilized assets only</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.scale width={13} height={13} className="ico" /> Operating costs</div>
          <div className="ta-kpi-value">{formatCurrency(lastCost, { decimals: 0 })}</div>
          <div className="ta-kpi-meta">{((lastCost / lastIncome) * 100).toFixed(1)}% of gross income</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.bond width={13} height={13} className="ico" /> Debt load</div>
          <div className="ta-kpi-value">28.4<span className="unit">% LTV</span></div>
          <div className="ta-kpi-meta">Senior notes · 5.8% blended</div>
        </div>
      </div>

      {/* Charts */}
      <div className="ta-row-2-equal">
        <div className="ta-card">
          <div className="ta-chart-head">
            <div className="left">
              <div className="label">Gross income · monthly</div>
              <div className="value">{formatCurrency(lastIncome, { decimals: 0 })}</div>
              <div className="meta"><span className="ta-delta is-pos">+18.8%</span><span>over 6 months</span></div>
            </div>
          </div>
          <SparkLine data={proIncomeSeries} format={(v) => formatCurrency(v, { decimals: 0 })} height={220} />
        </div>
        <div className="ta-card">
          <div className="ta-chart-head">
            <div className="left">
              <div className="label">Operating costs · monthly</div>
              <div className="value">{formatCurrency(lastCost, { decimals: 0 })}</div>
              <div className="meta"><span className="ta-delta is-neutral">+12.0%</span><span>vs. inflation 4.1%</span></div>
            </div>
          </div>
          <SparkLine data={proCostSeries} format={(v) => formatCurrency(v, { decimals: 0 })}
                     color="#6c8aff" fillFrom="rgba(108,138,255,0.32)" fillTo="rgba(108,138,255,0)" height={220} />
        </div>
      </div>

      <div className="ta-row-2-equal" style={{ marginTop: 24 }}>
        <div className="ta-card">
          <div className="ta-card-head"><h3>Income breakdown</h3></div>
          <div className="ta-breakdown">
            <div className="ta-breakdown-bar">
              <span className="lbl">Rental income</span>
              <div className="track"><div className="fill" style={{ width: '78%' }} /></div>
              <span className="pct">78%</span>
            </div>
            <div className="ta-breakdown-bar tone-2">
              <span className="lbl">Fixed-income coupons</span>
              <div className="track"><div className="fill" style={{ width: '14%' }} /></div>
              <span className="pct">14%</span>
            </div>
            <div className="ta-breakdown-bar tone-3">
              <span className="lbl">Other</span>
              <div className="track"><div className="fill" style={{ width: '8%' }} /></div>
              <span className="pct">8%</span>
            </div>
          </div>
        </div>

        <div className="ta-card">
          <div className="ta-card-head"><h3>Cost structure</h3></div>
          <div className="ta-breakdown">
            <div className="ta-breakdown-bar">
              <span className="lbl">Property mgmt</span>
              <div className="track"><div className="fill" style={{ width: '46%' }} /></div>
              <span className="pct">46%</span>
            </div>
            <div className="ta-breakdown-bar tone-2">
              <span className="lbl">Maintenance</span>
              <div className="track"><div className="fill" style={{ width: '28%' }} /></div>
              <span className="pct">28%</span>
            </div>
            <div className="ta-breakdown-bar tone-3">
              <span className="lbl">Taxes & insurance</span>
              <div className="track"><div className="fill" style={{ width: '26%' }} /></div>
              <span className="pct">26%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="ta-card" style={{ marginTop: 24 }}>
        <div className="ta-card-head"><h3>Distribution history</h3><span className="caption">Aggregate paid to all token holders</span></div>
        <table className="ta-table">
          <thead>
            <tr>
              <th>Period</th>
              <th>Gross income</th>
              <th>Operating costs</th>
              <th>NOI</th>
              <th style={{ textAlign: 'right' }}>Distributed</th>
            </tr>
          </thead>
          <tbody>
            {proIncomeSeries.slice().reverse().map((m, i) => {
              const cost = proCostSeries[proCostSeries.length - 1 - i].value;
              const n = m.value - cost;
              return (
                <tr key={m.date}>
                  <td data-label="Period">{m.date} 2026</td>
                  <td data-label="Gross">{formatCurrency(m.value, { decimals: 0 })}</td>
                  <td data-label="Costs">{formatCurrency(cost, { decimals: 0 })}</td>
                  <td data-label="NOI">{formatCurrency(n, { decimals: 0 })}</td>
                  <td data-label="Distributed" style={{ textAlign: 'right' }}>
                    <div className="ta-tx-amt is-pos">{formatCurrency(n * 0.92, { decimals: 0, sign: true })}</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
