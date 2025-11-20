import { create } from 'zustand';

export interface TickerData {
  symbol: string;
  price: number;
  volume: number;
  trend: 'up' | 'down' | 'neutral';
}

interface Order {
  price: number;
  size: number;
  total: number; // accumulated sum
}

interface CryptoStore {
  isConnected: boolean;
  marketData: TickerData[]; 
  activeSymbol: string;     
  priceHistory: { price: number; timestamp: number }[]; 
  currentPrice: number | null; 
  
  // NEW: Add Order Book State
  orderBook: { bids: Order[]; asks: Order[] };

  connect: () => void;
  disconnect: () => void;
  setActiveSymbol: (symbol: string) => void;
}

// HELPER: Generate fake depth based on current price
const generateOrderBook = (price: number) => {
  const bids = [];
  const asks = [];
  
  // Generate 5 Asks (Sells) - Prices slightly ABOVE current
  let askSum = 0;
  for(let i = 0; i < 5; i++) {
    const size = Math.random() * 2;
    askSum += size;
    asks.push({
      price: price + (i + 1) * 0.5 + Math.random(), // Price goes UP
      size: size,
      total: askSum
    });
  }

  // Generate 5 Bids (Buys) - Prices slightly BELOW current
  let bidSum = 0;
  for(let i = 0; i < 5; i++) {
    const size = Math.random() * 2;
    bidSum += size;
    bids.push({
      price: price - (i + 1) * 0.5 - Math.random(), // Price goes DOWN
      size: size,
      total: bidSum
    });
  }

  return { bids, asks: asks.reverse() }; // Reverse asks so highest price is top (or bottom depending on UI preference)
};

export const useCryptoStore = create<CryptoStore>((set, get) => {
  let socket: WebSocket | null = null;

  return {
    isConnected: false,
    marketData: [],
    activeSymbol: 'BTC',
    priceHistory: [],
    currentPrice: null,
    orderBook: { bids: [], asks: [] }, // Initial empty state

    connect: () => {
      if (socket) return;
      socket = new WebSocket('ws://localhost:8080');

      socket.onopen = () => set({ isConnected: true });
      
      socket.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          
          if (message.data && Array.isArray(message.data)) {
            const list = message.data;
            set({ marketData: list });

            const currentSymbol = get().activeSymbol;
            const activeToken = list.find((t: any) => t.symbol === currentSymbol);

            if (activeToken) {
              // NEW: Generate dynamic order book based on new price
              const newOrderBook = generateOrderBook(activeToken.price);

              set((state) => ({
                currentPrice: activeToken.price,
                orderBook: newOrderBook, // Update the Order Book!
                priceHistory: [
                  ...state.priceHistory, 
                  { price: activeToken.price, timestamp: Date.now() }
                ].slice(-50)
              }));
            }
          }
        } catch (err) {
          console.error("Parse Error:", err);
        }
      };

      socket.onclose = () => set({ isConnected: false });
    },

    disconnect: () => {
      if (socket) socket.close();
      set({ isConnected: false });
    },

    setActiveSymbol: (symbol) => {
      set({ activeSymbol: symbol, priceHistory: [] });
    },
  };
});