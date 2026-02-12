# Trading Learning App

A simple learning-focused trading app with real-time quotes (Polygon), charts, and a local watchlist.

## Features
- Learn page (basic trading/investing concepts)
- Live quotes + candlestick chart
- Watchlist (stored in localStorage)

## Setup

### Server
```bash
cd server
npm install
cp .env.example .env
# set POLYGON_API_KEY
npm run dev
```

### Client
```bash
cd client
npm install
npm run dev
```

Client runs at http://localhost:5173 and proxies API/WS to the server.

## Notes
- Free Polygon tier has rate limits.
- Real-time WebSocket uses Polygon's stocks socket.
