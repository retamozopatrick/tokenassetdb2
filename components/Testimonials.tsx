import { FadeUp } from './FadeUp';

const testimonials = [
  {
    quote:
      "I bought my first token on a Sunday afternoon while sitting in São Paulo. It cleared in 12 seconds. That's when I realised real estate had genuinely changed.",
    name: 'Mariana Costa',
    role: 'Investor · Brazil',
    initial: 'M',
  },
  {
    quote:
      "The transparency is what won me over. I can see the property, the title filing, the rent ledger — everything on-chain. There's nowhere to hide.",
    name: 'Daniel Reyes',
    role: 'Family-office advisor',
    initial: 'D',
  },
  {
    quote:
      "My monthly rental distributions hit my wallet automatically. No paperwork, no calls. After 18 months, the only complaint I have is that I didn't start sooner.",
    name: 'Sarah Lindgren',
    role: 'Software engineer · Sweden',
    initial: 'S',
  },
];

export function Testimonials() {
  return (
    <section className="testi" id="testimonials">
      <div className="container testi-inner">
        <div className="testi-head">
          <div>
            <FadeUp className="section-tag">Investor stories</FadeUp>
            <FadeUp as="h2" className="section-title" delay={1}>
              Trusted by people who <span className="accent">build wealth.</span>
            </FadeUp>
          </div>
          <FadeUp as="p" delay={2}>
            From first-time investors to seasoned funds — here&apos;s what people who&apos;ve
            actually used TokenAsset have to say.
          </FadeUp>
        </div>

        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <FadeUp
              key={t.name}
              className="testi-card"
              delay={(i || undefined) as 1 | 2 | undefined}
            >
              <p className="testi-quote">{t.quote}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.initial}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
