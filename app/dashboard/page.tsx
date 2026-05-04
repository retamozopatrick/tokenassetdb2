'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { I } from '@/components/dashboard/icons';
import { Overview } from '@/components/dashboard/sections/Overview';
import { Investments } from '@/components/dashboard/sections/Investments';
import { Opportunities } from '@/components/dashboard/sections/Opportunities';
import { Income } from '@/components/dashboard/sections/Income';
import { TKNA } from '@/components/dashboard/sections/TKNA';
import { SecondaryMarket } from '@/components/dashboard/sections/SecondaryMarket';
import { Transactions } from '@/components/dashboard/sections/Transactions';
import { Wallet } from '@/components/dashboard/sections/Wallet';
import { Documents } from '@/components/dashboard/sections/Documents';
import { ProDashboard } from '@/components/dashboard/sections/ProDashboard';
import { Settings } from '@/components/dashboard/sections/Settings';

type SectionKey =
  | 'overview' | 'investments' | 'opportunities' | 'income'
  | 'tkna' | 'p2p' | 'transactions' | 'wallet'
  | 'documents' | 'pro' | 'settings';

type NavItem = {
  key: SectionKey;
  label: string;
  ico: keyof typeof I;
  group: 'menu' | 'tools';
};

const NAV: NavItem[] = [
  { key: 'overview',     label: 'Overview',          ico: 'home',      group: 'menu' },
  { key: 'investments',  label: 'My investments',    ico: 'briefcase', group: 'menu' },
  { key: 'opportunities',label: 'Opportunities',     ico: 'spark',     group: 'menu' },
  { key: 'income',       label: 'Income',            ico: 'coins',     group: 'menu' },
  { key: 'tkna',         label: 'TKNA token',        ico: 'badge',     group: 'menu' },
  { key: 'p2p',          label: 'Secondary market',  ico: 'arrows',    group: 'menu' },
  { key: 'transactions', label: 'Transactions',      ico: 'list',      group: 'tools' },
  { key: 'wallet',       label: 'Wallet & blockchain', ico: 'wallet',  group: 'tools' },
  { key: 'documents',    label: 'Documents',         ico: 'doc',       group: 'tools' },
  { key: 'pro',          label: 'Pro dashboard',     ico: 'gauge',     group: 'tools' },
  { key: 'settings',     label: 'Settings',          ico: 'cog',       group: 'tools' },
];

const TITLES: Record<SectionKey, { crumb: string; title: string }> = {
  overview:      { crumb: 'Dashboard',     title: 'Overview' },
  investments:   { crumb: 'Holdings',      title: 'My investments' },
  opportunities: { crumb: 'Marketplace',   title: 'Opportunities' },
  income:        { crumb: 'Earnings',      title: 'Income' },
  tkna:          { crumb: 'Token',         title: 'TKNA' },
  p2p:           { crumb: 'Liquidity',     title: 'Secondary market' },
  transactions:  { crumb: 'Activity',      title: 'Transactions' },
  wallet:        { crumb: 'Blockchain',    title: 'Wallet' },
  documents:     { crumb: 'Library',       title: 'Documents' },
  pro:           { crumb: 'Institutional', title: 'Pro dashboard' },
  settings:      { crumb: 'Account',       title: 'Settings' },
};

const BOTTOM: { key: SectionKey; label: string; ico: keyof typeof I }[] = [
  { key: 'overview',     label: 'Home',    ico: 'home' },
  { key: 'investments',  label: 'Invest',  ico: 'briefcase' },
  { key: 'income',       label: 'Income',  ico: 'spark' },
  { key: 'wallet',       label: 'Wallet',  ico: 'wallet' },
  { key: 'settings',     label: 'Profile', ico: 'user' },
];

export default function DashboardPage() {
  const [active, setActive] = useState<SectionKey>('overview');
  const [selectedInv, setSelectedInv] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Reset detail view when switching sections, and close drawer.
  function go(key: SectionKey) {
    setActive(key);
    if (key !== 'investments') setSelectedInv(null);
    setDrawerOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 });
  }

  // Lock scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const meta = TITLES[active];
  const menu = NAV.filter((n) => n.group === 'menu');
  const tools = NAV.filter((n) => n.group === 'tools');

  return (
    <div className="ta-dash">
      <div className="ta-shell">
        {/* DESKTOP SIDEBAR */}
        <aside className="ta-side">
          <Link href="/" className="ta-side-brand">
            <Image src="/logo.png" alt="TokenAsset" width={768} height={461} priority style={{ height: 36, width: 'auto', objectFit: 'contain' }} />
          </Link>

          <div className="ta-side-section-label">Menu</div>
          <ul className="ta-side-nav">
            {menu.map((item) => {
              const Ico = I[item.ico];
              return (
                <li key={item.key}>
                  <button className={active === item.key ? 'is-active' : ''} onClick={() => go(item.key)}>
                    <Ico className="ico" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="ta-side-section-label">Tools</div>
          <ul className="ta-side-nav">
            {tools.map((item) => {
              const Ico = I[item.ico];
              return (
                <li key={item.key}>
                  <button className={active === item.key ? 'is-active' : ''} onClick={() => go(item.key)}>
                    <Ico className="ico" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="ta-side-foot">
            <div className="ta-side-user">
              <div className="ta-avatar">DS</div>
              <div className="ta-side-user-meta">
                <div className="name">Daniel Saavedra</div>
                <div className="kind">Retail · KYC verified</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <div className="ta-main">
          <header className="ta-topbar">
            <div className="ta-topbar-left">
              <button
                className="ta-mobile-menu-btn"
                aria-label="Open menu"
                onClick={() => setDrawerOpen(true)}
              >
                <I.menu />
              </button>
              <div>
                <div className="ta-crumb">{meta.crumb}</div>
                <div className="ta-topbar-title">{meta.title}</div>
              </div>
            </div>
            <div className="ta-topbar-right">
              <button className="ta-icon-btn" aria-label="Search"><I.search /></button>
              <button className="ta-icon-btn" aria-label="Notifications"><I.bell /></button>
            </div>
          </header>

          <main className="ta-content">
            {active === 'overview' && (
              <Overview
                onSelectInvestment={(id) => { setSelectedInv(id); setActive('investments'); }}
                onNavigate={(k) => go(k as SectionKey)}
              />
            )}
            {active === 'investments' && (
              <Investments selectedId={selectedInv} onSelect={setSelectedInv} />
            )}
            {active === 'opportunities' && <Opportunities />}
            {active === 'income' && <Income />}
            {active === 'tkna' && <TKNA />}
            {active === 'p2p' && <SecondaryMarket />}
            {active === 'transactions' && <Transactions />}
            {active === 'wallet' && <Wallet />}
            {active === 'documents' && <Documents />}
            {active === 'pro' && <ProDashboard />}
            {active === 'settings' && <Settings />}
          </main>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <div className={`ta-drawer-backdrop ${drawerOpen ? 'is-open' : ''}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`ta-drawer ${drawerOpen ? 'is-open' : ''}`} aria-hidden={!drawerOpen}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <Link href="/" className="ta-side-brand" style={{ padding: 0 }}>
            <Image src="/logo.png" alt="TokenAsset" width={768} height={461} style={{ height: 32, width: 'auto', objectFit: 'contain' }} />
          </Link>
          <button className="ta-icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close menu">
            <I.close />
          </button>
        </div>

        <div className="ta-side-section-label">Menu</div>
        <ul className="ta-side-nav">
          {menu.map((item) => {
            const Ico = I[item.ico];
            return (
              <li key={item.key}>
                <button className={active === item.key ? 'is-active' : ''} onClick={() => go(item.key)}>
                  <Ico className="ico" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="ta-side-section-label">Tools</div>
        <ul className="ta-side-nav">
          {tools.map((item) => {
            const Ico = I[item.ico];
            return (
              <li key={item.key}>
                <button className={active === item.key ? 'is-active' : ''} onClick={() => go(item.key)}>
                  <Ico className="ico" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="ta-side-foot">
          <div className="ta-side-user">
            <div className="ta-avatar">DS</div>
            <div className="ta-side-user-meta">
              <div className="name">Daniel Saavedra</div>
              <div className="kind">Retail · KYC verified</div>
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAV */}
      <nav className="ta-bottom" aria-label="Primary">
        <div className="ta-bottom-inner">
          {BOTTOM.map((item) => {
            const Ico = I[item.ico];
            const isActive = active === item.key;
            return (
              <button key={item.key} className={isActive ? 'is-active' : ''} onClick={() => go(item.key)}>
                <Ico className="ico" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
