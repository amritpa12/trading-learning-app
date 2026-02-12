export default function Learn() {
  return (
    <div>
      <div className="card">
        <h2>Learn Trading & Investing</h2>
        <p>Start with risk management and market structure before any strategy.</p>
        <div className="tag">Beginner</div>
        <div className="tag">Risk</div>
        <div className="tag">Psychology</div>
      </div>

      <div className="grid">
        <div className="card">
          <h3>1) Risk First</h3>
          <ul>
            <li>Use position sizing (1–2% risk per trade).</li>
            <li>Always set a stop-loss.</li>
            <li>Track every trade in a journal.</li>
          </ul>
        </div>
        <div className="card">
          <h3>2) Market Basics</h3>
          <ul>
            <li>Trend, range, and volatility.</li>
            <li>Support/resistance and volume.</li>
            <li>Timeframes: align higher + lower.</li>
          </ul>
        </div>
        <div className="card">
          <h3>3) Common Strategies</h3>
          <ul>
            <li>Trend following</li>
            <li>Breakout/retest</li>
            <li>Mean reversion</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h3>Next: Paper Trading</h3>
        <p>Practice without real money. Treat it like a real account: same rules, same emotions.</p>
      </div>
    </div>
  );
}
