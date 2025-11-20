"use client";
import React from 'react';
import { useCryptoStore } from '@/store/useStore';

export const TokenTable = () => {
  const { marketData, activeSymbol, setActiveSymbol } = useCryptoStore();

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950/50">
      <table className="w-full text-sm text-left text-slate-400">
        <thead className="text-xs uppercase bg-slate-900 text-slate-400">
          <tr>
            <th className="px-6 py-3">Token</th>
            <th className="px-6 py-3">Price (USD)</th>
            <th className="px-6 py-3">Volume</th>
            <th className="px-6 py-3">Trend</th>
          </tr>
        </thead>
        <tbody>
          {marketData.map((token) => (
            <tr 
              key={token.symbol}
              onClick={() => setActiveSymbol(token.symbol)}
              className={`border-b border-slate-800 cursor-pointer hover:bg-slate-800/50 transition-colors ${
                activeSymbol === token.symbol ? 'bg-slate-800/80' : ''
              }`}
            >
              <td className="px-6 py-4 font-medium text-white">{token.symbol}</td>
              <td className={`px-6 py-4 font-mono ${
                token.trend === 'up' ? 'text-green-400' : 
                token.trend === 'down' ? 'text-red-400' : 'text-slate-200'
              }`}>
                ${token.price.toFixed(2)}
              </td>
              <td className="px-6 py-4">{token.volume.toLocaleString()}</td>
              <td className="px-6 py-4">
                {token.trend === 'up' ? '🚀' : token.trend === 'down' ? '🔻' : '➖'}
              </td>
            </tr>
          ))}
          {marketData.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-4 text-center">Loading Market Data...</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};