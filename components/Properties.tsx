'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FadeUp } from './FadeUp';

type Status = 'financing' | 'operating' | 'sold';

type Property = {
  id: string;
  name: string;
  loc: string;
  apy: string;
  price: string;
  funded: number;
  status: Status;
  img: string;
  photoCount: number;
};

const properties: Property[] = [
  {
    id: 'salaverry-2807',
    name: 'Salaverry 2807',
    loc: 'San Isidro, Lima, PE',
    apy: '10.5%',
    price: '$100',
    funded: 68,
    status: 'financing',
    img: 'https://images.unsplash.com/photo-1582268611958-ebfd161df9d8?w=1400&q=85&auto=format&fit=crop',
    photoCount: 9,
  },
  {
    id: 'el-recuerdo',
    name: 'El Recuerdo Apt.',
    loc: 'Miraflores, Lima, PE',
    apy: '8.5%',
    price: '$100',
    funded: 100,
    status: 'operating',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1400&q=85&auto=format&fit=crop',
    photoCount: 6,
  },
];

const statusLabel: Record<Status, string> = {
  financing: 'In financing',
  operating: 'In operation',
  sold: 'Sold out',
};

// Gallery photos for Salaverry 2807
const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1582268611958-ebfd161df9d8?w=1600&q=85&auto=format&fit=crop',
    label: 'Panoramic pool',
    icon: '🏊',
  },
  {
    src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=85&auto=format&fit=crop',
    label: 'Building exterior',
    icon: '🏢',
  },
  {
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=85&auto=format&fit=crop',
    label: 'Lobby',
    icon: '🛋️',
  },
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=85&auto=format&fit=crop',
    label: 'Coworking space',
    icon: '💼',
  },
  {
    src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=85&auto=format&fit=crop',
    label: 'Gourmet lounge',
    icon: '🍽️',
  },
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85&auto=format&fit=crop',
    label: 'Adult lounge',
    icon: '🎱',
  },
];

const amenities = [
  'Panoramic pool',
  'Gym',
  '2 parks',
  'Kids area',
  'Pet shower',
  'Gourmet lounge',
  'Adult lounge',
  'Coworking',
  'Laundry',
  'BBQ',
  'Lobby',
];

const timelineSteps = [
  { n: 1, label: 'Funding', active: true },
  { n: 2, label: 'Property acquisition' },
  { n: 3, label: 'Rental starts' },
  { n: 4, label: 'Monthly distributions' },
  { n: 5, label: 'Exit / resale' },
];

const investAmounts = ['$100', '$300', '$500', '$1000'] as const;

export function Properties() {
  const [selected, setSelected] = useState<string | null>(null);
  const [activeImg, setActiveImg] = useState(0);
  const [investAmount, setInvestAmount] = useState('100');

  const property = properties.find((p) => p.id === selected);

  return (
    <section className="props" id="properties">
      <div className="container">
        {!property ? (
          <>
            <FadeUp className="props-head-v2">
              <div className="section-tag">Marketplace</div>
              <h2 className="section-title">
                Tokenized properties <span className="accent">available now.</span>
              </h2>
              <p className="props-lead">
                Browse our curated selection of tokenized real estate. Each listing is
                backed by a real, audited property under a regulated SPV.
              </p>
            </FadeUp>

            <div className="prop-list">
              {properties.map((p, i) => (
                <FadeUp
                  as="article"
                  key={p.id}
                  className="prop-card"
                  delay={(i || undefined) as 1 | undefined}
                >
                  <button
                    type="button"
                    className="prop-card-btn"
                    onClick={() => {
                      setSelected(p.id);
                      setActiveImg(0);
                      window.scrollTo({ top: window.scrollY, behavior: 'instant' });
                    }}
                  >
                    <div className="prop-card-imgwrap">
                      <Image
                        src={p.img}
                        alt={p.name}
                        width={1400}
                        height={900}
                        className="prop-card-img"
                      />
                      <div className="prop-card-photos" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="6" width="18" height="14" rx="2"/>
                          <circle cx="12" cy="13" r="3.5"/>
                          <path d="M8 6l1.5-2h5L16 6"/>
                        </svg>
                        {p.photoCount}
                      </div>
                      <div className="prop-card-pin">
                        <span aria-hidden="true">📍</span> {p.loc}
                      </div>
                    </div>

                    <div className="prop-card-body">
                      <div className="prop-card-row">
                        <h3 className="prop-card-name">{p.name}</h3>
                        <span className={`status-chip status-${p.status}`}>
                          {statusLabel[p.status]}
                        </span>
                      </div>

                      <div className="prop-card-stats">
                        <div className="pcs-col">
                          <div className="pcs-lab">Total APY</div>
                          <div className="pcs-val pcs-val-blue">{p.apy}</div>
                        </div>
                        <div className="pcs-col pcs-col-right">
                          <div className="pcs-lab">Per token</div>
                          <div className="pcs-val">{p.price}</div>
                        </div>
                      </div>

                      <div className="prop-card-progress">
                        <div className="pcp-head">
                          <span className="pcp-lab">Tokens sold</span>
                          <span className="pcp-pct">{p.funded}%</span>
                        </div>
                        <div className="pcp-bar">
                          <div
                            className={`pcp-fill pcp-fill-${p.status === 'operating' ? 'green' : 'blue'}`}
                            style={{ width: `${p.funded}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                </FadeUp>
              ))}
            </div>
          </>
        ) : (
          <PropertyDetail
            property={property}
            activeImg={activeImg}
            setActiveImg={setActiveImg}
            investAmount={investAmount}
            setInvestAmount={setInvestAmount}
            onBack={() => setSelected(null)}
          />
        )}
      </div>
    </section>
  );
}

/* ============================================
   PROPERTY DETAIL — Salaverry 2807
============================================ */
function PropertyDetail({
  property,
  activeImg,
  setActiveImg,
  investAmount,
  setInvestAmount,
  onBack,
}: {
  property: Property;
  activeImg: number;
  setActiveImg: (n: number) => void;
  investAmount: string;
  setInvestAmount: (s: string) => void;
  onBack: () => void;
}) {
  return (
    <div className="pdetail">
      <button type="button" className="pdetail-back" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        Back to properties
      </button>

      {/* Gallery */}
      <div className="pdetail-gallery">
        <div className="pgal-main">
          <Image
            src={gallery[activeImg].src}
            alt={gallery[activeImg].label}
            width={1600}
            height={1000}
            className="pgal-img"
            priority
          />
          <button
            type="button"
            className="pgal-nav pgal-nav-prev"
            aria-label="Previous photo"
            onClick={() => setActiveImg((activeImg - 1 + gallery.length) % gallery.length)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button
            type="button"
            className="pgal-nav pgal-nav-next"
            aria-label="Next photo"
            onClick={() => setActiveImg((activeImg + 1) % gallery.length)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
          <div className="pgal-caption">
            <span aria-hidden="true">{gallery[activeImg].icon}</span>
            {gallery[activeImg].label}
          </div>
        </div>
        <div className="pgal-thumbs">
          {gallery.map((g, i) => (
            <button
              key={g.label}
              type="button"
              className={`pgal-thumb ${i === activeImg ? 'active' : ''}`}
              onClick={() => setActiveImg(i)}
              aria-label={g.label}
            >
              <Image
                src={g.src}
                alt={g.label}
                width={300}
                height={200}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Title card */}
      <div className="pdetail-title-card">
        <h2 className="pdetail-title">{property.name}</h2>
        <div className="pdetail-pin">
          <span aria-hidden="true">📍</span> {property.loc}
        </div>
        <p className="pdetail-desc">
          {property.name} is a premium real estate investment opportunity located in
          San Isidro, one of Lima&apos;s most exclusive and stable districts. Through
          TokenAsset, investors can access fractional ownership exposure from only $100
          and receive estimated monthly rental distributions once the property starts
          generating income.
        </p>

        {/* Financial stats grid */}
        <div className="pdetail-stats">
          <div className="pds-card">
            <div className="pds-lab">Annual rent</div>
            <div className="pds-val pds-val-blue">5.5%</div>
          </div>
          <div className="pds-card">
            <div className="pds-lab">Capital gain</div>
            <div className="pds-val pds-val-green">5%</div>
          </div>
          <div className="pds-card">
            <div className="pds-lab">Total APY</div>
            <div className="pds-val pds-val-blue">10.5%</div>
          </div>
          <div className="pds-card">
            <div className="pds-lab">Price / token</div>
            <div className="pds-val">$100</div>
          </div>
          <div className="pds-card">
            <div className="pds-lab">Total tokens</div>
            <div className="pds-val">1,450</div>
          </div>
          <div className="pds-card">
            <div className="pds-lab">Available</div>
            <div className="pds-val pds-val-blue">464</div>
          </div>
        </div>

        {/* Amenities */}
        <div className="pdetail-amenities">
          {amenities.map((a) => (
            <span key={a} className="amenity-pill">{a}</span>
          ))}
        </div>

        {/* Financing card */}
        <div className="financing-card">
          <div className="financing-top">
            <div>
              <div className="financing-label">In financing</div>
              <div className="financing-sub">Open round · Min. $100</div>
            </div>
            <div className="financing-pct">
              <div className="financing-pct-num">68%</div>
              <div className="financing-pct-lab">Financed</div>
            </div>
          </div>
          <div className="financing-bar">
            <div className="financing-fill" style={{ width: '68%' }} />
          </div>
          <div className="financing-foot">
            <span>986 tokens sold</span>
            <span>464 available</span>
          </div>
        </div>
      </div>

      {/* Project details */}
      <div className="pdetail-section">
        <h3 className="pdetail-h">Project details</h3>

        <div className="pdetail-stats pdetail-stats-large">
          <div className="pds-card pds-card-wide">
            <div className="pds-lab">
              <span aria-hidden="true">💰</span> Property value
            </div>
            <div className="pds-large-row">
              <div className="pds-large-num">$145,000</div>
              <div className="pds-large-side">
                <div className="pds-large-side-num">1,450 tokens</div>
                <div className="pds-large-side-sub">at $100 each</div>
              </div>
            </div>
            <div className="pds-large-foot">≈ S/ 500,000</div>
          </div>

          <div className="pds-card pds-card-wide pds-card-rent">
            <div className="pds-lab pds-lab-green">
              <span aria-hidden="true">💵</span> Estimated monthly rent
            </div>
            <div className="pds-rent-num">$850 — $1,000</div>
            <div className="pds-rent-sub">
              Monthly payments starting June 2026. Distributed proportionally to tokens.
            </div>
          </div>
        </div>

        <div className="pdetail-meta-grid">
          <div className="pmeta-card">
            <div className="pmeta-lab">
              <span aria-hidden="true">🏢</span> Type
            </div>
            <div className="pmeta-val pmeta-val-blue">Apartment</div>
          </div>
          <div className="pmeta-card">
            <div className="pmeta-lab">
              <span aria-hidden="true">📅</span> Rent starts
            </div>
            <div className="pmeta-val pmeta-val-amber">June 2026</div>
          </div>
          <div className="pmeta-card">
            <div className="pmeta-lab">
              <span aria-hidden="true">⏳</span> Horizon
            </div>
            <div className="pmeta-val pmeta-val-purple">5 years</div>
          </div>
          <div className="pmeta-card">
            <div className="pmeta-lab">
              <span aria-hidden="true">📈</span> Appreciation
            </div>
            <div className="pmeta-val pmeta-val-green">5% / year</div>
          </div>
        </div>

        {/* Risks */}
        <div className="risks-card">
          <div className="risks-head">
            <span aria-hidden="true">⚠️</span> Risks to consider
          </div>
          <div className="risks-pills">
            <span className="risk-pill">Vacancy</span>
            <span className="risk-pill">Maintenance</span>
            <span className="risk-pill">FX rate</span>
            <span className="risk-pill">Regulation</span>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="pdetail-section">
        <h3 className="pdetail-h">Timeline</h3>

        <div className="timeline">
          <div className="timeline-track">
            {timelineSteps.map((s) => (
              <div key={s.n} className="timeline-step">
                <div className={`timeline-dot ${s.active ? 'active' : ''}`}>{s.n}</div>
                <div className="timeline-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="timeline-current">
            <div className="timeline-current-dot" aria-hidden="true" />
            <div>
              <div className="timeline-current-h">Current stage: Funding</div>
              <div className="timeline-current-p">
                Investor round open. Rent starts: June 2026.
              </div>
            </div>
          </div>
        </div>

        <div className="pdetail-quote">
          Invest smart — where demand, location, and returns meet.
        </div>
      </div>

      {/* Invest now */}
      <div className="invest-card">
        <h3 className="invest-h">Invest now</h3>

        <label className="invest-lab" htmlFor="invest-amount">Amount (USD)</label>
        <div className="invest-input-wrap">
          <span className="invest-input-prefix">$</span>
          <input
            id="invest-amount"
            type="number"
            min="100"
            value={investAmount}
            onChange={(e) => setInvestAmount(e.target.value)}
            className="invest-input"
          />
        </div>

        <div className="invest-presets">
          {investAmounts.map((a) => (
            <button
              key={a}
              type="button"
              className={`invest-preset ${investAmount === a.replace('$', '') ? 'active' : ''}`}
              onClick={() => setInvestAmount(a.replace('$', ''))}
            >
              {a}
            </button>
          ))}
        </div>

        <button type="button" className="btn btn-primary invest-cta">
          Invest ${investAmount || '0'}
          <span className="arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
