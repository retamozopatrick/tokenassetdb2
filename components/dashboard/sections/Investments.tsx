'use client';

import { useState } from 'react';
import { I } from '../icons';
import { SparkLine } from '../SparkLine';
import {
  investments,
  detailRentalSeries,
  detailValueSeries,
  formatCurrency,
  formatDate,
  shortDate,
} from '../data';

const statusLabel = {
  funding: 'Funding',
  active: 'Active',
  rented: 'Rented',
} as const;

type Props = {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export function Investments({ selectedId, onSelect }: Props) {
  if (selectedId) {
    return <InvestmentDetail id={selectedId} onBack={() => onSelect(null)} />;
  }

  return <InvestmentsList onSelect={onSelect} />;
}

function InvestmentsList({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Holdings</div>
          <h1 className="h-title">My <span className="accent">investments.</span></h1>
          <div className="h-sub">{investments.length} active assets · {formatCurrency(
            investments.reduce((s, i) => s + i.currentValue, 0)
          )} total value</div>
        </div>
      </div>

      <div className="ta-card">
        <div className="ta-inv-list">
          {investments.map((inv) => (
            <div key={inv.id} className="ta-inv-row" onClick={() => onSelect(inv.id)} role="button" tabIndex={0}>
              <div className="ta-inv-img" style={{ backgroundImage: `url(${inv.img})` }} />
              <div className="ta-inv-name">
                <div className="n">{inv.name}</div>
                <div className="l">
                  <span className={`ta-status is-${inv.status}`}>
                    <span className="dot" /> {statusLabel[inv.status]}
                  </span>
                  <span>· {inv.loc}</span>
                </div>
              </div>
              <div className="ta-inv-cell">
                <div className="k">Current value</div>
                <div className="v">{formatCurrency(inv.currentValue)}</div>
              </div>
              <div className="ta-inv-cell">
                <div className="k">Monthly income</div>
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
    </>
  );
}

function InvestmentDetail({ id, onBack }: { id: string; onBack: () => void }) {
  const inv = investments.find((i) => i.id === id);
  if (!inv) return null;

  const gain = inv.currentValue - inv.purchasePrice;
  const gainPct = (gain / inv.purchasePrice) * 100;

  return (
    <>
      <button className="ta-back" onClick={onBack}>
        <I.arrowLeft width={14} height={14} /> Back to investments
      </button>

      <div className="ta-detail-hero" style={{ backgroundImage: `url(${inv.img})` }}>
        <div className="ta-detail-hero-meta">
          <div>
            <span className={`ta-status is-${inv.status}`}>
              <span className="dot" /> {statusLabel[inv.status]}
            </span>
            <h1>{inv.name}</h1>
            <div className="loc"><I.pin width={14} height={14} /> {inv.loc}</div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary btn-sm">
              Documents <I.doc width={14} height={14} />
            </button>
            <button className="btn btn-primary btn-sm">
              Top up
              <span className="arrow"><I.arrowUpRight width={14} height={14} strokeWidth={2.4} /></span>
            </button>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="ta-kpi-grid">
        <div className="ta-kpi is-hero">
          <div className="ta-kpi-label"><I.briefcase width={13} height={13} className="ico" /> Current value</div>
          <div className="ta-kpi-value">{formatCurrency(inv.currentValue)}</div>
          <div className="ta-kpi-meta">
            <span className={`ta-delta ${gainPct >= 0 ? 'is-pos' : 'is-neg'}`}>
              {gainPct >= 0 ? '+' : ''}{gainPct.toFixed(2)}%
            </span>
            <span>{formatCurrency(gain, { sign: true })}</span>
          </div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.spark width={13} height={13} className="ico" /> Monthly income</div>
          <div className="ta-kpi-value">{formatCurrency(inv.monthlyIncome)}</div>
          <div className="ta-kpi-meta">From rent · net of expenses</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.gauge width={13} height={13} className="ico" /> Yield (APY)</div>
          <div className="ta-kpi-value">{inv.apy.toFixed(2)}<span className="unit">%</span></div>
          <div className="ta-kpi-meta">Stabilized rental yield</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.coins width={13} height={13} className="ico" /> Tokens owned</div>
          <div className="ta-kpi-value">{inv.tokensOwned}</div>
          <div className="ta-kpi-meta">{inv.ownership.toFixed(2)}% ownership · Next payout {shortDate(inv.nextPayout)}</div>
        </div>
      </div>

      {/* Charts row */}
      <div className="ta-row-2-equal" style={{ marginBottom: 24 }}>
        <div className="ta-card">
          <div className="ta-chart-head">
            <div className="left">
              <div className="label">Rental income</div>
              <div className="value">{formatCurrency(inv.monthlyIncome)}</div>
              <div className="meta"><span className="ta-delta is-pos">+13.8%</span><span>over 6 months</span></div>
            </div>
          </div>
          <SparkLine data={detailRentalSeries} format={(v) => formatCurrency(v)} height={200} />
        </div>
        <div className="ta-card">
          <div className="ta-chart-head">
            <div className="left">
              <div className="label">Asset value</div>
              <div className="value">{formatCurrency(inv.currentValue)}</div>
              <div className="meta"><span className="ta-delta is-pos">+{gainPct.toFixed(1)}%</span><span>since acquisition</span></div>
            </div>
          </div>
          <SparkLine data={detailValueSeries} format={(v) => formatCurrency(v)}
                     color="#6c8aff" fillFrom="rgba(108,138,255,0.32)" fillTo="rgba(108,138,255,0)" height={200} />
        </div>
      </div>

      {/* Financial summary + Timeline */}
      <div className="ta-row-2-equal" style={{ marginBottom: 24 }}>
        <div className="ta-card">
          <div className="ta-card-head"><h3>Financial summary</h3></div>
          <div className="ta-stack-12">
            <div className="ta-meta-row">
              <div className="k">Purchase price</div>
              <div className="v normal">{formatCurrency(inv.purchasePrice)}</div>
            </div>
            <div className="ta-meta-row">
              <div className="k">Current value</div>
              <div className="v normal">{formatCurrency(inv.currentValue)}</div>
            </div>
            <div className="ta-meta-row">
              <div className="k">Net income (6m)</div>
              <div className="v normal">{formatCurrency(inv.netIncome)}</div>
            </div>
            <div className="ta-meta-row">
              <div className="k">Operating expenses</div>
              <div className="v normal">{formatCurrency(inv.expenses)}</div>
            </div>
            <div className="ta-meta-row">
              <div className="k">Total return</div>
              <div className="v normal">
                <span className={`ta-delta ${gainPct >= 0 ? 'is-pos' : 'is-neg'}`}>
                  {formatCurrency(gain + inv.netIncome, { sign: true })}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="ta-card">
          <div className="ta-card-head"><h3>Timeline</h3></div>
          <div className="ta-timeline">
            <div className="ta-timeline-item">
              <div className="date">Aug 12, 2024</div>
              <div className="ttl">Asset acquired</div>
              <div className="desc">Property purchased & registered to TokenAsset SPV.</div>
            </div>
            <div className="ta-timeline-item">
              <div className="date">Sep 04, 2024</div>
              <div className="ttl">Funding round</div>
              <div className="desc">Tokens issued and sold to {inv.status === 'rented' ? '184' : '92'} investors.</div>
            </div>
            <div className="ta-timeline-item">
              <div className="date">Oct 18, 2024</div>
              <div className="ttl">Lease started</div>
              <div className="desc">First tenant occupied · monthly rent established.</div>
            </div>
            <div className="ta-timeline-item">
              <div className="date">Monthly</div>
              <div className="ttl">Distributions</div>
              <div className="desc">Net income paid to token holders via smart contract.</div>
            </div>
            <div className="ta-timeline-item is-future">
              <div className="date">Aug 2027</div>
              <div className="ttl">Liquidity window</div>
              <div className="desc">Optional sale & distribution of net proceeds.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="ta-card">
        <div className="ta-card-head"><h3>Documents</h3><span className="caption">Always available</span></div>
        <div className="ta-doc-list">
          {[
            { ico: I.shield, ttl: 'SPV legal structure', sub: 'Articles of incorporation · 2.4 MB · PDF' },
            { ico: I.scale, ttl: 'Token offering memorandum', sub: 'Securities prospectus · 4.1 MB · PDF' },
            { ico: I.doc,   ttl: 'Independent valuation report', sub: 'CBRE · Updated Mar 2026 · 1.8 MB · PDF' },
            { ico: I.list,  ttl: 'Q1 2026 financial report', sub: 'Income, expenses & distributions · 920 KB · PDF' },
          ].map((d, i) => (
            <a key={i} className="ta-doc">
              <div className="ta-doc-icon"><d.ico width={18} height={18} /></div>
              <div className="ta-doc-meta">
                <div className="ttl">{d.ttl}</div>
                <div className="sub">{d.sub}</div>
              </div>
              <I.download width={16} height={16} />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
