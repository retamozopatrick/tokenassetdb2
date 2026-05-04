'use client';

import { I } from '../icons';
import { investments } from '../data';

export function Documents() {
  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Library</div>
          <h1 className="h-title">Your <span className="accent">documents.</span></h1>
          <div className="h-sub">Legal, financial and tax records — every report ever issued for your holdings.</div>
        </div>
      </div>

      <div className="ta-row-2">
        <div className="ta-stack">
          {investments.map((inv) => (
            <div key={inv.id} className="ta-card">
              <div className="ta-card-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, backgroundImage: `url(${inv.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <h3 style={{ margin: 0 }}>{inv.name}</h3>
                </div>
                <span className="caption">{inv.loc}</span>
              </div>
              <div className="ta-doc-list">
                {[
                  { ico: I.shield, ttl: 'SPV legal structure', sub: 'Articles of incorporation · 2.4 MB · PDF' },
                  { ico: I.scale,  ttl: 'Token offering memorandum', sub: '4.1 MB · PDF' },
                  { ico: I.doc,    ttl: 'Independent valuation report', sub: 'Updated Mar 2026 · 1.8 MB · PDF' },
                  { ico: I.list,   ttl: 'Q1 2026 financial report', sub: '920 KB · PDF' },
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
          ))}
        </div>

        <div className="ta-stack">
          <div className="ta-card">
            <div className="ta-card-head"><h3>Tax records</h3></div>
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
                  <div className="sub">Per-jurisdiction · 180 KB · PDF</div>
                </div>
                <I.download width={16} height={16} />
              </a>
              <a className="ta-doc">
                <div className="ta-doc-icon"><I.doc width={18} height={18} /></div>
                <div className="ta-doc-meta">
                  <div className="ttl">2024 Annual income summary</div>
                  <div className="sub">300 KB · PDF</div>
                </div>
                <I.download width={16} height={16} />
              </a>
            </div>
          </div>

          <div className="ta-card">
            <div className="ta-card-head"><h3>Account</h3></div>
            <div className="ta-doc-list">
              <a className="ta-doc">
                <div className="ta-doc-icon"><I.badge width={18} height={18} /></div>
                <div className="ta-doc-meta">
                  <div className="ttl">KYC verification certificate</div>
                  <div className="sub">Issued Aug 2024 · 240 KB · PDF</div>
                </div>
                <I.download width={16} height={16} />
              </a>
              <a className="ta-doc">
                <div className="ta-doc-icon"><I.scale width={18} height={18} /></div>
                <div className="ta-doc-meta">
                  <div className="ttl">Investor agreement (master)</div>
                  <div className="sub">Signed Aug 2024 · 1.2 MB · PDF</div>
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
