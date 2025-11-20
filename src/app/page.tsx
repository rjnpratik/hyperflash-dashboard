"use client";
import { useEffect } from 'react'; // Don't forget this!
import { LiveChart } from '@/components/ui/LiveChart';
import { TokenTable } from '@/components/ui/TokenTable';
import { useCryptoStore } from '@/store/useStore'; // Import your store

export default function Dashboard() {
  // Connect to store
  const { connect, orderBook, currentPrice } = useCryptoStore();

  // Ensure we connect on mount
  useEffect(() => {
    connect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* ... Header stays the same ... */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
         {/* ... copy your header code here ... */}
      </header>

      <main className="max-w-[1600px] mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* LEFT SIDE */}
        <div className="lg:col-span-8 flex flex-col gap-4">
           {/* ... Chart and Table code stays the same ... */}
             <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-1 h-[500px] relative overflow-hidden">
                 <LiveChart />
             </div>
             <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
                <TokenTable />
             </div>
        </div>

        {/* RIGHT: Order Book & Actions */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
              <h3 className="text-sm font-bold text-slate-400">ORDER BOOK</h3>
            </div>
            
            <div className="flex-1 space-y-1 font-mono text-xs">
               <div className="grid grid-cols-3 text-slate-500 mb-2 text-[10px]">
                 <span>Size</span><span className="text-center">Price (USD)</span><span className="text-right">Sum</span>
               </div>
               
               {/* DYNAMIC SELLS (ASKS) - Red */}
               {/* We map the store data instead of MOCK_SELLS */}
               {orderBook.asks.map((item, i) => (
                 <div key={`ask-${i}`} className="grid grid-cols-3 hover:bg-slate-800/50 cursor-pointer">
                   <span className="text-slate-300">{item.size.toFixed(4)}</span>
                   <span className="text-red-400 text-center">{item.price.toFixed(2)}</span>
                   <span className="text-right text-slate-500">{item.total.toFixed(2)}</span>
                 </div>
               ))}
               
               {/* CENTER PRICE */}
               <div className="py-2 text-center text-lg font-bold text-white border-y border-slate-800 my-2 transition-colors duration-200">
                 {currentPrice ? `$${currentPrice.toFixed(2)}` : 'Loading...'}
               </div>

               {/* DYNAMIC BUYS (BIDS) - Green */}
               {orderBook.bids.map((item, i) => (
                 <div key={`bid-${i}`} className="grid grid-cols-3 hover:bg-slate-800/50 cursor-pointer">
                   <span className="text-slate-300">{item.size.toFixed(4)}</span>
                   <span className="text-green-400 text-center">{item.price.toFixed(2)}</span>
                   <span className="text-right text-slate-500">{item.total.toFixed(2)}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* ... Buttons stay the same ... */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
             {/* ... copy your buttons here ... */}
          </div>
        </div>

      </main>
    </div>
  );
}