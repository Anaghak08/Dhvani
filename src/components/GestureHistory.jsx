import React from 'react';
import { useGesture } from '../context/GestureContext';
import { PlayCircle } from 'lucide-react';

export default function GestureHistory() {
  const { history } = useGesture();

  if (history.length === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center p-6 text-brand-dark/50 font-medium">
        No log entries yet. Waiting for interaction...
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col gap-4 overflow-y-auto pr-4 custom-scrollbar pb-4">
      {history.map((item, index) => {
        const isHighConfidence = item.confidence >= 75;
        
        return (
          <div 
            key={`${item.timestamp}-${index}`}
            className="flex items-center justify-between p-5 rounded-2xl bg-[#201A18] text-brand-beige shadow-lg hover:-translate-y-1 transition-transform cursor-default border border-white/5 group"
          >
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-brand-pink rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity" />
                <PlayCircle className="w-10 h-10 text-brand-pink relative z-10" />
              </div>
              
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-brand-pink font-semibold mb-1">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
                <span className="text-lg font-bold tracking-tight">
                  {item.gesture}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col items-end">
              <span className={`text-xl font-bold font-mono transition-colors ${isHighConfidence ? 'text-brand-beige group-hover:text-green-400' : 'text-red-400 group-hover:text-red-500'}`}>
                {item.confidence}%
              </span>
              <span className="text-xs text-brand-beige/50 font-medium">
                Accuracy
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
