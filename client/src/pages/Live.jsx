import { useEffect, useMemo, useRef, useState } from 'react';
import { createChart } from 'lightweight-charts';

export default function Live() {
  const [symbol, setSymbol] = useState('SPY');
  const [last, setLast] = useState(null);
  const [status, setStatus] = useState('disconnected');
  const chartRef = useRef(null);
  const seriesRef = useRef(null);
  const wsRef = useRef(null);

  const upperSymbol = useMemo(() => symbol.trim().toUpperCase(), [symbol]);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = createChart(chartRef.current, {
      layout: { background: { color: '#121821' }, textColor: '#e2e8f0' },
      grid: { vertLines: { color: '#1f2937' }, horzLines: { color: '#1f2937' } },
      width: chartRef.current.clientWidth,
      height: 360,
    });
    const series = chart.addCandlestickSeries({
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderVisible: false,
      wickUpColor: '#22c55e',
      wickDownColor: '#ef4444',
    });
    seriesRef.current = series;

    const resize = () => chart.applyOptions({ width: chartRef.current.clientWidth });
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    const load = async () => {
      const resp = await fetch(`/api/aggs/${upperSymbol}`);
      const data = await resp.json();
      if (data?.results && seriesRef.current) {
        const candles = data.results.map((d) => ({
          time: Math.floor(d.t / 1000),
          open: d.o,
          high: d.h,
          low: d.l,
          close: d.c,
        }));
        seriesRef.current.setData(candles);
      }
    };
    load();
  }, [upperSymbol]);

  useEffect(() => {
    const ws = new WebSocket(`${location.origin.replace('http', 'ws')}/ws`);
    wsRef.current = ws;

    ws.onopen = () => {
      setStatus('connected');
      ws.send(JSON.stringify({ action: 'subscribe', params: `T.${upperSymbol}` }));
    };

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (Array.isArray(msg)) {
          const trade = msg.find((m) => m.ev === 'T');
          if (trade) {
            setLast({ price: trade.p, size: trade.s, time: trade.t });
          }
        }
      } catch {
        // ignore
      }
    };

    ws.onclose = () => setStatus('disconnected');

    return () => ws.close();
  }, [upperSymbol]);

  return (
    <div>
      <div className="card">
        <h2>Live Market</h2>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <input value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="SPY" />
          <span className="tag">{status}</span>
          {last && <span>Last: ${last.price?.toFixed?.(2)} ({last.size} shares)</span>}
        </div>
      </div>
      <div className="card">
        <div ref={chartRef} className="chart" />
      </div>
    </div>
  );
}
