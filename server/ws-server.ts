import { WebSocket, WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

// 1. Define the tokens we want to trade
const TOKENS = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT'];

// Helper to generate random price movements
const getPrice = (base: number) => {
  const change = (Math.random() * 2 - 1) * 0.2; // Small 0.2% fluctuation
  return parseFloat((base + change).toFixed(2));
};

// 2. Create initial state for ALL tokens
let marketData = TOKENS.map(symbol => ({
  symbol,
  price: symbol === 'BTC' ? 65000 : symbol === 'ETH' ? 3500 : Math.random() * 100,
  volume: Math.floor(Math.random() * 10000),
  trend: 'neutral'
}));

wss.on('connection', (ws: WebSocket) => {
  console.log('Client connected');

  // Send immediate snapshot
  ws.send(JSON.stringify({ type: 'SNAPSHOT', data: marketData }));

  const interval = setInterval(() => {
    // Update prices for ALL tokens
    marketData = marketData.map(token => {
      const newPrice = getPrice(token.price);
      return {
        ...token,
        trend: newPrice > token.price ? 'up' : 'down',
        price: newPrice
      };
    });

    // Broadcast the FULL LIST to the frontend
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'UPDATE', data: marketData }));
    }
  }, 1000); // 200 milli second updates (Simulates realistic ticker)

  ws.on('close', () => clearInterval(interval));
});

console.log('🚀 WebSocket Server running on ws://localhost:8080');