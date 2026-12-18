import {
  Activity,
  Bot,
  Calculator,
  Cpu,
  GraduationCap,
  Layers,
  RefreshCw,
  Scissors,
  Users,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview & API', icon: Layers },
  { id: 'tutor', label: 'AI Tutor Q&A', icon: Bot },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'tokenization', label: 'Tokenization Lab', icon: Scissors },
  { id: 'calculator', label: 'Cost Calculator', icon: Calculator },
  { id: 'transformers', label: 'Transformer Pipeline', icon: Cpu },
];

export default function Navbar({
  activeTab,
  onSelectTab,
  backendOnline,
  checkingBackend,
  onRefreshBackend,
  universityLabel,
}) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={22} />
          </div>
          <div>
            <div className="brand-title">AI Tutor</div>
            <div className="brand-sub">
              {universityLabel || 'KL University'} • GenAI PBL Project
            </div>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-tab ${activeTab === id ? 'active' : ''}`}
              onClick={() => onSelectTab(id)}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="status-area">
          <div
            className={`status-pill ${backendOnline ? 'online' : 'offline'}`}
            title={
              backendOnline
                ? 'Connected to FastAPI backend at 127.0.0.1:2027'
                : 'Backend offline — showing local preview data. Start backend/main.py on port 2027.'
            }
          >
            <Activity size={14} />
            <span>{backendOnline ? 'FastAPI :2027 Live' : 'Preview Mode'}</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onRefreshBackend}
            disabled={checkingBackend}
            title="Re-check FastAPI backend connection"
          >
            <RefreshCw size={15} className={checkingBackend ? 'spin' : ''} />
          </button>
        </div>
      </div>
    </header>
  );
}
