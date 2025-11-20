"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useCryptoStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Bell, User, Activity } from "lucide-react";
// --- NEW IMPORT: We import the chart component here ---
import { LiveChart } from "@/components/ui/LiveChart"; 
// ----------------------------------------------------

// Mock Order Type
interface Order {
  id: string;
  price: number;
  amount: number;
  type: "buy" | "sell";
}

export default function DashboardPage() {
  const { connect, disconnect, isConnected, currentPrice } = useCryptoStore();
  const [orderBook, setOrderBook] = useState<Order[]>([]);

  useEffect(() => {
    connect();
    return () => disconnect();
  }, [connect, disconnect]);

  useEffect(() => {
    const generateOrders = (base: number) => {
      return Array.from({ length: 12 }).map((_, i) => ({
        id: Math.random().toString(36).substr(2, 9),
        price: base + (Math.random() * 50 - 25), 
        amount: parseFloat((Math.random() * 2).toFixed(4)),
        type: i < 6 ? "buy" : "sell" as "buy" | "sell",
      })).sort((a, b) => b.price - a.price);
    };

    const interval = setInterval(() => {
      if (currentPrice !== null) {
        setOrderBook(generateOrders(currentPrice));
      }
    }, 150);

    return () => clearInterval(interval);
  }, [currentPrice]);

  const bids = useMemo(() => orderBook.filter(o => o.type === 'buy').slice(0, 6).sort((a, b) => b.price - a.price), [orderBook]);
  const asks = useMemo(() => orderBook.filter(o => o.type === 'sell').slice(0, 6).sort((a, b) => a.price - b.price), [orderBook]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <header className="border-b border-slate-800 bg-slate-900/50 px-6 py-4 flex items-center justify-between backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Activity className="text-cyan-400 h-6 w-6" />
          <h1 className="text-xl font-bold tracking-tighter bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
            HyperFlash
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm mr-4">
            <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-slate-400">{isConnected ? 'System Online' : 'Disconnected'}</span>
          </div>
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-slate-800">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="outline" className="border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200">
            <User className="mr-2 h-4 w-4" />
            Trader_01
          </Button>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
        
        {/* Chart Area */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          <Card className="bg-slate-900 border-slate-800 h-[600px] flex flex-col">
            <CardHeader className="border-b border-slate-800 pb-3">
              <CardTitle className="text-slate-100 flex justify-between">
                <span>BTC/USD Perpetual</span>
                <span className="text-2xl font-mono text-cyan-400">
                  {isConnected ? `$${currentPrice?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || "..."}` : "---"}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0 relative">
              {/* --- CHART IMPLEMENTATION --- */}
              {/* This logic swaps the placeholder for the real chart */}
              {isConnected ? (
                  <LiveChart />
              ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center space-y-2 opacity-50">
                      <Activity className="h-16 w-16 mx-auto text-slate-600 animate-spin" />
                      <p className="text-slate-500 text-lg font-medium">Connecting to Real-time Stream...</p>
                      <p className="text-slate-600 text-sm">Waiting for server on ws://localhost:8080</p>
                    </div>
                  </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Order Book */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm uppercase tracking-wider text-slate-400">Order Book</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <Table>
                    <TableHeader className="bg-slate-950">
                        <TableRow className="hover:bg-transparent border-slate-800">
                            <TableHead className="text-right text-slate-400">Size (BTC)</TableHead>
                            <TableHead className="text-center text-slate-400">Price (USD)</TableHead>
                            <TableHead className="text-left text-slate-400">Size (BTC)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {asks.map((order, index) => (
                            <TableRow key={`ask-${index}`} className="border-slate-800 hover:bg-slate-800/50">
                                <TableCell className="text-right font-mono text-red-400/50">-</TableCell>
                                <TableCell className="text-center font-mono text-red-400">
                                    {order.price.toFixed(2)}
                                </TableCell>
                                <TableCell className="text-left font-mono text-slate-300">
                                    {order.amount.toFixed(4)}
                                </TableCell>
                            </TableRow>
                        ))}
                        
                        <TableRow className="border-slate-800 bg-slate-700/50 hover:bg-slate-700/50">
                             <TableCell colSpan={3} className="text-center text-xs text-slate-200 py-1">
                                 MID PRICE: {currentPrice?.toFixed(2) || "..."}
                             </TableCell>
                        </TableRow>
                        
                        {bids.map((order, index) => (
                            <TableRow key={`bid-${index}`} className="border-slate-800 hover:bg-slate-800/50">
                                <TableCell className="text-right font-mono text-slate-300">
                                    {order.amount.toFixed(4)}
                                </TableCell>
                                <TableCell className="text-center font-mono text-green-400">
                                    {order.price.toFixed(2)}
                                </TableCell>
                                <TableCell className="text-left font-mono text-green-400/50">-</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-wider text-slate-400">Place Order (REST API)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                    Buy BTC
                </Button>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                    Sell BTC
                </Button>
                <p className="text-xs text-slate-500 text-center">
                    (This mock form would use the REST API requirement for transactional requests)
                </p>
            </CardContent>
          </Card>
        </aside>
      </main>
    </div>
  );
}