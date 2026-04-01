import React from 'react';
import { useGesture } from '../context/GestureContext';
import { Target, TrendingUp, Layers } from 'lucide-react';

export default function AnalyticsPanel() {
  const { analytics } = useGesture();

  const metrics = [
    {
      label: "Total Gestures",
      value: analytics.totalCount,
      icon: <Layers className="w-6 h-6 text-brand-pink" />,
      desc: "Processed in current session"
    },
    {
      label: "Average Match",
      value: `${analytics.avgConfidence}%`,
      icon: <TrendingUp className="w-6 h-6 text-green-400" />,
      desc: "Confidence rate"
    },
    {
      label: "System Accuracy",
      value: `${analytics.accuracy}%`,
      icon: <Target className="w-6 h-6 text-brand-beige" />,
      desc: "Valid threshold crossings"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-20 -mt-16 w-full max-w-7xl mx-auto px-6">
      {metrics.map((metric, i) => (
        <div key={i} className="bg-brand-darker border border-white/5 rounded-[2rem] p-6 shadow-2xl flex items-center gap-6 transform hover:-translate-y-1 transition-transform group">
          <div className="w-16 h-16 rounded-full bg-black/20 flex items-center justify-center border border-white/5 group-hover:bg-brand-pink/10 transition-colors">
            {metric.icon}
          </div>
          <div>
            <div className="text-3xl font-bold font-mono text-brand-white tracking-tight">{metric.value}</div>
            <div className="text-sm font-semibold uppercase tracking-widest text-brand-beige/70 mt-1">{metric.label}</div>
            <div className="text-xs text-brand-beige/40 font-medium mt-1">{metric.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
