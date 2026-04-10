import type { OverviewData } from '../types';
import { Eye, Target, Send } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  eye: Eye,
  target: Target,
  send: Send,
};

interface Props {
  data: OverviewData;
}

export default function CompanyOverview({ data }: Props) {
  return (
    <section className="overview-section" id="s-overview">
      <span className="section-label label-blue">OVERVIEW</span>
      <h2 className="overview-heading">{data.heading}</h2>
      <p className="overview-sub">{data.subheading}</p>

      <div className="overview-cards">
        {data.cards.map((card, i) => {
          const Icon = ICON_MAP[card.icon] || Eye;
          const colors = ['#6366f1', '#14b8a6', '#f59e0b'];
          return (
            <div key={i} className="overview-card">
              <div className="overview-card-icon" style={{ background: colors[i] + '15', color: colors[i] }}>
                <Icon size={22} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          );
        })}
      </div>

      <div className="overview-video-cta">
        <span className="overview-video-icon">▶</span>
        <span>See How It Works</span>
      </div>
    </section>
  );
}
