import type { UseCase } from '../types';
import { Zap, Lightbulb, Rocket } from 'lucide-react';

interface UseCasesSectionProps {
  companyName: string;
  useCases: UseCase[];
}

export default function UseCasesSection({ companyName, useCases }: UseCasesSectionProps) {
  return (
    <section id="playbook" className="op-section op-section-light">
      <div className="op-section-inner">
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="section-tag section-tag-blue">Playbook</div>
          <h2 className="section-heading section-heading-light">
            Your Reo.Dev Playbook for {companyName}
          </h2>
          <p className="section-desc section-desc-light">
            See how Reo.Dev transforms developer activity signals into actionable sales intelligence.
          </p>
        </div>

        {useCases.map((uc, i) => (
          <div key={i} className="usecase-card reveal">
            <h3>{uc.title}</h3>
            <div className="usecase-pipeline">
              {/* Signal */}
              <div className="usecase-box uc-signal">
                <div className="uc-box-label">
                  <Zap style={{ width: 14, height: 14 }} />
                  <span>Signal</span>
                </div>
                <p>{uc.signal}</p>
              </div>

              <div className="usecase-arrow">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>

              {/* Insight */}
              <div className="usecase-box uc-insight">
                <div className="uc-box-label">
                  <Lightbulb style={{ width: 14, height: 14 }} />
                  <span>Insight</span>
                </div>
                <p>{uc.insight}</p>
              </div>

              <div className="usecase-arrow">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>

              {/* Action */}
              <div className="usecase-box uc-action">
                <div className="uc-box-label">
                  <Rocket style={{ width: 14, height: 14 }} />
                  <span>Action</span>
                </div>
                <p>{uc.action}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
