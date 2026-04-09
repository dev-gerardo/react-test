import React from 'react';
import Dashboard from './components/Dashboard';
import { Layout, TrendingUp, ShieldAlert } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Layout className="w-6 h-6 text-accent-blue" />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent-blue">Corporate Terminal</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white">
            Market <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-green">Intelligence</span>
          </h1>
          <p className="text-slate-400 mt-2 max-w-xl">
            Real-time stock monitoring and volatility analysis dashboard. Optimized for senior engineering evaluation.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="glass-card flex items-center gap-4 py-3 px-6">
            <div className="p-2 bg-accent-green/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-accent-green" />
            </div>
            <div>
              <p className="stat-label mb-0">Market State</p>
              <p className="text-sm font-bold text-accent-green">OPEN</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        <Dashboard />
      </main>

      <footer className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
        &copy; 2026 ISOL Technical Assessment &bull; Senior Frontend React JS
      </footer>
    </div>
  );
}

export default App;
