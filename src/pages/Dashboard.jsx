import React from 'react';
import { useGesture } from '../context/GestureContext';
import { Activity, RadioReceiver } from 'lucide-react';

import LiveGesture from '../components/LiveGesture';
import GestureHistory from '../components/GestureHistory';
import AnalyticsPanel from '../components/AnalyticsPanel';
import ControlsPanel from '../components/ControlsPanel';
import DictionaryPanel from '../components/DictionaryPanel';

export default function Dashboard() {
  const { connected, setConnected, loggingEnabled, setLoggingEnabled } = useGesture();

  return (
    <div className="min-h-screen bg-brand-white text-brand-textDark font-sans">
      
      {/* Top Navbar */}
      <nav className="bg-brand-beige px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center border-2 border-brand-pink shadow-md">
            <Activity className="w-5 h-5 text-brand-beige" />
          </div>
          <span className="text-xl font-bold tracking-tight text-brand-dark hidden sm:block">DHAVANI</span>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLoggingEnabled(!loggingEnabled)}
            className="hidden sm:block px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-dark/60 border border-brand-dark/20 rounded-full hover:bg-brand-dark/5 transition-colors"
          >
            {loggingEnabled ? "Logging: ON" : "Logging: OFF"}
          </button>
          
          <button 
            onClick={() => setConnected(!connected)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded shadow-lg transition-all text-xs sm:text-sm font-semibold uppercase tracking-wide
              ${!connected ? 'bg-brand-pink text-brand-dark hover:bg-opacity-90 shadow-brand-pink/30' : 'bg-red-500 text-white hover:bg-red-600 shadow-red-500/30'}
            `}
          >
            <RadioReceiver className="w-4 h-4" />
            {!connected ? 'Connect Feed' : 'Disconnect'}
          </button>
        </div>
      </nav>

      {/* Hero Header Section */}
      <section className="relative bg-brand-dark w-full pt-16 pb-40 px-6 lg:px-20 overflow-visible wave-bottom">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-pink/10 rounded-full blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-brand-beige/5 rounded-full blur-3xl opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          
          {/* Left Hero Text */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-brand-pink font-semibold uppercase tracking-widest text-sm mb-4">
              Real-time Inference Engine
            </p>
            <h1 className="text-5xl lg:text-7xl font-bold text-brand-beige leading-tight mb-6">
              Track hand signs instantly. 
            </h1>
            <p className="text-brand-beige/70 text-lg max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed font-light">
              Experience flawless real-time recognition. Stand back, perform a sign, and watch the system match it accurately on your screen.
            </p>
          </div>

          {/* Right Hero Visual = LiveGesture */}
          <div className="flex-1 w-full max-w-md lg:max-w-none pt-10">
            <LiveGesture />
          </div>
        </div>
      </section>

      {/* Overlapping Analytics */}
      <AnalyticsPanel />

      {/* Main Single Page Content Area */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Recent History Component */}
          <div className="lg:col-span-2 h-[550px] w-full bg-[#181312] p-8 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/10 blur-[40px] rounded-full pointer-events-none" />
            
            <h4 className="text-brand-beige font-semibold mb-6 flex items-center justify-between z-10">
              <span className="text-2xl tracking-tight">Recent Inference Log</span>
              <span className="text-xs uppercase tracking-widest text-brand-beige/50 font-normal">Auto-updating</span>
            </h4>
            
            <div className="flex-1 overflow-hidden relative z-10">
              <GestureHistory />
            </div>
          </div>

          {/* Controls Panel Component */}
          <div className="lg:col-span-1">
            <ControlsPanel />
          </div>
          
        </div>
      </section>

      {/* Dictionary Embedded */}
      <hr className="border-t border-brand-dark/5" />
      <DictionaryPanel />
      
    </div>
  );
}
