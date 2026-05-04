import { FadeUp } from './FadeUp';
import type { ReactNode } from 'react';

type Feature = {
  num: string;
  title: string;
  desc: string;
  icon: ReactNode;
};

const features: Feature[] = [
  {
    num: '01',
    title: 'Fractional ownership',
    desc:
      'Buy a slice of premium real estate from $100. No giant down payments, no gatekeepers — just direct exposure to the assets you choose.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 9l9-6 9 6v11a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Compliant by design',
    desc:
      'UCC-1 filings, audited SPVs, KYC and AML embedded into every token. Regulator-ready from day one, not bolted on.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L2 7v6c0 5 3.8 9.4 10 11 6.2-1.6 10-6 10-11V7z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Always liquid',
    desc:
      'Trade your tokens any time on the secondary market. Months-long sale cycles become T+0 settlements that just clear.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Global access',
    desc:
      'Invest from anywhere in the world in properties across 12 countries. One platform, one wallet, one passport for real estate.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section className="features">
      <div className="container">
        <div className="features-head">
          <div>
            <FadeUp className="section-tag">Our advantages</FadeUp>
            <FadeUp as="h2" className="section-title" delay={1}>
              The qualities behind every <span className="accent">smart move.</span>
            </FadeUp>
          </div>
          <FadeUp as="p" className="lead-right" delay={2}>
            We pair deep real-estate expertise with on-chain infrastructure — so every
            investment is grounded in real value and powered by modern rails.
          </FadeUp>
        </div>

        <div className="feat-grid">
          {features.map((f, i) => (
            <FadeUp key={f.num} className="feat" delay={(i || undefined) as 1 | 2 | 3 | undefined}>
              <div className="feat-num">{f.num}</div>
              <div className="feat-icon" aria-hidden="true">
                {f.icon}
              </div>
              <h3 className="feat-title">{f.title}</h3>
              <p className="feat-desc">{f.desc}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
