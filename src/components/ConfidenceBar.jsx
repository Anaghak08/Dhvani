import React from 'react';
import { useGesture } from '../context/GestureContext';

export default function ConfidenceBar({ confidence }) {
  const { threshold } = useGesture();
  const isValid = confidence >= threshold;
  
  const colorClass = isValid 
    ? "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]" 
    : "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]";
  
  return (
    <div className="w-full mt-4">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-bold uppercase tracking-widest text-brand-beige/70">
          Match Confidence
        </span>
        <span className={`text-xl font-bold font-mono ${isValid ? 'text-green-400' : 'text-red-400'}`}>
          {confidence}%
        </span>
      </div>
      <div className="h-2.5 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
        <div 
          className={`h-full rounded-full transition-all duration-300 ease-out ${colorClass}`}
          style={{ width: `${confidence}%` }}
        />
      </div>
      <div className="flex justify-between w-full mt-2 text-[10px] text-brand-beige/40 font-bold uppercase tracking-widest">
        <span>0%</span>
        <span>Threshold: {threshold}%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
