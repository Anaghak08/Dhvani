import React, { createContext, useContext, useState, useEffect } from 'react';

const GestureContext = createContext(null);

const MOCK_GESTURES = [
  { id: '1', name: 'Thumbs Up', image: '👍' },
  { id: '2', name: 'Peace', image: '✌️' },
  { id: '3', name: 'Open Palm', image: '🖐️' },
  { id: '4', name: 'Fist', image: '✊' },
  { id: '5', name: 'Okay', image: '👌' },
  { id: '6', name: 'Stop', image: '🛑' },
  { id: '7', name: 'Point Up', image: '☝️' },
  { id: '8', name: 'Love', image: '🤟' },
  { id: '9', name: 'Call Me', image: '🤙' },
  { id: '10', name: 'Rock On', image: '🤘' }
];

export const GestureProvider = ({ children }) => {
  const [currentData, setCurrentData] = useState({
    gesture: MOCK_GESTURES[0].name,
    confidence: 95,
    timestamp: new Date().toISOString(),
    latency: 85
  });
  
  const [history, setHistory] = useState([]);
  const [loggingEnabled, setLoggingEnabled] = useState(true);
  const [connected, setConnected] = useState(true);
  
  // Advanced features
  const [threshold, setThreshold] = useState(75);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  
  // Analytics State
  const [analytics, setAnalytics] = useState({
    totalCount: 0,
    cumulativeConfidence: 0,
    validMatches: 0
  });

  useEffect(() => {
    if (!connected) return;

    const interval = setInterval(() => {
      const g = MOCK_GESTURES[Math.floor(Math.random() * MOCK_GESTURES.length)];
      const conf = Math.floor(Math.random() * 50) + 50; // 50 to 99
      const newLatency = Math.floor(Math.random() * 80) + 40; // 40ms to 120ms
      
      const newData = {
        gesture: g.name,
        confidence: conf,
        timestamp: new Date().toISOString(),
        latency: newLatency
      };
      
      setCurrentData(newData);
      
      if (loggingEnabled) {
        setHistory(prev => [newData, ...prev].slice(0, 20)); // Keep up to 20 per requirements
        
        setAnalytics(prev => {
          const newCount = prev.totalCount + 1;
          const newCumulative = prev.cumulativeConfidence + conf;
          const isMatch = conf >= threshold;
          return {
            totalCount: newCount,
            cumulativeConfidence: newCumulative,
            validMatches: isMatch ? prev.validMatches + 1 : prev.validMatches
          };
        });

        if (voiceEnabled && window.speechSynthesis && conf >= threshold) {
          // Speak gesture name if it passes threshold
          const utterance = new SpeechSynthesisUtterance(g.name);
          utterance.rate = 1.2;
          window.speechSynthesis.speak(utterance);
        }
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [connected, loggingEnabled, voiceEnabled, threshold]);

  const avgConfidence = analytics.totalCount > 0 
    ? Math.round(analytics.cumulativeConfidence / analytics.totalCount) 
    : 0;
    
  const accuracy = analytics.totalCount > 0 
    ? Math.round((analytics.validMatches / analytics.totalCount) * 100) 
    : 0;

  const exportLogs = (format = 'json') => {
    if (history.length === 0) return alert("No logs to export!");
    
    let content, type;
    if (format === 'json') {
      content = JSON.stringify(history, null, 2);
      type = 'application/json';
    } else {
      // CSV
      const headers = "Timestamp,Gesture,Confidence\n";
      const rows = history.map(h => `${h.timestamp},"${h.gesture}",${h.confidence}`).join("\n");
      content = headers + rows;
      type = 'text/csv';
    }
    
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gesture_logs.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <GestureContext.Provider value={{ 
      currentData, 
      history, 
      loggingEnabled, setLoggingEnabled, 
      connected, setConnected,
      threshold, setThreshold,
      voiceEnabled, setVoiceEnabled,
      analytics: {
        totalCount: analytics.totalCount,
        avgConfidence,
        accuracy
      },
      exportLogs,
      mockGestures: MOCK_GESTURES 
    }}>
      {children}
    </GestureContext.Provider>
  );
};

export const useGesture = () => {
  const context = useContext(GestureContext);
  if (!context) throw new Error('useGesture must be used within a GestureProvider');
  return context;
};
