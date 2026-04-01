import React from 'react';
import { useGesture } from '../context/GestureContext';
import { DownloadCloud, Settings2, Mic } from 'lucide-react';

export default function ControlsPanel() {
  const { 
    threshold, setThreshold, 
    voiceEnabled, setVoiceEnabled, 
    exportLogs 
  } = useGesture();

  return (
    <div className="bg-brand-white rounded-3xl p-8 border border-brand-dark/5 shadow-xl shadow-brand-dark/5">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-brand-beige rounded-2xl">
          <Settings2 className="w-5 h-5 text-brand-dark" />
        </div>
        <h3 className="text-xl font-bold text-brand-dark">System Controls</h3>
      </div>

      <div className="space-y-8">
        {/* Threshold Slider */}
        <div>
          <div className="flex justify-between items-end mb-3">
            <label className="text-sm font-semibold text-brand-dark uppercase tracking-wide">
              Confidence Threshold
            </label>
            <span className="text-xl font-bold font-mono text-brand-pink">{threshold}%</span>
          </div>
          <input 
            type="range" 
            min="50" 
            max="95" 
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full h-2 bg-brand-beige rounded-lg appearance-none cursor-pointer accent-brand-pink"
          />
          <p className="text-xs text-brand-dark/50 mt-2 font-medium">
            Gestures below this score will be marked as invalid (Red).
          </p>
        </div>

        <hr className="border-t border-brand-dark/10" />

        {/* Voice Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-brand-dark uppercase tracking-wide flex items-center gap-2">
              <Mic className="w-4 h-4" /> Voice Feedback
            </div>
            <p className="text-xs text-brand-dark/50 mt-1 font-medium">Text-to-speech for valid gestures</p>
          </div>
          <button 
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${voiceEnabled ? 'bg-brand-pink' : 'bg-brand-beige'}`}
          >
            <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${voiceEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>

        <hr className="border-t border-brand-dark/10" />

        {/* Export Logs */}
        <div>
          <label className="block text-sm font-semibold text-brand-dark uppercase tracking-wide mb-3">
            Data Extraction
          </label>
          <div className="flex gap-3">
            <button 
              onClick={() => exportLogs('json')}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-dark text-brand-beige text-xs font-bold uppercase tracking-widest hover:bg-brand-pink transition-colors"
            >
              <DownloadCloud className="w-4 h-4" /> JSON
            </button>
            <button 
              onClick={() => exportLogs('csv')}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-beige text-brand-dark text-xs font-bold uppercase tracking-widest hover:bg-brand-pink transition-colors"
            >
              <DownloadCloud className="w-4 h-4" /> CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
