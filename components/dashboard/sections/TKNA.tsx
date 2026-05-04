'use client';

import { useState } from 'react';
import { I } from '../icons';
import { SparkLine } from '../SparkLine';
import { navSeries, formatCurrency } from '../data';

const TOTAL_SUPPLY = 21_000_000;
const CIRCULATING = 4_820_000;
const NAV_PER_TOKEN = navSeries[navSeries.length - 1].value;
const INCOME_PER_TOKEN = 0.0094; // monthly USD per token

export function TKNA() {
  const [amount, setAmount] = useState<string>('500');
  const userTokens = 1850;
  const userValue = userTokens * NAV_PER_TOKEN;
  const userMonthly = userTokens * INCOME_PER_TOKEN;

  const num = parseFloat(amount.replace(/[^\d.]/g, '')) || 0;
  const tokensReceived = num / NAV_PER_TOKEN;
  const estIncome = tokensReceived * INCOME_PER_TOKEN;

  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Asset-backed digital security</div>
          <h1 className="h-title">TokenAsset <span className="accent">Token (TKNA).</span></h1>
          <div className="h-sub">A diversified, asset-backed instrument tracking the entire TokenAsset portfolio. Priced by NAV, paid monthly.</div>
        </div>
      </div>

      {/* Hero */}
      <div className="ta-tkna-hero">
        <div className="ta-tkna-id">
          <div className="ta-tkna-tag">Asset-backed digital security</div>
          <h2 className="ta-tkna-name">TKNA<span className="accent"> · Token</span></h2>
          <p className="ta-tkna-sub">
            Each token represents a fractional, redeemable claim on the underlying portfolio of real-estate
            and fixed-income assets held by the TokenAsset structure.
          </p>
          <div className="ta-tkna-stats">
            <div>
              <div className="k">NAV per token</div>
              <div className="v">${NAV_PER_TOKEN.toFixed(4)}</div>
            </div>
            <div>
              <div className="k">Income per token / mo</div>
              <div className="v">${INCOME_PER_TOKEN.toFixed(4)}</div>
            </div>
            <div>
              <div className="k">Circulating supply</div>
              <div className="v">{CIRCULATING.toLocaleString()}</div>
            </div>
            <div>
              <div className="k">Total supply</div>
              <div className="v">{TOTAL_SUPPLY.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div className="ta-invest-panel">
          <h3>Invest in TKNA</h3>
          <p className="sub">Priced at NAV. No spreads, no order books.</p>
          <div className="ta-input-group" style={{ marginBottom: 18 }}>
            <span className="prefix">$</span>
            <input
              className="ta-input"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))}
              placeholder="500"
              inputMode="decimal"
            />
          </div>
          <div className="ta-invest-row">
            <span>Tokens received</span>
            <span className="v">{tokensReceived.toFixed(2)} TKNA</span>
          </div>
          <div className="ta-invest-row">
            <span>NAV price</span>
            <span className="v">${NAV_PER_TOKEN.toFixed(4)}</span>
          </div>
          <div className="ta-invest-row">
            <span>Estimated monthly income</span>
            <span className="v">{formatCurrency(estIncome)}</span>
          </div>
          <button className="btn btn-primary" style={{ marginTop: 22, justifyContent: 'center' }}>
            Invest in TKNA
            <span className="arrow"><I.arrowUpRight width={14} height={14} strokeWidth={2.4} /></span>
          </button>
          <div className="ta-kpi-meta" style={{ marginTop: 12, justifyContent: 'center' }}>
            <I.shield width={12} height={12} /> <span>Backed by audited reserves</span>
          </div>
        </div>
      </div>

      {/* User holdings + NAV chart */}
      <div className="ta-row-2-equal">
        <div className="ta-card">
          <div className="ta-card-head"><h3>My TKNA holdings</h3></div>
          <div className="ta-kpi-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 0 }}>
            <div className="ta-kpi" style={{ background: 'transparent', border: 'none', padding: 0 }}>
              <div className="ta-kpi-label">Tokens</div>
              <div className="ta-kpi-value">{userTokens.toLocaleString()}<span className="unit">TKNA</span></div>
            </div>
            <div className="ta-kpi" style={{ background: 'transparent', border: 'none', padding: 0 }}>
              <div className="ta-kpi-label">Value</div>
              <div className="ta-kpi-value">{formatCurrency(userValue)}</div>
            </div>
            <div className="ta-kpi" style={{ background: 'transparent', border: 'none', padding: 0 }}>
              <div className="ta-kpi-label">Monthly income</div>
              <div className="ta-kpi-value">{formatCurrency(userMonthly)}</div>
            </div>
            <div className="ta-kpi" style={{ background: 'transparent', border: 'none', padding: 0 }}>
              <div className="ta-kpi-label">Share of float</div>
              <div className="ta-kpi-value">{((userTokens / CIRCULATING) * 100).toFixed(3)}<span className="unit">%</span></div>
            </div>
          </div>
        </div>

        <div className="ta-card">
          <div className="ta-chart-head">
            <div className="left">
              <div className="label">NAV per token</div>
              <div className="value">${NAV_PER_TOKEN.toFixed(4)}</div>
              <div className="meta">
                <span className="ta-delta is-pos">
                  +{(((NAV_PER_TOKEN - navSeries[0].value) / navSeries[0].value) * 100).toFixed(2)}%
                </span>
                <span>over 7 months</span>
              </div>
            </div>
          </div>
          <SparkLine data={navSeries} format={(v) => `$${v.toFixed(4)}`} height={220} />
        </div>
      </div>

      <div className="ta-card" style={{ marginTop: 24 }}>
        <div className="ta-card-head">
          <h3>How NAV is determined</h3>
          <span className="caption">No speculative pricing</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
          {[
            { n: '01', t: 'Asset valuation', d: 'Independent appraisers value each property quarterly. Fixed-income notes are marked at amortized cost.' },
            { n: '02', t: 'Liabilities & cash', d: 'Outstanding debt, expenses owed and undistributed cash are netted from total assets.' },
            { n: '03', t: 'NAV per token', d: 'Net asset value is divided by tokens in circulation. Updated daily on-chain via oracle.' },
          ].map((s) => (
            <div key={s.n}>
              <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--amber)', fontSize: 13, marginBottom: 6 }}>{s.n}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, color: '#fff', marginBottom: 6, fontVariationSettings: '"opsz" 144' }}>{s.t}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
