import type { OnePagerContent } from '../types';

interface Props {
  companyName: string;
  content: OnePagerContent;
}

export default function HeroSection({ companyName, content }: Props) {
  const navItems = [
    { label: 'Overview', href: '#s-overview' },
    { label: 'Intent Signals', href: '#s-signals' },
    { label: 'Reo Intelligence', href: '#s-intel' },
    { label: 'Integrations', href: '#s-integrations' },
    { label: 'Results', href: '#s-results' },
  ];

  return (
    <section className="hero-section" id="s-hero">
      {/* Sticky nav */}
      <nav className="hero-nav">
        <div className="hero-nav-inner">
          <div className="hero-nav-left">
            <span className="hero-nav-company">{companyName}</span>
            <span className="hero-nav-x">×</span>
            <span className="hero-nav-reo">🟢 Reo.Dev</span>
          </div>
          <div className="hero-nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hero-nav-link">
                {item.label}
              </a>
            ))}
          </div>
          <a href="https://reo.dev" target="_blank" rel="noopener noreferrer" className="hero-nav-cta">
            Book a Demo
          </a>
        </div>
      </nav>

      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            PERSONALIZED FOR {companyName.toUpperCase()}
          </div>

          <h1 className="hero-h1">
            Reo.Dev – Intent tool built for{' '}
            <span className="hero-gradient">Devtools like {companyName}</span>
          </h1>

          <p
            className="hero-sub"
            dangerouslySetInnerHTML={{
              __html: content.subheadline.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
            }}
          />

          <div className="hero-btns">
            <a href="#s-overview" className="btn-ghost">Learn More</a>
            <a href="https://reo.dev" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book a Demo →
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-signals-panel">
            <div className="hero-signals-title">
              SOME KEY INTENT SIGNALS WE CAN TRACK FOR {companyName.toUpperCase()}
            </div>
            {(content.hero_signals || []).map((signal, i) => (
              <div key={i} className="hero-signal-card">
                <div className="hero-signal-num">
                  <span className="hero-signal-dot" />
                  SIGNAL {i + 1}
                </div>
                <p>{signal}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>↓</span>
      </div>
    </section>
  );
}
