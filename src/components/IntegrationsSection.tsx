import type { IntegrationsData } from '../types';
import { CheckCircle2, Zap, Send } from 'lucide-react';

const TOOLS = [
  'Salesforce', 'HubSpot', 'Marketo', 'LinkedIn', 'Outreach', 'Apollo', 'Salesloft',
  'RB2B', 'Segment', 'Mixpanel', 'Pipedrive', 'Zapier', 'API', 'Zoho', 'Slack',
];

interface Props {
  data: IntegrationsData;
}

export default function IntegrationsSection({ data }: Props) {
  return (
    <section className="integ-section" id="s-integrations">
      <span className="section-label label-blue">INTEGRATION</span>
      <h2 className="integ-heading">{data.heading}</h2>
      <p className="integ-sub">{data.subheading}</p>

      <div className="integ-tools-card">
        <h3>Seamless Integration with 30+ Tools</h3>
        <p>Sync identified buyers with your CRM, marketing automation platforms, and ad platforms to run targeted campaigns.</p>
        <div className="integ-pill-grid">
          {TOOLS.map((tool) => (
            <span key={tool} className="integ-pill">{tool}</span>
          ))}
        </div>
      </div>

      <div className="integ-usecase-grid">
        <div className="integ-usecase-card">
          <Zap size={24} className="integ-usecase-icon" />
          <h3>{data.sales_outreach.title}</h3>
          <p>{data.sales_outreach.description}</p>
          <ul className="integ-bullet-list">
            {data.sales_outreach.bullets.map((b, i) => (
              <li key={i}>
                <CheckCircle2 size={16} className="integ-check" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="integ-usecase-card">
          <Send size={24} className="integ-usecase-icon" />
          <h3>{data.marketing_campaigns.title}</h3>
          <p>{data.marketing_campaigns.description}</p>
          <ul className="integ-bullet-list">
            {data.marketing_campaigns.bullets.map((b, i) => (
              <li key={i}>
                <CheckCircle2 size={16} className="integ-check" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
