import { create } from 'zustand';

// Export this interface so LiveChart.tsx can use it
export interface TickerData {
  price: number;
  volume: number;
  timestamp: number;
}

interface CryptoStore {
  isConnected: boolean;
  priceHistory: TickerData[];
  currentPrice: number | null;
  connect: () => void;
  disconnect: () => void;
}

export const useCryptoStore = create<CryptoStore>((set, get) => {
  let socket: WebSocket | null = null;

  return {
    isConnected: false,
    priceHistory: [],
    currentPrice: null,

    connect: () => {
      if (socket) return;

      socket = new WebSocket('ws://localhost:8080');

      socket.onopen = () => {
        set({ isConnected: true });
        console.log('WS Connected');
      };

      socket.onmessage = (event) => {
        const data: TickerData = JSON.parse(event.data);
        
        set((state) => {
          const newHistory = [...state.priceHistory, data].slice(-100);
          return { 
            priceHistory: newHistory,
            currentPrice: data.price
          };
        });
      };

      socket.onclose = () => {
        set({ isConnected: false });
        socket = null;
      };
      
      socket.onerror = (error) => {
        console.error('WS Error:', error);
        set({ isConnected: false });
      };
    },

    disconnect: () => {
      if (socket) {
        socket.close();
        socket = null;
      }
      set({ isConnected: false });
    },
  };
});