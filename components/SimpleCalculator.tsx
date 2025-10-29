import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SimpleHistoryItem } from '../types';

interface SimpleCalculatorProps {
  onBack: () => void;
}

const SimpleCalculator: React.FC<SimpleCalculatorProps> = ({ onBack }) => {
  const [input, setInput] = useState<string>('0');
  const [history, setHistory] = useLocalStorage<SimpleHistoryItem[]>('simpleCalcHistory', []);

  const handleInput = (value: string) => {
    if (input === '0' && value !== '.') setInput(value);
    else if (input === 'Error') setInput(value);
    else setInput(input + value);
  };

  const handleOperator = (operator: string) => {
    if (input === 'Error') return;
    const lastChar = input.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar)) {
      setInput(input.slice(0, -1) + operator);
    } else {
      setInput(input + operator);
    }
  };

  const handleClear = () => {
    setInput('0');
  };

  const handleDelete = () => {
    if (input === 'Error') {
      setInput('0');
      return;
    }
    const newStr = input.slice(0, -1);
    setInput(newStr.length === 0 ? '0' : newStr);
  };
  
  const handleCalculate = () => {
    if (input === 'Error') return;
    try {
      // Avoid using eval directly for security. A safer evaluation is preferred.
      // For this controlled environment, we sanitize to a degree.
      // A more robust solution would be a proper expression parser.
      const sanitizedInput = input.replace(/[^0-9+\-*/.]/g, '');
      const result = new Function('return ' + sanitizedInput)();
      
      if (typeof result !== 'number' || !isFinite(result)) {
        throw new Error("Invalid calculation");
      }
      
      const resultString = String(result);
      
      const newHistoryItem: SimpleHistoryItem = {
        id: new Date().toISOString(),
        expression: input,
        result: resultString,
      };
      setHistory([newHistoryItem, ...history].slice(0, 10));
      setInput(resultString);
    } catch (error) {
      setInput('Error');
    }
  };

  const buttons = [
    'C', 'DEL', '%', '/',
    '7', '8', '9', '*',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '='
  ];
  
  const handleButtonClick = (btn: string) => {
    switch (btn) {
      case 'C': handleClear(); break;
      case 'DEL': handleDelete(); break;
      case '=': handleCalculate(); break;
      case '+':
      case '-':
      case '*':
      case '/':
        handleOperator(btn); break;
      case '.':
        if (!input.includes('.')) handleInput(btn);
        break;
      case '%':
        try {
          const result = new Function('return ' + input + '/100')();
          if (isFinite(result)) {
            setInput(String(result));
          }
        } catch(e) { /* ignore */ }
        break;
      default: handleInput(btn); break;
    }
  };
  
  const getButtonClass = (btn: string) => {
    if (['/', '*', '-', '+', '='].includes(btn)) return 'bg-purple-600/80 hover:bg-purple-500/80';
    if (['C', 'DEL', '%'].includes(btn)) return 'bg-cyan-600/80 hover:bg-cyan-500/80';
    return 'bg-gray-700/50 hover:bg-gray-600/50';
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 w-full">
      <div className="w-full max-w-sm bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-4 box-glow relative">
        <button onClick={onBack} className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors text-sm">
          <i className="fas fa-arrow-left mr-2"></i>Back
        </button>
        <div className="w-full h-24 bg-gray-800/50 rounded-lg mb-4 p-4 text-right flex items-end justify-end">
          <span className="text-4xl text-white font-light break-all">{input}</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((btn) => (
             <button key={btn} onClick={() => handleButtonClick(btn)} className={`h-16 rounded-lg text-2xl transition-all duration-200 focus:outline-none active:scale-95 ${getButtonClass(btn)} ${btn === '0' ? 'col-span-2' : ''}`}>
              {btn === 'DEL' ? <i className="fas fa-backspace"></i> : btn}
            </button>
          ))}
        </div>
        
        {history.length > 0 && (
          <div className="mt-4">
             <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-semibold text-gray-300">History</h3>
              <button onClick={() => setHistory([])} className="text-xs text-red-400 hover:text-red-300">Clear</button>
            </div>
            <ul className="space-y-1 max-h-24 overflow-y-auto pr-2 text-sm text-right">
              {history.map(item => (
                <li key={item.id} className="text-gray-400">
                  {item.expression} = <span className="text-white font-semibold">{item.result}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimpleCalculator;