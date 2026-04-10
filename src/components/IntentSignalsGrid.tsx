import type { IntentSignalsData, IntentSignalCard } from '../types';
import {
  Globe, FileText, Activity, UserCheck, Layers,
  GitBranch, Cpu, Shuffle, MessageSquare, Link2, Briefcase,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  globe: Globe,
  'file-text': FileText,
  activity: Activity,
  'user-check': UserCheck,
  layers: Layers,
  github: GitBranch,
  cpu: Cpu,
  shuffle: Shuffle,
  'message-square': MessageSquare,
  linkedin: Link2,
  briefcase: Briefcase,
};

function SignalCard({ card }: { card: IntentSignalCard }) {
  const Icon = ICON_MAP[card.icon] || Globe;
  return (
    <div className="isig-card">
      <div className="isig-icon-wrap">
        <Icon size={22} />
      </div>
      <h4 className="isig-card-title">{card.title}</h4>
      <p className="isig-card-desc">{card.description}</p>
    </div>
  );
}

interface Props {
  data: IntentSignalsData;
}

export default function IntentSignalsGrid({ data }: Props) {
  return (
    <section className="isig-section" id="s-signals">
      <span className="section-label label-green">INTENT SIGNALS</span>
      <h2 className="isig-heading">{data.heading}</h2>
      <p className="isig-sub">{data.subheading}</p>

      <span className="isig-group-label">1ST PARTY SIGNALS</span>
      <div className="isig-grid isig-grid-5">
        {data.first_party.map((card, i) => (
          <SignalCard key={i} card={card} />
        ))}
      </div>

      <span className="isig-group-label">3RD PARTY SIGNALS</span>
      <div className="isig-grid isig-grid-6">
        {data.third_party.map((card, i) => (
          <SignalCard key={i} card={card} />
        ))}
      </div>
    </section>
  );
}
