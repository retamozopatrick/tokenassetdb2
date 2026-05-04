'use client';

import { useState } from 'react';
import { I } from '../icons';
import { transactions, formatCurrency, formatDate, type TxType } from '../data';

const typeConfig: Record<TxType, { label: string; ico: keyof typeof I }> = {
  buy: { label: 'Token purchase', ico: 'arrowDownRight' },
  distribution: { label: 'Distribution · paid via smart contract', ico: 'spark' },
  withdraw: { label: 'Withdrawal', ico: 'arrowUpRight' },
  deposit: { label: 'Deposit', ico: 'wallet' },
};

export function Wallet() {
  const [open, setOpen] = useState(false);
  const recent = transactions.slice(0, 5);

  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Wallet</div>
          <h1 className="h-title">Your <span className="accent">wallet.</span></h1>
          <div className="h-sub">Self-custody, secured by blockchain. Distributions arrive directly here.</div>
        </div>
      </div>

      {/* Wallet status */}
      <div className="ta-wallet-card" style={{ marginBottom: 22 }}>
        <div className="ta-wallet-icon"><I.wallet width={22} height={22} /></div>
        <div>
          <div className="label"><span className="dot" /> Wallet connected</div>
          <div className="addr">0x84F2…9c7B</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
            Network · Polygon · Updated 2 min ago
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="ta-icon-btn" title="Copy address"><I.copy /></button>
          <button className="ta-icon-btn" title="View on explorer"><I.link /></button>
        </div>
      </div>

      {/* Token balances */}
      <div className="ta-row-2" style={{ marginBottom: 22 }}>
        <div className="ta-card">
          <div className="ta-card-head"><h3>Token balances</h3><span className="caption">All assets</span></div>
          <div className="ta-stack-12">
            {[
              { ticker: 'TKNA', name: 'TokenAsset Token', amt: '1,850.00', usd: 2061 },
              { ticker: 'SLV-2807', name: 'Salaverry 2807', amt: '482', usd: 4820 },
              { ticker: 'ELRC-MIR', name: 'El Recuerdo Apt.', amt: '321', usd: 3210 },
              { ticker: 'PNRM-LFT', name: 'Panorama Loft', amt: '215', usd: 2150 },
              { ticker: 'PSN-26', name: 'Pacific Note 26', amt: '150', usd: 1500 },
              { ticker: 'USDC',  name: 'USD Coin (idle)',   amt: '420.00', usd: 420 },
            ].map((b) => (
              <div key={b.ticker} className="ta-income-row">
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: '#fff', fontVariationSettings: '"opsz" 144' }}>{b.ticker}</div>
                  <div className="src">{b.name}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="amt">{b.amt}</div>
                  <div className="src">{formatCurrency(b.usd)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ta-stack">
          <div className="ta-card">
            <div className="ta-card-head"><h3>Recent activity</h3></div>
            <div className="ta-stack-12">
              {recent.map((t) => {
                const cfg = typeConfig[t.type];
                const Ico = I[cfg.ico];
                return (
                  <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px dashed var(--hairline)' }}>
                    <div className={`ta-tx-type is-${t.type}`}>
                      <div className="ico"><Ico width={14} height={14} /></div>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, color: '#fff', fontWeight: 600 }}>{cfg.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.asset} · {formatDate(t.date)}</div>
                    </div>
                    <div className={`ta-tx-amt ${t.amount > 0 ? 'is-pos' : 'is-neg'}`} style={{ fontSize: 14 }}>
                      {formatCurrency(t.amount, { sign: true })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Smart contract collapsible */}
      <div className="ta-collapse">
        <button className="ta-collapse-head" onClick={() => setOpen((v) => !v)}>
          <div>
            <h4>Smart contract details</h4>
            <div className="sub">For investors who want the technical record.</div>
          </div>
          <div style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform .25s' }}>
            <I.chev />
          </div>
        </button>
        {open && (
          <div className="ta-collapse-body">
            <div className="ta-meta-row">
              <div className="k">Contract address</div>
              <div className="v">0x71F2c1a8E94aB7Ee1b3cD7F18a5c6E18B98C9c7B</div>
            </div>
            <div className="ta-meta-row">
              <div className="k">Network</div>
              <div className="v normal">Polygon (Mainnet)</div>
            </div>
            <div className="ta-meta-row">
              <div className="k">Token standard</div>
              <div className="v normal">ERC-3643 · Permissioned security token</div>
            </div>
            <div className="ta-meta-row">
              <div className="k">Verified</div>
              <div className="v normal">
                <span className="ta-status is-active"><span className="dot" /> Audited & verified</span>
              </div>
            </div>
            <div className="ta-meta-row">
              <div className="k">Compliance</div>
              <div className="v normal">Whitelist-gated · KYC required for transfers</div>
            </div>
          </div>
        )}
      </div>

      {/* Trust layer */}
      <div style={{ marginTop: 32 }}>
        <h3 className="ta-h2">Why this is <span className="accent">safe.</span></h3>
        <div className="ta-trust-grid">
          {[
            { ico: I.building, t: 'Asset-backed', d: 'Every token is backed by a real, audited, registered asset.' },
            { ico: I.scale,    t: 'Legal structure verified', d: 'Each property is held in a regulated SPV with legal counsel.' },
            { ico: I.badge,    t: 'KYC verified', d: 'All investors complete identity verification before holding.' },
            { ico: I.spark,    t: 'Monthly distributions', d: 'Net rental income paid on the 15th — automatically.' },
            { ico: I.shield,   t: 'Blockchain secured', d: 'On-chain records of ownership, transfers and payouts.' },
          ].map((tr, i) => (
            <div key={i} className="ta-trust">
              <div className="ico"><tr.ico width={18} height={18} /></div>
              <div className="ttl">{tr.t}</div>
              <div className="desc">{tr.d}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
