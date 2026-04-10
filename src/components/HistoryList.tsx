import { Link } from 'react-router-dom';
import type { GeneratedOnePager } from '../types';
import { formatDate } from '../utils/helpers';
import { ExternalLink, Trash2 } from 'lucide-react';

interface HistoryListProps {
  items: GeneratedOnePager[];
  onDelete?: (slug: string) => void;
}

export default function HistoryList({ items, onDelete }: HistoryListProps) {
  if (items.length === 0) {
    return (
      <div className="history-empty">
        <div className="history-empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        </div>
        <p>No one-pagers generated yet</p>
        <p className="sub">Enter a company above to get started</p>
      </div>
    );
  }

  return (
    <div>
      {items.map((item) => (
        <div key={item.slug} className="history-item">
          <div className="history-left">
            <div className="history-avatar">
              {item.company_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="history-name">{item.company_name}</div>
              <div className="history-meta">{item.domain} · {formatDate(item.generated_at)}</div>
            </div>
          </div>
          <div className="history-right">
            <Link to={`/onepager/${item.slug}`} className="history-view-btn">
              View <ExternalLink style={{ width: 12, height: 12 }} />
            </Link>
            {onDelete && (
              <button className="history-del-btn" onClick={() => onDelete(item.slug)} title="Delete">
                <Trash2 style={{ width: 15, height: 15 }} />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
