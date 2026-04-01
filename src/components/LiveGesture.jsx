import React from 'react';
import { useGesture } from '../context/GestureContext';
import ConfidenceBar from './ConfidenceBar';
import { ScanFace, CheckCircle2, AlertTriangle, Wifi } from 'lucide-react';

export default function LiveGesture() {
  const { currentData, connected, threshold } = useGesture();
  const [pulse, setPulse] = React.useState(false);
  
  React.useEffect(() => {
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 300);
    return () => clearTimeout(t);
  }, [currentData.timestamp]);

  const isValid = currentData.confidence >= threshold;

  return (
    <div className="bg-gradient-to-br from-brand-darker to-brand-dark rounded-[2.5rem] p-8 lg:p-12 shadow-2xl border border-white/5 relative overflow-hidden flex flex-col items-center text-center w-full max-w-lg mx-auto">
      
      {/* Glows */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-pink/10 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-beige/5 blur-[80px] rounded-full pointer-events-none" />

      {/* Top Indicators */}
      <div className="w-full flex justify-between items-center mb-8 z-10">
        <div className="flex bg-black/30 rounded-full border border-white/10 overflow-hidden divide-x divide-white/10">
          <div className="px-3 py-1.5 text-brand-beige text-[10px] uppercase font-bold flex items-center gap-1.5">
            <Wifi className="w-3 h-3" />
            {currentData.latency}ms
          </div>
          <div className="px-3 py-1.5 text-brand-pink text-[10px] uppercase font-bold flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-brand-pink shadow-[0_0_8px_rgba(242,182,192,0.8)]' : 'bg-red-500'} ${pulse ? 'scale-150 transition-transform' : ''}`} />
            {connected ? 'Syncing' : 'No Data'}
          </div>
        </div>
        
        {/* Status Feedback */}
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${isValid ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
          {isValid ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
          {isValid ? 'Valid' : 'Low Conf'}
        </div>
      </div>

      <div className="w-24 h-24 mb-6 bg-black/20 rounded-full flex items-center justify-center border border-white/5 shadow-inner z-10">
        <ScanFace className="w-10 h-10 text-brand-pink" />
      </div>

      <div className="z-10 w-full mb-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-brand-beige mb-2 tracking-tight">
          {currentData.gesture}
        </h2>
      </div>

      <div className="w-full z-10">
        <ConfidenceBar confidence={currentData.confidence} />
      </div>
    </div>
  );
}
