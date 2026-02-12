import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5179;
const POLYGON_API_KEY = process.env.POLYGON_API_KEY;

if (!POLYGON_API_KEY) {
  console.warn('Missing POLYGON_API_KEY in .env');
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// Get last trade for a symbol
app.get('/api/last-trade/:symbol', async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const url = `https://api.polygon.io/v2/last/trade/${symbol}?apiKey=${POLYGON_API_KEY}`;
    const resp = await fetch(url);
    const data = await resp.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch last trade' });
  }
});

// Aggregates (1m) for chart
app.get('/api/aggs/:symbol', async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const now = new Date();
    const to = now.toISOString().slice(0, 10);
    const fromDate = new Date(now.getTime() - 1000 * 60 * 60 * 6);
    const from = fromDate.toISOString().slice(0, 10);
    const url = `https://api.polygon.io/v2/aggs/ticker/${symbol}/range/1/minute/${from}/${to}?adjusted=true&sort=asc&limit=5000&apiKey=${POLYGON_API_KEY}`;
    const resp = await fetch(url);
    const data = await resp.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch aggregates' });
  }
});

const server = app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

// WebSocket proxy to Polygon
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (client) => {
  if (!POLYGON_API_KEY) {
    client.send(JSON.stringify({ type: 'error', message: 'Missing POLYGON_API_KEY' }));
    client.close();
    return;
  }

  const polygon = new WebSocket('wss://socket.polygon.io/stocks');

  polygon.onopen = () => {
    polygon.send(JSON.stringify({ action: 'auth', params: POLYGON_API_KEY }));
  };

  polygon.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      client.send(JSON.stringify(msg));
    } catch {
      client.send(event.data);
    }
  };

  polygon.onerror = () => {
    client.send(JSON.stringify({ type: 'error', message: 'Polygon socket error' }));
  };

  client.on('message', (message) => {
    // expects { action: 'subscribe', params: 'T.SPY,T.AAPL' }
    try {
      const parsed = JSON.parse(message.toString());
      if (parsed?.action && parsed?.params) {
        polygon.send(JSON.stringify(parsed));
      }
    } catch {
      // ignore
    }
  });

  client.on('close', () => {
    polygon.close();
  });
});
