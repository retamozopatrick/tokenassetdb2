import { FadeUp } from './FadeUp';

type Stat = {
  num: string;
  label: string;
  plus?: boolean;
  pct?: boolean;
};

const stats: Stat[] = [
  { num: '$480,000', label: 'Assets tokenized' },
  { num: '100', plus: true, label: 'Global investors' },
  { num: '38', label: 'Cities, 12 countries' },
  { num: '9.4', pct: true, label: 'Avg. annual yield' },
];

export function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <FadeUp
              key={s.label}
              className="stat"
              delay={(i || undefined) as 1 | 2 | 3 | undefined}
            >
              <div className="stat-num">
                {s.num}
                {s.plus && <span className="plus">+</span>}
                {s.pct && <span className="pct">%</span>}
              </div>
              <div className="stat-label">{s.label}</div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
