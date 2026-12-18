import { useMemo, useState } from 'react';
import { Calculator, DollarSign } from 'lucide-react';

export default function CostCalculator() {
  const [form, setForm] = useState({
    systemTokens: 500,
    queryTokens: 120,
    numberOfChunks: 4,
    tokensPerChunk: 250,
    historyTokens: 300,
    outputTokens: 350,
    requestsPerDay: 1000,
    inputPrice: 0.35,
    outputPrice: 1.05,
  });

  function updateField(key, value) {
    const parsed = Number(value);
    setForm((prev) => ({
      ...prev,
      [key]: Number.isNaN(parsed) || parsed < 0 ? 0 : parsed,
    }));
  }

  const metrics = useMemo(() => {
    const retrievedTokens = form.numberOfChunks * form.tokensPerChunk;
    const inputTokens =
      form.systemTokens + form.queryTokens + retrievedTokens + form.historyTokens;
    const totalTokensPerRequest = inputTokens + form.outputTokens;
    const dailyInputTokens = inputTokens * form.requestsPerDay;
    const dailyOutputTokens = form.outputTokens * form.requestsPerDay;
    const dailyTotalTokens = dailyInputTokens + dailyOutputTokens;
    const monthlyTotalTokens = dailyTotalTokens * 30;

    const inputCostPerReq = (inputTokens / 1_000_000) * form.inputPrice;
    const outputCostPerReq = (form.outputTokens / 1_000_000) * form.outputPrice;
    const totalCostPerReq = inputCostPerReq + outputCostPerReq;
    const dailyCost = totalCostPerReq * form.requestsPerDay;
    const monthlyCost = dailyCost * 30;

    return {
      retrievedTokens,
      inputTokens,
      totalTokensPerRequest,
      dailyInputTokens,
      dailyOutputTokens,
      dailyTotalTokens,
      monthlyTotalTokens,
      inputCostPerReq,
      outputCostPerReq,
      totalCostPerReq,
      dailyCost,
      monthlyCost,
    };
  }, [form]);

  return (
    <div className="grid-2">
      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <Calculator size={18} />
            <h2>Token Budget &amp; API Cost (`demo17.py`)</h2>
          </div>
        </div>

        <div className="form-grid">
          <label className="input-group">
            <span>System Prompt Tokens</span>
            <input
              type="number"
              value={form.systemTokens}
              onChange={(e) => updateField('systemTokens', e.target.value)}
            />
          </label>
          <label className="input-group">
            <span>User Query Tokens</span>
            <input
              type="number"
              value={form.queryTokens}
              onChange={(e) => updateField('queryTokens', e.target.value)}
            />
          </label>
          <label className="input-group">
            <span>Retrieved Chunks</span>
            <input
              type="number"
              value={form.numberOfChunks}
              onChange={(e) => updateField('numberOfChunks', e.target.value)}
            />
          </label>
          <label className="input-group">
            <span>Avg Tokens / Chunk</span>
            <input
              type="number"
              value={form.tokensPerChunk}
              onChange={(e) => updateField('tokensPerChunk', e.target.value)}
            />
          </label>
          <label className="input-group">
            <span>Chat History Tokens</span>
            <input
              type="number"
              value={form.historyTokens}
              onChange={(e) => updateField('historyTokens', e.target.value)}
            />
          </label>
          <label className="input-group">
            <span>Expected Output Tokens</span>
            <input
              type="number"
              value={form.outputTokens}
              onChange={(e) => updateField('outputTokens', e.target.value)}
            />
          </label>
          <label className="input-group">
            <span>Requests / Day</span>
            <input
              type="number"
              value={form.requestsPerDay}
              onChange={(e) => updateField('requestsPerDay', e.target.value)}
            />
          </label>
          <label className="input-group">
            <span>Input Price ($ / 1M tokens)</span>
            <input
              type="number"
              step="0.01"
              value={form.inputPrice}
              onChange={(e) => updateField('inputPrice', e.target.value)}
            />
          </label>
          <label className="input-group">
            <span>Output Price ($ / 1M tokens)</span>
            <input
              type="number"
              step="0.01"
              value={form.outputPrice}
              onChange={(e) => updateField('outputPrice', e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="stack">
        <div className="grid-2">
          <div className="stat-card">
            <div className="stat-label">Input Tokens / Req</div>
            <div className="stat-value">{metrics.inputTokens.toLocaleString()}</div>
            <div className="stat-meta">
              Includes {metrics.retrievedTokens.toLocaleString()} retrieved RAG tokens
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Tokens / Req</div>
            <div className="stat-value">{metrics.totalTokensPerRequest.toLocaleString()}</div>
            <div className="stat-meta">Input + Output tokens</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <DollarSign size={18} />
              <h2>Volume &amp; Cost Breakdown</h2>
            </div>
          </div>
          <div className="kv-list">
            <div className="kv-row">
              <span>Daily Input Tokens</span>
              <code>{metrics.dailyInputTokens.toLocaleString()}</code>
            </div>
            <div className="kv-row">
              <span>Daily Output Tokens</span>
              <code>{metrics.dailyOutputTokens.toLocaleString()}</code>
            </div>
            <div className="kv-row">
              <span>Daily Total Tokens</span>
              <code>{metrics.dailyTotalTokens.toLocaleString()}</code>
            </div>
            <div className="kv-row">
              <span>Monthly Total Tokens (30d)</span>
              <code>{metrics.monthlyTotalTokens.toLocaleString()}</code>
            </div>
            <div className="kv-row">
              <span>Cost per Request</span>
              <code>${metrics.totalCostPerReq.toFixed(6)}</code>
            </div>
            <div className="kv-row">
              <span>Daily Estimated Cost</span>
              <code>${metrics.dailyCost.toFixed(4)}</code>
            </div>
            <div className="kv-row highlight">
              <span>Monthly Estimated Cost (30d)</span>
              <code>${metrics.monthlyCost.toFixed(2)}</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
