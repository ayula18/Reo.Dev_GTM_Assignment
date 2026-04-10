import { Shield } from 'lucide-react';

const CUSTOMER_LOGOS = [
  'NVIDIA', 'LangChain', 'Temporal', 'n8n', 'Confluent',
  'Chainguard', 'Unleash', 'CrewAI', 'Gatling', 'Memgraph',
  'Synadia', 'Filigran', 'Bitrise', 'Upsun',
];

interface Props {
  ctaText: string;
}

export default function CTAFooter({ ctaText }: Props) {
  return (
    <section className="results-section" id="s-results">
      <span className="section-label label-green">RESULTS</span>
      <h2 className="results-heading">Proven Results for Developer-Focused Companies</h2>
      <p className="results-sub">
        150+ Devtools companies like NVIDIA, LangChain, and Unstructured have
        successfully implemented this developer signal-based approach.
      </p>

      <div className="results-logos-grid">
        {CUSTOMER_LOGOS.map((name) => (
          <div key={name} className="results-logo-pill">{name}</div>
        ))}
      </div>

      <div className="results-cta-card">
        <h3>Ready to Transform Your GTM Strategy?</h3>
        <p>{ctaText}</p>
        <div className="results-metrics">
          <div className="results-metric">
            <span className="results-metric-value">3x</span>
            <span className="results-metric-label">Higher Conversion Rate</span>
          </div>
          <div className="results-metric">
            <span className="results-metric-value">40%</span>
            <span className="results-metric-label">Reduction in Sales Cycle</span>
          </div>
          <div className="results-metric">
            <span className="results-metric-value">65%</span>
            <span className="results-metric-label">Increase in Marketing ROI</span>
          </div>
          <div className="results-metric">
            <span className="results-metric-value">2.5x</span>
            <span className="results-metric-label">More Qualified Leads</span>
          </div>
        </div>
      </div>

      <a href="https://reo.dev" target="_blank" rel="noopener noreferrer" className="results-demo-btn">
        Book a Demo →
      </a>

      {/* Security */}
      <div className="security-section">
        <Shield size={24} />
        <h4>Certified & Secure</h4>
        <p>
          Reo.dev maintains the highest standards of data security and compliance.
          Our platform is SOC 2 certified and ensures all your data is protected
          with enterprise-grade encryption.
        </p>
      </div>

      {/* Footer */}
      <footer className="page-footer">
        <span>© {new Date().getFullYear()} All rights reserved Reo.Dev</span>
        <span>|</span>
        <a href="https://reo.dev/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
        <span>|</span>
        <a href="https://reo.dev/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>
      </footer>
    </section>
  );
}
