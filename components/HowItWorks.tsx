import { FadeUp } from './FadeUp';

const steps = [
  {
    num: 'i',
    title: 'Browse vetted properties',
    desc:
      'Explore curated listings with full diligence — title, AVM valuation, projected yield, and physical inspection reports.',
    delay: undefined,
  },
  {
    num: 'ii',
    title: 'Buy your tokens',
    desc:
      'Connect a wallet, complete a one-time KYC, and purchase fractional ownership in seconds. Settlement is instant.',
    delay: 2 as const,
  },
  {
    num: 'iii',
    title: 'Earn, hold, or trade',
    desc:
      'Receive monthly rental distributions automatically. Sell whenever you want on the open secondary market.',
    delay: 4 as const,
  },
];

export function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="container how-inner">
        <div className="how-head">
          <FadeUp className="section-tag">How it works</FadeUp>
          <FadeUp as="h2" className="section-title" delay={1}>
            Three steps to <span className="accent">ownership.</span>
          </FadeUp>
        </div>

        <div className="how-steps">
          {steps.map((s) => (
            <FadeUp key={s.num} className="step" delay={s.delay}>
              <div className="step-num">{s.num}</div>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
