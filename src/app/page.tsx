"use client";

import { useEffect } from 'react';
import { LiveChart } from '@/components/ui/LiveChart';
import { TokenTable } from '@/components/ui/TokenTable';
import { useCryptoStore } from '@/store/useStore';

export default function Dashboard() {
  // Connect to store
  const { connect, orderBook, currentPrice } = useCryptoStore();

  // Ensure we connect on mount
  useEffect(() => {
    connect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* --- HEADER (RESTORED) --- */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Logo Icon */}
            <div className="h-6 w-6 bg-cyan-500 rounded-sm rotate-45 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              HyperFlash
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-2 text-green-400 bg-green-400/10 px-2 py-1 rounded border border-green-400/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              System Online
            </span>
            <div className="bg-slate-800 px-3 py-1.5 rounded text-slate-300 flex items-center gap-2 border border-slate-700">
              <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
              Trader_01
            </div>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-[1600px] mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* LEFT COLUMN: Chart & Table */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          {/* Chart Section */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-1 h-[500px] relative overflow-hidden shadow-2xl">
             <div className="absolute top-4 left-4 z-10 pointer-events-none">
               <h2 className="text-lg font-bold text-white flex items-center gap-2">
                 BTC/USD <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/50 border border-cyan-900 px-1.5 py-0.5 rounded tracking-wider">PERP</span>
               </h2>
             </div>
             <LiveChart />
          </div>
          
          {/* Market Overview Section */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 shadow-lg">
            <h3 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
              Market Overview
            </h3>
            <TokenTable />
          </div>
        </div>

        {/* RIGHT COLUMN: Order Book & Actions */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* Order Book Section */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 h-[400px] flex flex-col shadow-lg">
            <div className="flex justify-between items-center mb-3 border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Order Book</h3>
              <span className="text-[10px] text-slate-600 font-mono">Spread: 0.01%</span>
            </div>
            
            <div className="flex-1 space-y-0.5 font-mono text-xs overflow-hidden">
               <div className="grid grid-cols-3 text-slate-600 mb-2 text-[10px] uppercase tracking-wide font-bold">
                 <span>Size</span><span className="text-center">Price (USD)</span><span className="text-right">Sum</span>
               </div>
               
               {/* DYNAMIC SELLS (ASKS) - Red */}
               <div className="flex flex-col-reverse justify-end h-[140px] overflow-hidden">
                 {orderBook.asks.map((item, i) => (
                   <div key={`ask-${i}`} className="grid grid-cols-3 hover:bg-slate-800/50 cursor-pointer transition-colors relative group">
                     <span className="text-slate-400 relative z-10">{item.size.toFixed(4)}</span>
                     <span className="text-red-400 text-center relative z-10">{item.price.toFixed(2)}</span>
                     <span className="text-right text-slate-500 relative z-10">{item.total.toFixed(2)}</span>
                     {/* Depth Visual Bar */}
                     <div 
                        className="absolute top-0 right-0 bottom-0 bg-red-500/5 z-0 transition-all duration-300" 
                        style={{ width: `${(item.size / 2) * 100}%` }}
                     />
                   </div>
                 ))}
               </div>
               
               {/* CENTER PRICE TICKER */}
               <div className="py-3 text-center text-xl font-bold text-white border-y border-slate-800 my-1 bg-slate-900/80 backdrop-blur flex justify-center items-center gap-2">
                 {currentPrice ? (
                    <>
                      ${currentPrice.toFixed(2)}
                      <span className="flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                      </span>
                    </>
                 ) : (
                    <span className="text-slate-500 text-sm animate-pulse">Connecting...</span>
                 )}
               </div>

               {/* DYNAMIC BUYS (BIDS) - Green */}
               <div className="h-[140px] overflow-hidden">
                 {orderBook.bids.map((item, i) => (
                   <div key={`bid-${i}`} className="grid grid-cols-3 hover:bg-slate-800/50 cursor-pointer transition-colors relative group">
                     <span className="text-slate-400 relative z-10">{item.size.toFixed(4)}</span>
                     <span className="text-green-400 text-center relative z-10">{item.price.toFixed(2)}</span>
                     <span className="text-right text-slate-500 relative z-10">{item.total.toFixed(2)}</span>
                     {/* Depth Visual Bar */}
                     <div 
                        className="absolute top-0 right-0 bottom-0 bg-green-500/5 z-0 transition-all duration-300" 
                        style={{ width: `${(item.size / 2) * 100}%` }}
                     />
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* BUY / SELL ACTIONS (RESTORED) */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 shadow-lg">
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-green-500 hover:bg-green-600 text-slate-950 font-bold py-3.5 rounded-lg transition-all active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:shadow-[0_0_25px_rgba(34,197,94,0.4)] flex flex-col items-center leading-none gap-1">
                <span className="text-sm">Buy / Long</span>
                <span className="text-[10px] opacity-70 font-mono">Market Order</span>
              </button>
              <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-lg transition-all active:scale-95 shadow-[0_0_20px_rgba(239,68,68,0.2)] hover:shadow-[0_0_25px_rgba(239,68,68,0.4)] flex flex-col items-center leading-none gap-1">
                <span className="text-sm">Sell / Short</span>
                <span className="text-[10px] opacity-70 font-mono">Market Order</span>
              </button>
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-slate-500 font-mono px-1">
                <span>Avail: 0.0450 BTC</span>
                <span>Lev: 20x</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}