'use client';

import { useState } from 'react';
import { FadeUp } from './FadeUp';

const faqs = [
  {
    q: '¿Qué es la tokenización de activos?',
    a: 'La tokenización convierte activos reales —como bienes raíces, acciones o bonos— en tokens digitales que pueden comprarse, venderse y transferirse en una blockchain. Cada token representa un título digital que certifica tu participación en un activo específico, sin papeles ni demoras.',
  },
  {
    q: '¿Es seguro invertir a través de TokenAsset?',
    a: 'Sí. Cada propiedad se estructura dentro de un Vehículo de Propósito Especial (SPV) regulado y auditado. Las transacciones se registran en blockchain, lo que las hace inmutables y verificables. Además, todos los inversores pasan por un proceso de KYC/AML.',
  },
  {
    q: '¿Cuál es la inversión mínima?',
    a: 'Puedes comenzar desde $100 USD por token, tanto en propiedades como en instrumentos de renta fija. No hay portfolio mínimo: puedes comprar un solo token si así lo prefieres.',
  },
  {
    q: '¿Cómo y cuándo recibo mis rendimientos?',
    a: 'Las distribuciones de renta (alquiler o intereses) se realizan de forma mensual o trimestral directamente a tu wallet, mediante contratos inteligentes. No necesitas hacer nada: el proceso es automático.',
  },
  {
    q: '¿Puedo vender mis tokens cuando quiera?',
    a: 'Después de un breve período de tenencia (habitualmente 30 días), puedes listar tus tokens en nuestro marketplace secundario y venderlos 24/7. No estás atado por meses como en la inversión inmobiliaria tradicional.',
  },
  {
    q: '¿Cómo se calcula el retorno total (APY)?',
    a: 'El APY combina la renta anual estimada (alquiler o intereses del portafolio) más la plusvalía proyectada del activo. Por ejemplo, en Salaverry 2807: 5.5% de renta anual + 5% de plusvalía = 10.5% de APY total.',
  },
  {
    q: '¿Qué pasa si quiero recuperar mi inversión?',
    a: 'Tienes dos opciones: vender tus tokens en el marketplace secundario a precio de mercado, o esperar al evento de liquidez planificado al final del horizonte de inversión (típicamente 5 años), donde el activo se vende y las ganancias se distribuyen proporcionalmente.',
  },
  {
    q: '¿Qué regulación aplica a TokenAsset?',
    a: 'Cada oferta sigue el marco de valores aplicable en su jurisdicción. Requerimos KYC para todos los inversores, el monitoreo AML es automático, y los tokens solo pueden transferirse a wallets verificadas. Estamos diseñados para ser compliant desde el primer día.',
  },
];

const articles = [
  {
    tag: 'BlackRock · CNBC 2025',
    title: '"Estamos al comienzo de la tokenización de todos los activos"',
    excerpt:
      'Larry Fink, CEO de BlackRock —el mayor gestor de activos del mundo— declaró ante CNBC que la tokenización de bienes raíces, bonos y acciones es la próxima ola de oportunidad y que la industria apenas comienza esta transformación.',
    url: 'https://www.cnbc.com/video/2025/10/14/blackrock-ceo-larry-fink-were-at-the-beginning-of-the-tokenization-of-all-assets.html',
    read: '3 min',
    icon: '📰',
  },
  {
    tag: 'World Economic Forum',
    title: 'Cómo la tokenización está transformando la inversión',
    excerpt:
      'Los tokens digitales actúan como escrituras electrónicas que simplifican cómo se negocian, rastrean y gestionan los activos. La tokenización permite dividir activos costosos como bienes raíces en participaciones pequeñas, abriendo puertas a quienes históricamente han quedado fuera del mercado.',
    url: 'https://www.weforum.org/videos/what-is-tokenization-how-does-it-make-investing-easier/',
    read: '4 min',
    icon: '🌐',
  },
  {
    tag: 'BlackRock · Annual Letter',
    title: 'La democratización de la inversión: tokenización como el correo electrónico del dinero',
    excerpt:
      'Si SWIFT es el servicio postal del sistema financiero, la tokenización es el email: los activos se mueven directa e instantáneamente. Fink proyecta un mundo donde una sola wallet digital puede contener efectivo, ETFs, bonos y bienes raíces.',
    url: 'https://www.theblock.co/post/394746/blackrock-larry-fink-tokenization-making-investing-with-phone-easy-as-payments',
    read: '5 min',
    icon: '📊',
  },
  {
    tag: 'Análisis · 2025',
    title: 'BlackRock y los 4 pasos de su plan de tokenización',
    excerpt:
      'Solo el 10% del mercado inmobiliario global tokenizado equivaldría a 63 billones de dólares en activos digitales: tres veces el mercado crypto actual. BlackRock está construyendo la infraestructura para este cambio, empezando por bonos del gobierno y avanzando hacia activos privados.',
    url: 'https://binaryx.com/blog/blackrocks-tokenization-vision-explained-four-stages-of-digital-asset-revolution',
    read: '6 min',
    icon: '🏗️',
  },
];

export function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="learn">
      <div className="container">
        {/* Header */}
        <FadeUp className="learn-head">
          <div className="section-tag">Learn</div>
          <h1 className="section-title">
            Entiende la <span className="accent">nueva inversión.</span>
          </h1>
          <p className="learn-lead">
            La tokenización está redefiniendo cómo el mundo invierte en activos reales.
            Aquí encontrarás todo lo que necesitas saber para tomar decisiones informadas.
          </p>
        </FadeUp>

        {/* Larry Fink video feature */}
        <FadeUp className="video-feature" delay={1}>
          <div className="video-feature-text">
            <div className="vf-eyebrow">
              <span className="vf-dot" aria-hidden="true" />
              Larry Fink · CEO de BlackRock · CNBC 2025
            </div>
            <h2 className="vf-title">
              &ldquo;We&apos;re just at the beginning of the tokenization of all assets.&rdquo;
            </h2>
            <p className="vf-body">
              El CEO del mayor gestor de activos del mundo —con 13.5 billones de dólares
              bajo administración— declaró en CNBC que la tokenización de bienes raíces,
              acciones y bonos es la próxima revolución financiera.{' '}
              <strong>TokenAsset está construido exactamente para ese futuro.</strong>
            </p>
            <div className="vf-tags">
              <span className="vf-tag">$4.1 T en wallets digitales globales</span>
              <span className="vf-tag">Tokenización de ETFs</span>
              <span className="vf-tag">BlackRock BUIDL fund</span>
            </div>
          </div>

          <div className="video-embed-wrap">
            <div className="video-embed">
              <iframe
                src="https://www.youtube.com/embed/fFIRAfRPzyg"
                title="Larry Fink — We are at the beginning of the tokenization of all assets"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="video-caption">
              Fuente: CNBC — BlackRock Q3 2025 Earnings Interview
            </p>
          </div>
        </FadeUp>

        {/* Explainer */}
        <FadeUp className="explainer-card" delay={2}>
          <div className="explainer-head">
            <span className="explainer-icon" aria-hidden="true">💡</span>
            <h2 className="explainer-title">¿Cómo funciona la tokenización?</h2>
          </div>
          <div className="explainer-grid">
            <div className="explainer-item">
              <div className="exp-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-6 9 6v11a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" />
                </svg>
              </div>
              <h3 className="exp-h">Activo real</h3>
              <p className="exp-p">
                Un departamento en Lima con valor de $145,000 se adquiere y estructura bajo un SPV regulado.
              </p>
            </div>
            <div className="exp-arrow" aria-hidden="true">→</div>
            <div className="explainer-item">
              <div className="exp-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M12 10h4M12 14h4M8 10v4" />
                </svg>
              </div>
              <h3 className="exp-h">Se divide en tokens</h3>
              <p className="exp-p">
                La propiedad se fracciona en 1,450 tokens de $100 cada uno. Cada token es un título digital de propiedad.
              </p>
            </div>
            <div className="exp-arrow" aria-hidden="true">→</div>
            <div className="explainer-item">
              <div className="exp-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h3 className="exp-h">Rentas automáticas</h3>
              <p className="exp-p">
                Cada mes, los ingresos del alquiler se distribuyen proporcionalmente a tu wallet vía smart contracts.
              </p>
            </div>
            <div className="exp-arrow" aria-hidden="true">→</div>
            <div className="explainer-item">
              <div className="exp-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 0 1 15.5-6.3" />
                  <path d="M21 12a9 9 0 0 1-15.5 6.3" />
                  <path d="M18 3v5h-5M6 21v-5h5" />
                </svg>
              </div>
              <h3 className="exp-h">Liquidez 24/7</h3>
              <p className="exp-p">
                Vende tus tokens en el marketplace secundario en cualquier momento, sin esperar 60 días de escrow.
              </p>
            </div>
          </div>
        </FadeUp>

        {/* Articles */}
        <div className="learn-articles">
          <FadeUp className="learn-articles-head">
            <h2 className="learn-h">Artículos destacados</h2>
            <p className="learn-h-sub">
              Lecturas clave para entender el movimiento que está transformando las finanzas globales.
            </p>
          </FadeUp>

          <div className="articles-grid">
            {articles.map((a, i) => (
              <FadeUp
                key={a.title}
                className="article-card"
                delay={(i % 2 === 1 ? 1 : undefined) as 1 | undefined}
              >
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="article-card-link"
                >
                  <div className="article-top">
                    <span className="article-icon" aria-hidden="true">{a.icon}</span>
                    <div className="article-meta">
                      <span className="article-tag">{a.tag}</span>
                      <span className="article-read">{a.read} de lectura</span>
                    </div>
                  </div>
                  <h3 className="article-title">{a.title}</h3>
                  <p className="article-excerpt">{a.excerpt}</p>
                  <div className="article-cta">
                    Leer artículo
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </div>
                </a>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <FadeUp className="learn-faq" delay={1}>
          <div className="learn-faq-head">
            <div className="section-tag">FAQ</div>
            <h2 className="learn-h">Preguntas frecuentes</h2>
          </div>

          <div className="faq-list">
            {faqs.map((f, i) => (
              <div key={f.q} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                <button
                  className="faq-q"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {f.q}
                  <span className="faq-toggle" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div className="faq-a">
                  <div className="faq-a-inner">{f.a}</div>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
