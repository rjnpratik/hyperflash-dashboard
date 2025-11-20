import { WebSocketServer } from 'ws';
// Port 8080 is common for WebSocket servers
const wss = new WebSocketServer({ port: 8080 });

console.log('🚀 WebSocket server started on ws://localhost:8080');

// Initial price for Random Walk (BTC/USD mock)
let currentPrice = 65000.00;

wss.on('connection', (ws) => {
  console.log('Client connected');

  // Send a new price and volume every 100 milliseconds
  const interval = setInterval(() => {
    // Random walk logic: flucutate between -0.2% and +0.2%
    const volatility = 0.002;
    // Calculate a small random change
    const change = currentPrice * (Math.random() * volatility * 2 - volatility);
    currentPrice += change;

    // The data payload must match the TickerData interface in the store
    const payload = {
      price: parseFloat(currentPrice.toFixed(2)),
      volume: Math.floor(Math.random() * 100) + 1, // Random volume 1-100
      timestamp: Date.now(),
    };

    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  }, 100);

  ws.on('close', () => {
    console.log('Client disconnected');
    clearInterval(interval);
  });
});