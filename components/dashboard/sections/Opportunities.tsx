'use client';

import { I } from '../icons';
import { opportunities } from '../data';

export function Opportunities() {
  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Now funding</div>
          <h1 className="h-title">Investment <span className="accent">opportunities.</span></h1>
          <div className="h-sub">Curated assets — vetted, structured, monthly-yielding. Minimum from $100.</div>
        </div>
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
              <div className="ta-opp-meta">
                <div>
                  <div className="k">Type</div>
                  <div className="v" style={{ fontSize: 14 }}>{o.type}</div>
                </div>
                <div>
                  <div className="k">Minimum</div>
                  <div className="v">${o.minInvestment}</div>
                </div>
              </div>
              <div>
                <div className="ta-progress-row">
                  <span>Funded <b>{o.fundedPct}%</b></span>
                  <span>{100 - o.fundedPct}% available</span>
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
    </>
  );
}
