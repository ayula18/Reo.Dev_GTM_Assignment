import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOnePager } from '../services/storage';
import HeroSection from '../components/HeroSection';
import CompanyOverview from '../components/CompanyOverview';
import TechnographicsSection from '../components/TechnographicsSection';
import IntentSignalsGrid from '../components/IntentSignalsGrid';
import ReoIntelligence from '../components/ReoIntelligence';
import GapsSection from '../components/GapsSection';
import WhyReodev from '../components/WhyReodev';
import IntegrationsSection from '../components/IntegrationsSection';
import UseCasesSection from '../components/UseCasesSection';
import CTAFooter from '../components/CTAFooter';
import { ArrowLeft } from 'lucide-react';

export default function OnePagerView() {
  const { slug } = useParams<{ slug: string }>();
  const mainRef = useRef<HTMLDivElement>(null);

  const data = slug ? getOnePager(slug) : null;

  // Set up IntersectionObserver for reveal animations
  useEffect(() => {
    if (!mainRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = mainRef.current.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [data]);

  if (!data) {
    return (
      <div className="not-found">
        <div>
          <div className="not-found-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
          </div>
          <h2>One-pager not found</h2>
          <p>This one-pager hasn't been generated yet, or it may have been removed.</p>
          <Link to="/">
            <ArrowLeft style={{ width: 16, height: 16 }} /> Go to Generator
          </Link>
        </div>
      </div>
    );
  }

  const c = data.content;

  return (
    <div ref={mainRef}>
      {/* 1. Hero */}
      <HeroSection companyName={data.company_name} content={c} />

      {/* 2. Overview (Reo value props) */}
      {c.overview && <CompanyOverview data={c.overview} />}

      {/* 3. Technographics */}
      {c.technographics && <TechnographicsSection data={c.technographics} />}

      {/* 4. Intent Signals (1st + 3rd party) */}
      {c.intent_signals && <IntentSignalsGrid data={c.intent_signals} />}

      {/* 5. Reo Intelligence (buyer criteria + personas) */}
      {c.reo_intelligence && <ReoIntelligence data={c.reo_intelligence} />}

      {/* 6. GTM Gaps (assignment requirement) */}
      {c.gtm_gaps && <GapsSection companyName={data.company_name} gaps={c.gtm_gaps} />}

      {/* 7. Why Reo.Dev (assignment requirement) */}
      {c.why_reodev && <WhyReodev companyName={data.company_name} items={c.why_reodev} />}

      {/* 8. Integrations */}
      {c.integrations && <IntegrationsSection data={c.integrations} />}

      {/* 9. Playbook / Use Cases (assignment requirement) */}
      {c.use_cases && <UseCasesSection companyName={data.company_name} useCases={c.use_cases} />}

      {/* 10. Results + CTA + Security */}
      <CTAFooter ctaText={c.cta_text} />
    </div>
  );
}
