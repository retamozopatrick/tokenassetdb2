'use client';

import { useState } from 'react';
import { I } from '../icons';
import { p2pBuying, p2pSelling, formatCurrency } from '../data';

const NAV_REF = 1.114;

export function SecondaryMarket() {
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [tokens, setTokens] = useState('100');
  const [price, setPrice] = useState(NAV_REF.toFixed(4));
  const [showMatch, setShowMatch] = useState(false);

  const totalBuying = p2pBuying.reduce((s, r) => s + r.tokens, 0);
  const totalSelling = p2pSelling.reduce((s, r) => s + r.tokens, 0);

  const numTokens = parseFloat(tokens) || 0;
  const numPrice = parseFloat(price) || 0;
  const total = numTokens * numPrice;

  function onSubmit() {
    setShowMatch(true);
    setTimeout(() => setShowMatch(false), 8000);
  }

  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Secondary market · P2P</div>
          <h1 className="h-title">Investor-to-investor <span className="accent">liquidity.</span></h1>
          <div className="h-sub">Express interest at the price you choose. We match you with another investor — no order books, no spreads.</div>
        </div>
      </div>

      <div className="ta-disclaim">
        <div className="ico"><I.info width={16} height={16} /></div>
        <div>
          TokenAsset facilitates peer-to-peer matching between investors. All transactions are subject to compliance review and approval.
          The reference price is based on Net Asset Value, not on speculative trading.
        </div>
      </div>

      {/* Reference + interest summary */}
      <div className="ta-kpi-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <div className="ta-kpi is-hero">
          <div className="ta-kpi-label"><I.scale width={13} height={13} className="ico" /> Reference price (NAV)</div>
          <div className="ta-kpi-value">${NAV_REF.toFixed(4)}</div>
          <div className="ta-kpi-meta">Updated daily · independent oracle</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.trendUp width={13} height={13} className="ico" /> Buying interest</div>
          <div className="ta-kpi-value">{totalBuying.toLocaleString()}<span className="unit">TKNA</span></div>
          <div className="ta-kpi-meta">Across {p2pBuying.length} active requests</div>
        </div>
        <div className="ta-kpi">
          <div className="ta-kpi-label"><I.trendDown width={13} height={13} className="ico" /> Selling interest</div>
          <div className="ta-kpi-value">{totalSelling.toLocaleString()}<span className="unit">TKNA</span></div>
          <div className="ta-kpi-meta">Across {p2pSelling.length} active offers</div>
        </div>
      </div>

      <div className="ta-p2p-grid">
        {/* Form */}
        <div className="ta-card">
          <div className="ta-action-tabs">
            <button className={side === 'buy' ? 'is-active' : ''} onClick={() => setSide('buy')}>
              Buy tokens
            </button>
            <button className={side === 'sell' ? 'is-active' : ''} onClick={() => setSide('sell')}>
              Sell tokens
            </button>
          </div>

          <div className="ta-stack-12">
            <div>
              <div className="ta-kpi-label" style={{ marginBottom: 8 }}>Tokens to {side}</div>
              <div className="ta-input-group">
                <input
                  className="ta-input"
                  value={tokens}
                  onChange={(e) => setTokens(e.target.value.replace(/[^\d.]/g, ''))}
                  placeholder="100"
                  inputMode="decimal"
                />
              </div>
            </div>
            <div>
              <div className="ta-kpi-label" style={{ marginBottom: 8 }}>{side === 'buy' ? 'Preferred' : 'Asking'} price (USD)</div>
              <div className="ta-input-group">
                <span className="prefix">$</span>
                <input
                  className="ta-input"
                  value={price}
                  onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ''))}
                  placeholder={NAV_REF.toFixed(4)}
                  inputMode="decimal"
                />
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
                Reference NAV · ${NAV_REF.toFixed(4)} ·
                {numPrice > 0 && (
                  <> {((numPrice / NAV_REF - 1) * 100 >= 0 ? '+' : '')}
                    {((numPrice / NAV_REF - 1) * 100).toFixed(2)}% vs NAV</>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px dashed var(--hairline)', borderBottom: '1px dashed var(--hairline)' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Total {side === 'buy' ? 'cost' : 'proceeds'}</span>
              <span style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: 18 }}>{formatCurrency(total)}</span>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={onSubmit}>
              Submit {side === 'buy' ? 'request' : 'offer'}
              <span className="arrow"><I.arrowUpRight width={14} height={14} strokeWidth={2.4} /></span>
            </button>

            {showMatch && (
              <div className="ta-match">
                <div className="ta-match-row">
                  <div className="ta-match-icon"><I.check width={18} height={18} /></div>
                  <div>
                    <div className="ttl">Matching investor found</div>
                    <div className="sub">{numTokens} TKNA at ${numPrice.toFixed(4)} · settles in ~2 hours</div>
                  </div>
                </div>
                <div className="ta-match-actions">
                  <button className="btn btn-secondary btn-sm">Decline</button>
                  <button className="btn btn-primary btn-sm">Accept trade</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Aggregated interest */}
        <div className="ta-stack">
          <div className="ta-card">
            <div className="ta-card-head">
              <h3>Buying interest</h3>
              <span className="caption">Aggregated requests</span>
            </div>
            <div className="ta-interest-list">
              {p2pBuying.map((r, i) => (
                <div key={i} className="ta-interest-row">
                  <div className="label">People buying <b>{r.tokens.toLocaleString()}</b> tokens</div>
                  <div className="price">${r.price.toFixed(4)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="ta-card">
            <div className="ta-card-head">
              <h3>Selling interest</h3>
              <span className="caption">Aggregated offers</span>
            </div>
            <div className="ta-interest-list">
              {p2pSelling.map((r, i) => (
                <div key={i} className="ta-interest-row">
                  <div className="label">People selling <b>{r.tokens.toLocaleString()}</b> tokens</div>
                  <div className="price">${r.price.toFixed(4)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
