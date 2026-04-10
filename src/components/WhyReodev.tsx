import type { WhyReodevItem } from '../types';
import { Eye, Target, Send, BarChart3 } from 'lucide-react';

interface WhyReodevProps {
  companyName: string;
  items: WhyReodevItem[];
}

const icons = [
  <Eye style={{ width: 24, height: 24 }} />,
  <Target style={{ width: 24, height: 24 }} />,
  <Send style={{ width: 24, height: 24 }} />,
  <BarChart3 style={{ width: 24, height: 24 }} />,
];

export default function WhyReodev({ companyName, items }: WhyReodevProps) {
  return (
    <section id="why-reodev" className="op-section op-section-white">
      <div className="op-section-inner">
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="section-tag section-tag-teal">Why Reo.Dev</div>
          <h2 className="section-heading section-heading-light">
            How Reo.Dev solves this for {companyName}
          </h2>
        </div>

        <div className="why-grid" style={{ marginTop: 40 }}>
          {items.map((item, i) => (
            <div key={i} className="why-card reveal">
              <div className="why-card-accent" />
              <div className="why-card-icon">{icons[i % icons.length]}</div>
              <h3>{item.feature}</h3>
              <p>{item.description}</p>
              <div className="why-card-value">
                <p><strong>Value for {companyName}:</strong> {item.value_to_company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
