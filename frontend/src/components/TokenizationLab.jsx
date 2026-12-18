import { useMemo, useState } from 'react';
import { BarChart3, Scissors, Type } from 'lucide-react';

const PRESET_SENTENCES = [
  'I Love Learning Python',
  'I am playing cricket',
  'What is artificial intelligence?',
  'I love learning python and building useful language models',
];

export default function TokenizationLab() {
  const [text, setText] = useState('I Love Learning Python');
  const [mode, setMode] = useState('words');

  const analysis = useMemo(() => {
    const activeText = text || 'I Love Learning Python';
    const wordTokens = activeText.trim() ? activeText.trim().split(/\s+/) : [];
    const charTokens = Array.from(activeText);

    const tokenFreqMap = {};
    for (const tok of wordTokens) {
      tokenFreqMap[tok] = (tokenFreqMap[tok] || 0) + 1;
    }

    const pairFreqMap = {};
    for (let i = 0; i < wordTokens.length - 1; i += 1) {
      const pair = `(${wordTokens[i]}, ${wordTokens[i + 1]})`;
      pairFreqMap[pair] = (pairFreqMap[pair] || 0) + 1;
    }

    return {
      activeText,
      length: activeText.length,
      upper: activeText.toUpperCase(),
      lower: activeText.toLowerCase(),
      wordTokens,
      charTokens,
      tokenFreq: Object.entries(tokenFreqMap),
      pairFreq: Object.entries(pairFreqMap),
    };
  }, [text]);

  return (
    <div className="stack-lg">
      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <Scissors size={18} />
            <h2>Interactive Tokenization Lab (`demo1.py` – `demo16.py`)</h2>
          </div>
          <div className="filter-group">
            <button
              type="button"
              className={`chip-btn ${mode === 'words' ? 'active' : ''}`}
              onClick={() => setMode('words')}
            >
              Word Tokens (demo1)
            </button>
            <button
              type="button"
              className={`chip-btn ${mode === 'chars' ? 'active' : ''}`}
              onClick={() => setMode('chars')}
            >
              Character Tokens (demo2)
            </button>
          </div>
        </div>

        <label className="field-label" htmlFor="tokenizer-input">
          Enter Sentence
        </label>
        <input
          id="tokenizer-input"
          className="full-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="I Love Learning Python"
        />

        <div className="prompt-chips">
          {PRESET_SENTENCES.map((sample) => (
            <button
              key={sample}
              type="button"
              className="chip-btn"
              onClick={() => setText(sample)}
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-4">
        <div className="stat-card">
          <div className="stat-label">Original Length</div>
          <div className="stat-value">{analysis.length}</div>
          <div className="stat-meta">Characters incl. spaces</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Word Tokens</div>
          <div className="stat-value">{analysis.wordTokens.length}</div>
          <div className="stat-meta">Whitespace split()</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Unique Words</div>
          <div className="stat-value">{analysis.tokenFreq.length}</div>
          <div className="stat-meta">Vocabulary count</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Adjacent Pairs</div>
          <div className="stat-value">{analysis.pairFreq.length}</div>
          <div className="stat-meta">Bigram transitions</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Type size={18} />
              <h2>String Transforms &amp; Token Chips</h2>
            </div>
          </div>

          <div className="kv-list">
            <div className="kv-row">
              <span>Original Text:</span>
              <code>{analysis.activeText}</code>
            </div>
            <div className="kv-row">
              <span>UPPERCASE:</span>
              <code>{analysis.upper}</code>
            </div>
            <div className="kv-row">
              <span>lowercase:</span>
              <code>{analysis.lower}</code>
            </div>
          </div>

          <h3 className="sub-heading">
            {mode === 'words'
              ? `Word Tokens (${analysis.wordTokens.length})`
              : `Character Tokens (${analysis.charTokens.length})`}
          </h3>

          <div className="token-grid">
            {(mode === 'words' ? analysis.wordTokens : analysis.charTokens).map((tok, idx) => (
              <span key={`${tok}-${idx}`} className="token-chip">
                <span className="token-idx">{idx}</span>
                <span>{tok === ' ' ? '␠ (space)' : tok}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <BarChart3 size={18} />
              <h2>Token &amp; Pair Frequencies (`demo13` / `demo16`)</h2>
            </div>
          </div>

          <h3 className="sub-heading">Word Frequency</h3>
          <div className="freq-list">
            {analysis.tokenFreq.map(([token, count]) => (
              <div key={token} className="freq-row">
                <code>{token}</code>
                <span className="pill-neutral">{count}</span>
              </div>
            ))}
          </div>

          <h3 className="sub-heading">Adjacent Token Pairs</h3>
          <div className="freq-list">
            {analysis.pairFreq.length === 0 ? (
              <p className="muted">Enter at least 2 words to view adjacent pairs.</p>
            ) : (
              analysis.pairFreq.map(([pair, count]) => (
                <div key={pair} className="freq-row">
                  <code>{pair}</code>
                  <span className="pill-neutral">{count}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
