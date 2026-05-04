'use client';

import { useState } from 'react';
import { I } from '../icons';

export function Settings() {
  const [notifs, setNotifs] = useState({ payouts: true, opportunities: true, marketing: false, price: false });
  const [twofa, setTwofa] = useState(true);

  return (
    <>
      <div className="ta-page-head">
        <div>
          <div className="ta-eyebrow">Account</div>
          <h1 className="h-title">Your <span className="accent">settings.</span></h1>
          <div className="h-sub">Profile, security and preferences.</div>
        </div>
      </div>

      <div className="ta-row-2">
        <div className="ta-stack">
          <div className="ta-card">
            <div className="ta-card-head"><h3>Profile</h3><span className="caption">Verified</span></div>
            <div className="ta-stack-12">
              <Field label="Full name" value="Daniel Saavedra" />
              <Field label="Email" value="daniel@example.com" />
              <Field label="Country of residence" value="Peru" />
              <Field label="Investor classification" value="Retail · KYC verified" />
              <Field label="Member since" value="August 2024" />
            </div>
          </div>

          <div className="ta-card">
            <div className="ta-card-head"><h3>Security</h3></div>
            <div className="ta-stack-12">
              <ToggleRow
                title="Two-factor authentication"
                desc="Required for withdrawals and contract changes."
                on={twofa}
                onChange={setTwofa}
              />
              <Field label="Recovery email" value="recovery@example.com" />
              <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                Change password
              </button>
            </div>
          </div>
        </div>

        <div className="ta-stack">
          <div className="ta-card">
            <div className="ta-card-head"><h3>Notifications</h3></div>
            <div className="ta-stack-12">
              <ToggleRow
                title="Monthly payout alerts"
                desc="Get notified when distributions arrive."
                on={notifs.payouts}
                onChange={(v) => setNotifs({ ...notifs, payouts: v })}
              />
              <ToggleRow
                title="New opportunities"
                desc="Be the first to see new properties."
                on={notifs.opportunities}
                onChange={(v) => setNotifs({ ...notifs, opportunities: v })}
              />
              <ToggleRow
                title="Price & NAV updates"
                desc="Daily summary of portfolio changes."
                on={notifs.price}
                onChange={(v) => setNotifs({ ...notifs, price: v })}
              />
              <ToggleRow
                title="Product news"
                desc="Occasional updates from TokenAsset."
                on={notifs.marketing}
                onChange={(v) => setNotifs({ ...notifs, marketing: v })}
              />
            </div>
          </div>

          <div className="ta-card">
            <div className="ta-card-head"><h3>Connected wallet</h3></div>
            <div className="ta-meta-row">
              <div className="k">Address</div>
              <div className="v">0x84F2…9c7B</div>
            </div>
            <div className="ta-meta-row" style={{ marginTop: 12 }}>
              <div className="k">Network</div>
              <div className="v normal">Polygon</div>
            </div>
            <button className="btn btn-secondary btn-sm" style={{ marginTop: 16 }}>
              Manage wallet <I.chev width={14} height={14} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="ta-meta-row">
      <div className="k">{label}</div>
      <div className="v normal">{value}</div>
    </div>
  );
}

function ToggleRow({ title, desc, on, onChange }: { title: string; desc: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: '4px 0' }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 15.5, color: '#fff', fontVariationSettings: '"opsz" 144' }}>{title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{desc}</div>
      </div>
      <button
        role="switch"
        aria-checked={on}
        onClick={() => onChange(!on)}
        style={{
          width: 42, height: 24, borderRadius: 999,
          background: on ? 'var(--amber)' : 'rgba(255,255,255,0.10)',
          position: 'relative', flexShrink: 0,
          transition: 'background .2s',
        }}
      >
        <span style={{
          position: 'absolute', top: 3, left: on ? 21 : 3,
          width: 18, height: 18, borderRadius: '50%',
          background: on ? '#fff' : 'rgba(255,255,255,0.7)',
          transition: 'left .2s',
        }} />
      </button>
    </div>
  );
}
