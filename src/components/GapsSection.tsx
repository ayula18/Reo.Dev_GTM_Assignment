import type { GTMGap } from '../types';
import { AlertTriangle, ArrowRight } from 'lucide-react';

interface GapsSectionProps {
  companyName: string;
  gaps: GTMGap[];
}

export default function GapsSection({ companyName, gaps }: GapsSectionProps) {
  return (
    <section id="gaps" className="op-section op-section-light">
      <div className="op-section-inner" style={{ maxWidth: 960 }}>
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="section-tag section-tag-amber">
            <AlertTriangle style={{ width: 14, height: 14 }} /> GTM Gaps
          </div>
          <h2 className="section-heading section-heading-light">
            Where {companyName} is leaving revenue on the table
          </h2>
          <p className="section-desc section-desc-light">
            These are the blind spots in your current go-to-market motion that Reo.Dev can illuminate.
          </p>
        </div>

        <div className="gaps-list">
          <div className="gaps-timeline" />

          {gaps.map((gap, i) => (
            <div key={i} className="gap-item reveal">
              <div className="gap-number">{String(i + 1).padStart(2, '0')}</div>
              <div className="gap-card">
                <div className="gap-card-top">
                  <h3>
                    <span className="gap-mobile-num">{String(i + 1).padStart(2, '0')}</span>
                    {gap.gap_title}
                  </h3>
                  <p>{gap.gap_description}</p>
                </div>
                <div className="gap-arrow-divider">
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </div>
                <div className="gap-opportunity">
                  <p><strong>Opportunity: </strong>{gap.opportunity}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
