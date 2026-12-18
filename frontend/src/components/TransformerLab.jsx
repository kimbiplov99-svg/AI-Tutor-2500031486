import { ArrowRight, Cpu, Layers } from 'lucide-react';

const TRANSFORMER_STEPS = [
  {
    file: 'demo15.py & demo18.py',
    stage: '1. Tokenization & IDs',
    desc: 'GPT-2 AutoTokenizer converts a prompt into subword tokens, numeric token IDs, and an attention mask (1 = real token, 0 = padding).',
  },
  {
    file: 'demo18.py – demo21.py',
    stage: '2. Token + Positional Embeddings',
    desc: 'Token embeddings (`model.wte`) are summed with positional embeddings (`model.wpe`) so the transformer understands word order.',
  },
  {
    file: 'demo22.py – demo26.py',
    stage: '3. Self-Attention & Hidden States',
    desc: 'Multi-head causal self-attention weights context across previous tokens and computes contextual hidden representations.',
  },
  {
    file: 'demo27.py',
    stage: '4. GPT2LMHeadModel Generation',
    desc: 'Autoregressive decoding generates continuation tokens (`max_new_tokens=20`, `do_sample=False`) and decodes back to readable text.',
  },
];

export default function TransformerLab() {
  return (
    <div className="stack-lg">
      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <Cpu size={18} />
            <h2>Transformer &amp; GPT-2 Pipeline (`backend/transformerdemo/`)</h2>
          </div>
          <span className="tag-pill">demo18.py – demo27.py</span>
        </div>
        <p className="muted">
          Visual walkthrough of how the PyTorch + HuggingFace GPT-2 scripts in your backend
          transform text into embeddings and generated completions.
        </p>

        <div className="pipeline-grid">
          {TRANSFORMER_STEPS.map((item, index) => (
            <div key={item.stage} className="pipeline-step">
              <div className="pipeline-top">
                <span className="tag-pill">{item.file}</span>
                {index < TRANSFORMER_STEPS.length - 1 && (
                  <ArrowRight size={16} className="muted" />
                )}
              </div>
              <h3>{item.stage}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <Layers size={18} />
            <h2>Quick Run Commands (Backend Demos)</h2>
          </div>
        </div>
        <div className="code-box">
          <pre>{`# Start FastAPI server (port 2027)
.\\venv\\Scripts\\python.exe backend\\main.py

# Run GPT-2 Embedding Demo
.\\venv\\Scripts\\python.exe backend\\transformerdemo\\demo18.py

# Run GPT-2 Text Generation Demo
.\\venv\\Scripts\\python.exe backend\\transformerdemo\\demo27.py`}</pre>
        </div>
      </div>
    </div>
  );
}
