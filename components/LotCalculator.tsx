import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { LotHistoryItem } from '../types';
import { APP_NAME } from '../constants';

interface LotCalculatorProps {
  onBack: () => void;
}

const LotCalculator: React.FC<LotCalculatorProps> = ({ onBack }) => {
  const [lotSize, setLotSize] = useState<string>('65');
  const [points, setPoints] = useState<string>('');
  const [customLots, setCustomLots] = useState<string>('1');
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useLocalStorage<LotHistoryItem[]>('lotCalcHistory', []);

  const handleCalculate = () => {
    const ls = parseFloat(lotSize);
    const p = parseFloat(points);
    const cl = parseFloat(customLots);

    if (isNaN(ls) || isNaN(p) || isNaN(cl) || p === 0) {
      setResult('Invalid input');
      return;
    }

    const total = ls * p * cl;
    const formattedResult = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(total);

    setResult(formattedResult);

    const newHistoryItem: LotHistoryItem = {
      id: new Date().toISOString(),
      calculation: `${ls} × ${p} × ${cl}`,
      result: formattedResult,
    };
    setHistory([newHistoryItem, ...history].slice(0, 10));
  };

  const handleReset = () => {
    setLotSize('65');
    setPoints('');
    setCustomLots('1');
    setResult(null);
  };
  
  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 w-full">
      <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 sm:p-8 box-glow relative">
        <button onClick={onBack} className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors text-sm">
          <i className="fas fa-arrow-left mr-2"></i>Back
        </button>
        <h2 className="text-xl font-bold text-center text-gradient text-glow mb-6">{APP_NAME}</h2>
        
        <form onSubmit={(e) => { e.preventDefault(); handleCalculate(); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Lot Size</label>
            <input type="number" value={lotSize} onChange={(e) => setLotSize(e.target.value)} className="w-full bg-gray-800/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 input-glow" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Points</label>
            <input type="number" value={points} onChange={(e) => setPoints(e.target.value)} placeholder="Enter points" className="w-full bg-gray-800/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 input-glow" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Custom Lots (optional)</label>
            <input type="number" value={customLots} onChange={(e) => setCustomLots(e.target.value)} className="w-full bg-gray-800/50 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 input-glow" />
          </div>
          
          <div className="flex items-center gap-4 pt-2">
            <button type="submit" className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-md hover:opacity-90 transition-opacity btn-glow">Calculate</button>
            <button type="button" onClick={handleReset} className="px-4 py-2 bg-gray-700/80 rounded-md hover:bg-gray-600/80 transition-colors">Reset</button>
          </div>
        </form>

        {result && (
          <div className="mt-6 text-center">
            <p className="text-gray-400">Total Value:</p>
            <p className="text-3xl font-bold text-gradient text-glow">{result}</p>
          </div>
        )}

        {history.length > 0 && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-semibold text-gray-300">History</h3>
              <button onClick={handleClearHistory} className="text-xs text-red-400 hover:text-red-300">Clear</button>
            </div>
            <ul className="space-y-1 max-h-24 overflow-y-auto pr-2 text-sm">
              {history.map(item => (
                <li key={item.id} className="flex justify-between text-gray-400">
                  <span>{item.calculation}</span>
                  <span className="text-white font-semibold">{item.result}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default LotCalculator;