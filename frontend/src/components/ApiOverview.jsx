import { useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Play,
  Server,
  Sparkles,
  Terminal,
  WifiOff,
} from 'lucide-react';
import { FALLBACK_DATA, testEndpoint } from '../api/tutorApi';

const BACKEND_ENDPOINTS = [
  { path: '/', label: 'Home', description: 'Welcome message from FastAPI root route' },
  { path: '/demo', label: 'Demo', description: 'Returns KL University affiliation message' },
  { path: '/askquestion', label: 'Ask Question', description: 'Sample LLM question & answer pair' },
  { path: '/student', label: 'Single Student', description: 'Returns primary student record (Ram)' },
  { path: '/students', label: 'All Students', description: 'Returns enrolled DSA student list' },
];

const PROJECT_MODULES = [
  {
    folder: 'backend/main.py',
    title: 'FastAPI Core Server',
    detail: '5 REST endpoints running via Uvicorn on 127.0.0.1:2027 (AI Tutor v1.0.0).',
    tag: 'FastAPI',
  },
  {
    folder: 'backend/LLMDemo.py',
    title: 'Gemini LLM Client',
    detail: 'Interactive Q&A using google-genai SDK (gemini-3.5-flash) and .env config.',
    tag: 'Gemini API',
  },
  {
    folder: 'backend/tokenization/',
    title: 'Tokenization Demos (1–17)',
    detail: 'Word/char splitting, SentencePiece Unigram, BPE, GPT-2 mask & API cost calculator.',
    tag: 'NLP & BPE',
  },
  {
    folder: 'backend/transformerdemo/',
    title: 'Transformer Demos (18–27)',
    detail: 'GPT-2 token + positional embeddings, attention flow, and greedy text generation.',
    tag: 'PyTorch',
  },
];

export default function ApiOverview({ backendOnline, homeMessage, demoMessage, onNavigate }) {
  const [selectedEndpoint, setSelectedEndpoint] = useState('/');
  const [apiResponse, setApiResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleRunEndpoint(path) {
    setSelectedEndpoint(path);
    setLoading(true);
    const result = await testEndpoint(path);
    const fallbackKey = path === '/' ? 'home' : path.slice(1);
    setApiResponse({
      path,
      live: result.ok,
      payload: result.ok ? result.data : FALLBACK_DATA[fallbackKey],
      error: result.ok ? null : result.error,
    });
    setLoading(false);
  }

  return (
    <div className="stack-lg">
      <section className="hero-card">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>AI Tutor PBL Project • v1.0.0</span>
        </div>
        <h1>{homeMessage || 'Welcome to AI Tutor Project'}</h1>
        <p className="hero-desc">
          Interactive React workspace for <strong>{demoMessage || 'KL University'}</strong> —
          connected to your FastAPI backend (<code>127.0.0.1:2027</code>), Gemini Q&amp;A,
          Tokenization Labs (<code>demo1</code>–<code>demo17</code>), and Transformer Pipeline.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => onNavigate('tutor')}
          >
            Open AI Tutor Q&amp;A
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate('tokenization')}
          >
            Launch Tokenization Lab
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate('calculator')}
          >
            API Cost Calculator
          </button>
        </div>
      </section>

      <section className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Server size={18} />
              <h2>FastAPI Endpoint Explorer</h2>
            </div>
            <span className={`badge ${backendOnline ? 'badge-success' : 'badge-warn'}`}>
              {backendOnline ? (
                <>
                  <CheckCircle2 size={13} /> Connected
                </>
              ) : (
                <>
                  <WifiOff size={13} /> Fallback Preview
                </>
              )}
            </span>
          </div>
          <p className="muted">
            Click any route from <code>backend/main.py</code> to test live JSON output.
          </p>

          <div className="endpoint-list">
            {BACKEND_ENDPOINTS.map((ep) => (
              <button
                key={ep.path}
                type="button"
                className={`endpoint-item ${selectedEndpoint === ep.path ? 'selected' : ''}`}
                onClick={() => handleRunEndpoint(ep.path)}
              >
                <div>
                  <div className="endpoint-route">
                    <span className="method-pill">GET</span>
                    <code>{ep.path}</code>
                  </div>
                  <div className="endpoint-desc">{ep.description}</div>
                </div>
                <Play size={15} />
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Terminal size={18} />
              <h2>Response Inspector</h2>
            </div>
            <code className="muted">GET {selectedEndpoint}</code>
          </div>

          <div className="code-box">
            {loading ? (
              <pre>Fetching {selectedEndpoint} from FastAPI...</pre>
            ) : apiResponse ? (
              <pre>{JSON.stringify(apiResponse.payload, null, 2)}</pre>
            ) : (
              <pre>{JSON.stringify(FALLBACK_DATA.home, null, 2)}</pre>
            )}
          </div>

          {apiResponse && !apiResponse.live && (
            <div className="info-banner">
              Backend server is not running locally. Start it to receive live responses:
              <code>.\venv\Scripts\python.exe backend\main.py</code>
            </div>
          )}
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div className="card-title">
            <Code2 size={18} />
            <h2>Backend Modules Mapped to This UI</h2>
          </div>
        </div>
        <div className="grid-4">
          {PROJECT_MODULES.map((mod) => (
            <div key={mod.folder} className="module-card">
              <span className="tag-pill">{mod.tag}</span>
              <h3>{mod.title}</h3>
              <code className="module-path">{mod.folder}</code>
              <p>{mod.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
