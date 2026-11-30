import { useState } from 'react';
import axios from 'axios';
import RenderChart from './RenderChart';
import './App.css';

export default function App() {
  const [question, setQuestion] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    if (loading || !question.trim()) return;
    setLoading(true);

    try {
      const res = await axios.post('/api/ask', { question });
      setHistory(prev => [...prev, { question, result: res.data }]);
    } catch (err) {
      const status = err.response?.status;
      const detail = err.response?.data?.error;
      const error = status === 400 && typeof detail === 'string'
        ? detail
        : 'QueryAI could not finish that request. Try again in a moment.';
      setHistory(prev => [...prev, { question, error }]);
    }

    setQuestion('');
    setLoading(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAsk();
  }

  return (
    <div className="app">
      <div className="header">
        <h1>🧠 QueryAI</h1>
        <p>Ask anything about your data in plain English</p>
      </div>

      <div className="chat-area">
        {history.length === 0 && (
          <div className="examples">
            <p>Try asking:</p>
            <span onClick={() => setQuestion('Show monthly revenue')}>📊 Show monthly revenue</span>
            <span onClick={() => setQuestion('Which department has highest salary?')}>💰 Highest salary by department</span>
            <span onClick={() => setQuestion('Predict revenue for next 3 months')}>📈 Predict revenue for the next 3 months</span>
          </div>
        )}

        {history.map((item, i) => (
          <div key={i} className="chat-item">
            <div className="question">🙋 {item.question}</div>
            <div className="answer">
              {item.error && <p className="error">{item.error}</p>}
              {item.result && (
                <>
                  {item.result.sql && (
                    <p className="sql">SQL: {item.result.sql}</p>
                  )}
                  {item.result.message && (
                    <p className="insight-msg">{item.result.message}</p>
                  )}
                  {item.result.predictions && (
                    <RenderChart
                      data={item.result.predictions}
                      chartType="line"
                      x="x"
                      y="y"
                    />
                  )}
                  {item.result.rows && item.result.display === 'chart' && (
                    <RenderChart
                      data={item.result.rows}
                      chartType={item.result.chartType}
                      x={item.result.x}
                      y={item.result.y}
                    />
                  )}
                  {item.result.rows?.length > 0 && item.result.display === 'table' && (
                    <table>
                      <thead>
                        <tr>{Object.keys(item.result.rows[0]).map(k => <th key={k}>{k}</th>)}</tr>
                      </thead>
                      <tbody>
                        {item.result.rows.map((row, j) => (
                          <tr key={j}>{Object.values(row).map((v, k) => <td key={k}>{v}</td>)}</tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {item.result.insights && (
                    <ul className="insights">
                      {item.result.insights.map((ins, k) => <li key={k}>{ins}</li>)}
                    </ul>
                  )}
                  {item.result.inverseResult && (
                    <p className="insight-msg">
                      🎯 Required {item.result.inverseResult.xLabel}: <strong>{Math.round(item.result.inverseResult.requiredX)}</strong>
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        ))}

        {loading && <div className="loading">⏳ Thinking...</div>}
      </div>

      <div className="input-area">
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about your data..."
          disabled={loading}
          maxLength={500}
        />
        <button onClick={handleAsk} disabled={loading}>Ask</button>
      </div>
    </div>
  );
}