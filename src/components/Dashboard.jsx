import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownRight, Activity, TrendingUp } from 'lucide-react';

const INITIAL_STOCKS = [
  { id: 'AAPL', name: 'Apple Inc.', price: 175.50, volatility: 0.02 },
  { id: 'GOOGL', name: 'Alphabet Inc.', price: 142.20, volatility: 0.03 },
  { id: 'TSLA', name: 'Tesla, Inc.', price: 238.45, volatility: 0.05 },
  { id: 'MSFT', name: 'Microsoft Corp.', price: 370.10, volatility: 0.015 },
  { id: 'AMZN', name: 'Amazon.com Inc.', price: 145.30, volatility: 0.025 },
];

const Dashboard = () => {
  const [stocks, setStocks] = useState(INITIAL_STOCKS);
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString());

  // INTENTIONAL PROBLEM 1: Memory Leak (Missing Cleanup)
  // INTENTIONAL PROBLEM 2: Business logic mixed with side effects
  useEffect(() => {
    setInterval(() => {
      console.log('Fetching market data update...');
      
      setStocks(currentStocks => 
        currentStocks.map(stock => {
          const change = (Math.random() - 0.5) * stock.volatility * 10;
          const newPrice = stock.price + (stock.price * (change / 100));
          return {
            ...stock,
            price: Number(newPrice.toFixed(2)),
            changePercent: Number(change.toFixed(2))
          };
        })
      );
      
      setLastUpdate(new Date().toLocaleTimeString());
    }, 3000);
  }, []);

  // INTENTIONAL PROBLEM 3: Expensive calculation on every render (should be memoized)
  const topPerformer = stocks.reduce((prev, current) => {
    return (prev.changePercent > current.changePercent) ? prev : current;
  }, stocks[0]);

  // This log helps the candidate see re-renders
  console.log('%c [RENDER] Dashboard component rendered ', 'background: #222; color: #bada55');

  return (
    <div className="space-y-8">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card">
          <p className="stat-label">Top Performer Today</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="stat-value text-accent-green">{topPerformer?.id || '---'}</p>
              <p className="text-sm text-slate-400">Current Yield: {topPerformer?.changePercent || 0}%</p>
            </div>
            <Activity className="w-8 h-8 text-accent-green opacity-20" />
          </div>
        </div>

        <div className="glass-card">
          <p className="stat-label">Market Volatility</p>
          <p className="stat-value text-accent-blue">Medium</p>
          <p className="text-sm text-slate-400">Stable session</p>
        </div>

        <div className="glass-card">
          <p className="stat-label">Last Transmission</p>
          <p className="stat-value text-slate-200">{lastUpdate}</p>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter">Syncing via WebSocket...</p>
        </div>
      </div>

      {/* Main Table Area - INTENTIONAL MESS: Component logic mixed with JSX */}
      <div className="glass-card overflow-hidden !p-0">
        <div className="px-6 py-4 border-b border-white/5 bg-white/[0.02] flex justify-between items-center">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent-blue" />
            Active Tickers
          </h2>
          <span className="text-xs text-slate-500 font-mono">Live Data Feed</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Asset</th>
                <th className="px-6 py-4 font-medium text-right">Price</th>
                <th className="px-6 py-4 font-medium text-right">Change (24h)</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {stocks.map((stock) => (
                <tr key={stock.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-200">{stock.id}</div>
                    <div className="text-xs text-slate-500">{stock.name}</div>
                  </td>
                  <td className="px-6 py-4 text-right font-mono font-medium">
                    ${stock.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className={`px-6 py-4 text-right font-mono ${stock.changePercent >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
                    <div className="flex items-center justify-end gap-1">
                      {stock.changePercent >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {Math.abs(stock.changePercent || 0).toFixed(2)}%
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-xs bg-accent-blue/10 hover:bg-accent-blue/20 text-accent-blue px-3 py-1.5 rounded-full font-bold transition-all opacity-0 group-hover:opacity-100">
                      TRADE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Tarea 2: El candidato deberá colocar VolatilityAlert aquí */}
      {/* <VolatilityAlert stocks={stocks} /> */}
    </div>
  );
};

export default Dashboard;
