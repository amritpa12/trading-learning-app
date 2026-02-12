import { useEffect, useState } from 'react';

const KEY = 'watchlist';

export default function Watchlist() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = () => {
    const s = input.trim().toUpperCase();
    if (!s || items.includes(s)) return;
    setItems([...items, s]);
    setInput('');
  };

  const remove = (s) => setItems(items.filter((i) => i !== s));

  return (
    <div>
      <div className="card">
        <h2>Watchlist</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="AAPL" />
          <button onClick={add}>Add</button>
        </div>
      </div>
      <div className="card">
        <ul className="list">
          {items.length === 0 && <li>No symbols yet.</li>}
          {items.map((s) => (
            <li key={s} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>{s}</span>
              <button onClick={() => remove(s)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
