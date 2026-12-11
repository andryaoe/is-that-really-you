import React, { useEffect, useState } from 'react';

export default function DeepfakePortrait({ speaking, found }) {
  const [blink, setBlink] = useState(false);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const blinkId = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 3200);
    const glitchId = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 220);
    }, 2400);
    return () => {
      clearInterval(blinkId);
      clearInterval(glitchId);
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div
        className={`w-20 h-20 rounded-full bg-gradient-to-b from-slate-700 to-slate-800 border-2 overflow-hidden flex items-end justify-center transition-transform ${
          glitch ? 'border-cyan-400 translate-x-0.5 skew-x-2' : found ? 'border-rose-400' : 'border-purple-400'
        }`}
      >
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <path d="M12 80 C14 58, 66 58, 68 80 Z" fill="#f8fafc" />
          <path d="M35 60 L40 76 L45 60 Z" fill="#0f766e" />
          <rect x="34" y="48" width="12" height="12" rx="4" fill="#eec09b" />
          <ellipse cx="40" cy="34" rx="16" ry="19" fill="#f3c8a5" />
          <path d="M23 30 C23 14, 57 14, 57 30 C52 22, 28 22, 23 30 Z" fill="#334155" />
          <rect x="27" y="29" width="10" height="7" rx="2" fill="none" stroke="#1e293b" strokeWidth="1.6" />
          <rect x="43" y="29" width="10" height="7" rx="2" fill="none" stroke="#1e293b" strokeWidth="1.6" />
          <line x1="37" y1="32" x2="43" y2="32" stroke="#1e293b" strokeWidth="1.5" />
          {blink ? (
            <>
              <line x1="30" y1="32.5" x2="34" y2="32.5" stroke="#0f172a" strokeWidth="1.6" />
              <line x1="46" y1="32.5" x2="50" y2="32.5" stroke="#0f172a" strokeWidth="1.6" />
            </>
          ) : (
            <>
              <circle cx="32" cy="32.5" r="1.6" fill="#0f172a" />
              <circle cx="48" cy="32.5" r="1.6" fill="#0f172a" />
            </>
          )}
          {speaking ? (
            <ellipse cx="40" cy="44" rx="4.5" ry="3" fill="#7f1d1d" className="animate-pulse" />
          ) : (
            <path d="M35 44 Q40 46.5 45 44" fill="none" stroke="#7f1d1d" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </svg>
        {glitch && (
          <div className="absolute inset-0 bg-cyan-400/20 border-y border-rose-400/70 pointer-events-none" />
        )}
      </div>
    </div>
  );
}
