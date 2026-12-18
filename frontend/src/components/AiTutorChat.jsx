import { useEffect, useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import { getAskQuestion } from '../api/tutorApi';

const KNOWLEDGE_BASE = [
  {
    keywords: ['llm', 'large language model'],
    answer:
      'Large Language Model (LLM) — as returned by `/askquestion` in `backend/main.py`. LLMs are deep neural networks (usually Transformers like GPT-2 or Gemini) trained on huge text corpora to understand and generate human-like language.',
  },
  {
    keywords: ['token', 'tokenization', 'bpe', 'sentencepiece', 'unigram'],
    answer:
      'Tokenization splits raw text into smaller units (words, characters, or subwords like BPE and SentencePiece Unigram). In this repo, `demo1.py`–`demo16.py` cover word splitting, character iteration, BPE merges, SentencePiece, and GPT-2 attention masks.',
  },
  {
    keywords: ['transformer', 'gpt', 'embedding', 'attention', 'position'],
    answer:
      'In `backend/transformerdemo/` (`demo18.py`–`demo27.py`), GPT-2 converts token IDs into token embeddings (`wte`) plus positional embeddings (`wpe`), passes them through self-attention layers, and generates next tokens autoregressively.',
  },
  {
    keywords: ['cost', 'budget', 'price', 'chunk', 'rag'],
    answer:
      'Token Budget & Cost (`demo17.py`) calculates total input tokens (`system + query + retrieved_chunks * tokens_per_chunk + history`) plus output tokens, then estimates per-request, daily, and 30-day API cost per million tokens.',
  },
  {
    keywords: ['dsa', 'student', 'kl', 'university', 'fastapi'],
    answer:
      'The FastAPI backend (`backend/main.py`) runs on port `2027` for KL University and serves enrolled DSA students (Ram, sita, klu) along with `/demo` and `/askquestion`.',
  },
];

function generateTutorReply(question, apiSample) {
  const q = question.toLowerCase();
  if (q.includes('what is llm') && apiSample) {
    return `${apiSample.Answer} (Live response from GET /askquestion: "${apiSample.message}" → "${apiSample.Answer}")`;
  }

  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => q.includes(kw))) {
      return entry.answer;
    }
  }

  return `Great question about "${question}"! This AI Tutor connects to FastAPI (/askquestion) and Gemini (gemini-3.5-flash in backend/LLMDemo.py). Try asking about LLMs, Tokenization, BPE, Transformers, GPT-2 Embeddings, API Cost Budget, or DSA Students.`;
}

const SUGGESTED_PROMPTS = [
  'What is LLM?',
  'Explain Tokenization & BPE',
  'How do GPT-2 Embeddings work?',
  'How is API token cost calculated?',
];

export default function AiTutorChat({ backendOnline }) {
  const [apiSample, setApiSample] = useState(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: 'Welcome to AI Tutor! Ask a question below or test the `/askquestion` endpoint from `backend/main.py` and topics from `LLMDemo.py`.',
    },
  ]);

  useEffect(() => {
    let active = true;
    getAskQuestion().then((res) => {
      if (active) {
        setApiSample(res.data);
      }
    });
    return () => {
      active = false;
    };
  }, [backendOnline]);

  function handleAsk(promptText) {
    const query = (promptText ?? input).trim();
    if (!query) return;

    const userMsg = { id: Date.now(), role: 'user', text: query };
    const botMsg = {
      id: Date.now() + 1,
      role: 'assistant',
      text: generateTutorReply(query, apiSample),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!promptText) {
      setInput('');
    }
  }

  return (
    <div className="grid-2 chat-layout">
      <div className="card chat-card">
        <div className="card-header">
          <div className="card-title">
            <Bot size={18} />
            <h2>AI Tutor Interactive Q&amp;A</h2>
          </div>
          <span className="tag-pill">gemini-3.5-flash / FastAPI</span>
        </div>

        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.role}`}>
              <div className="chat-avatar">
                {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className="chat-text">{msg.text}</div>
            </div>
          ))}
        </div>

        <div className="prompt-chips">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="chip-btn"
              onClick={() => handleAsk(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          className="chat-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk();
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question (e.g., What is LLM?)..."
          />
          <button type="submit" className="btn-primary">
            <Send size={15} />
            <span>Ask</span>
          </button>
        </form>
      </div>

      <div className="stack">
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Sparkles size={18} />
              <h2>Backend `/askquestion` Snapshot</h2>
            </div>
          </div>
          <p className="muted">
            Direct payload served by <code>GET /askquestion</code> in <code>backend/main.py</code>:
          </p>
          <div className="code-box">
            <pre>{JSON.stringify(apiSample || { message: 'what is LLM', Answer: 'Large Language Model' }, null, 2)}</pre>
          </div>
        </div>

        <div className="card">
          <h3>Gemini CLI Script (`backend/LLMDemo.py`)</h3>
          <p className="muted">
            To run live Gemini responses in your terminal using your <code>backend/.env</code> key:
          </p>
          <div className="code-box">
            <pre>{`cd backend\n..\\venv\\Scripts\\python.exe LLMDemo.py`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
