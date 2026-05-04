import Link from 'next/link';

export function Hero() {
  return (
    <header className="hero">
      <div className="hero-video-wrap">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/video-poster.jpg"
          preload="auto"
        >
          <source src="/video-hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-veil" />
      <div className="hero-glow" />

      <div className="hero-content">
        <h1 className="hero-title hero-anim d2">
          Real Estate,<br /><span className="accent">For everyone</span>
        </h1>

        <p className="hero-sub hero-anim d3">
          Own a piece of premium properties around the world from $100. TokenAsset turns
          brick-and-mortar equity into liquid, blockchain-secured digital assets — open to
          everyone, everywhere.
        </p>

        <div className="hero-cta-row hero-anim d4">
          <Link href="/properties" className="btn btn-primary">
            Start investing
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
            How it works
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
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </header>
  );
}
