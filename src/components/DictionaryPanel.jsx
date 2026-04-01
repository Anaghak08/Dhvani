import React from 'react';
import { useGesture } from '../context/GestureContext';

export default function DictionaryPanel() {
  const { mockGestures } = useGesture();

  return (
    <section className="bg-brand-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-dark mb-4">Supported Vocabulary</h2>
          <p className="text-brand-dark/60 text-lg max-w-2xl mx-auto">
            The fundamental gestures trained in our current model. Test your matching accuracy against these static classes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {mockGestures.map((gesture) => (
            <div 
              key={gesture.id}
              className="flex flex-col items-center justify-center text-center group cursor-pointer"
            >
              <div className="w-32 h-32 mb-6 rounded-full bg-brand-white border-[3px] border-brand-dark/5 flex items-center justify-center group-hover:border-brand-pink group-hover:shadow-[0_15px_40px_rgba(242,182,192,0.4)] group-hover:-translate-y-3 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-pink/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-5xl relative z-10 transition-transform duration-300 group-hover:scale-110 drop-shadow-sm">
                  {gesture.image}
                </span>
              </div>
              <h4 className="text-xl font-bold text-brand-dark group-hover:text-brand-pink transition-colors">{gesture.name}</h4>
              <p className="text-xs uppercase tracking-widest text-brand-dark/40 mt-2 font-semibold">
                Class {gesture.id}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
