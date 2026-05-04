import Link from 'next/link';
import { FadeUp } from './FadeUp';

export function CTA() {
  return (
    <section className="cta" id="cta">
      <FadeUp className="cta-inner">
        <h2 className="cta-title">
          Your portfolio&apos;s <span className="accent">next chapter</span>
          <br />
          starts here.
        </h2>
        <p className="cta-sub">
          Join 14,000+ investors building wealth with tokenized real estate. No minimums,
          no middlemen, no waiting weeks for paperwork.
        </p>
        <div className="cta-row">
          <Link href="/properties" className="btn btn-primary">
            Create your account
            <span className="arrow" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </span>
          </Link>
          <Link href="/about" className="btn btn-secondary">
            Talk to our team
            <span className="arrow" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </span>
          </Link>
        </div>
      </FadeUp>
    </section>
  );
}
