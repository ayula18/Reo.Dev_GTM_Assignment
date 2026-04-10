import type { ReoIntelligenceData, PotentialBuyer } from '../types';
import { CheckCircle2 } from 'lucide-react';

const STATUS_COLORS: Record<string, string> = {
  'Ready to Buy': '#22c55e',
  'In POC': '#6366f1',
  'Discovering': '#f59e0b',
  'Exploring': '#8b5cf6',
};

function BuyerCard({ buyer }: { buyer: PotentialBuyer }) {
  const initial = buyer.name.charAt(0);
  const color = STATUS_COLORS[buyer.status] || '#6366f1';
  return (
    <div className="buyer-card">
      <div className="buyer-header">
        <div className="buyer-avatar" style={{ background: color + '22', color }}>{initial}</div>
        <div>
          <div className="buyer-name">{buyer.name}</div>
          <div className="buyer-title">{buyer.title}</div>
        </div>
      </div>
      <div className="buyer-company-type">{buyer.company_type}</div>
      <div className="buyer-footer">
        <span className="buyer-status" style={{ background: color + '18', color, border: `1px solid ${color}44` }}>
          {buyer.status}
        </span>
        <div className="buyer-score-wrap">
          <span className="buyer-score-label">Intent Score</span>
          <div className="buyer-score-bar">
            <div className="buyer-score-fill" style={{ width: `${buyer.intent_score}%`, background: color }} />
          </div>
          <span className="buyer-score-value">{buyer.intent_score}</span>
        </div>
      </div>
    </div>
  );
}

interface Props {
  data: ReoIntelligenceData;
}

export default function ReoIntelligence({ data }: Props) {
  return (
    <section className="reointel-section" id="s-intel">
      <span className="section-label label-blue">REO INTELLIGENCE</span>
      <h2 className="reointel-heading">{data.heading}</h2>
      <p className="reointel-sub">{data.subheading}</p>

      <div className="reointel-criteria-card">
        <h3>How We Identify Buyers</h3>
        <p>We triangulate a shortlist of potential buyers based on:</p>
        <ul className="reointel-criteria-list">
          {data.buyer_criteria.map((item, i) => (
            <li key={i}>
              <CheckCircle2 size={18} className="reointel-check" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <h3 className="reointel-buyers-title">Potential Buyers</h3>
      <div className="reointel-buyers-grid">
        {data.potential_buyers.map((buyer, i) => (
          <BuyerCard key={i} buyer={buyer} />
        ))}
      </div>
    </section>
  );
}
