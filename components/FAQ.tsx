'use client';

import { useState } from 'react';
import { FadeUp } from './FadeUp';

const faqs = [
  {
    q: 'What does "tokenized real estate" actually mean?',
    a: "Each property we onboard is held inside a regulated Special Purpose Vehicle. The equity in that SPV is divided into digital tokens recorded on-chain. When you buy a token, you're buying a verifiable, fractional share of that property — not a derivative or a fund unit.",
  },
  {
    q: "What's the minimum investment?",
    a: "Most properties start at $100 per token. A few premium commercial deals start at $250. There's no portfolio minimum — buy one token if you'd like.",
  },
  {
    q: 'How do I earn returns?',
    a: 'Two ways: rental income, distributed monthly to your wallet via smart contract, and capital appreciation when the property is revalued or sold. You can also realise gains anytime by selling tokens on our secondary market.',
  },
  {
    q: 'Is this regulated?',
    a: 'Yes. Every offering follows the appropriate securities framework in its issuing jurisdiction. We require KYC for all investors, AML monitoring is automatic, and tokens are non-transferable to non-verified addresses.',
  },
  {
    q: 'Can I sell my tokens whenever I want?',
    a: "After a brief holding period (typically 30 days), tokens can be listed on our 24/7 secondary marketplace. Liquidity varies by property, but the platform is designed so you're never locked in for years like traditional real estate.",
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-side">
            <FadeUp className="section-tag">FAQ</FadeUp>
            <FadeUp as="h2" className="section-title" delay={1}>
              Clear answers to <span className="accent">common questions.</span>
            </FadeUp>
            <FadeUp as="p" delay={2}>
              Still curious? Reach out to our team — we typically respond within a few hours.
            </FadeUp>
          </div>

          <FadeUp className="faq-list" delay={2}>
            {faqs.map((f, i) => (
              <div
                key={f.q}
                className={`faq-item ${openIdx === i ? 'open' : ''}`}
              >
                <button
                  className="faq-q"
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                >
                  {f.q}
                  <span className="faq-toggle" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div className="faq-a">
                  <div className="faq-a-inner">{f.a}</div>
                </div>
              </div>
            ))}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
