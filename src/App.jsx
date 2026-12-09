import React, { useEffect, useState } from 'react';
import {
  BatteryCharging,
  ExternalLink,
  Eye,
  Heart,
  Info,
  MessageSquareWarning,
  PhoneCall,
  Shield,
  Sparkles,
  Volume2,
  VolumeX,
  Wifi,
  X,
} from 'lucide-react';
import { SCENARIOS } from './data/scenarios';
import ScenarioView from './components/ScenarioView';
import ResultView from './components/ResultView';
import { playTone, stopVoiceClip } from './utils/sound';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'play' | 'result'
  const [stepIndex, setStepIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [comfortMode, setComfortMode] = useState(false);
  const [isFamilyInvite, setIsFamilyInvite] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'family') {
        setComfortMode(true);
        setIsFamilyInvite(true);
      }
    }
  }, []);

  const currentScenario = SCENARIOS[stepIndex];

  const startGame = (forceComfort = null) => {
    if (forceComfort !== null) setComfortMode(forceComfort);
    setStepIndex(0);
    setResults([]);
    setScreen('play');
    playTone('tap', muted);
  };

  const handleScenarioComplete = (entry) => {
    const nextResults = [...results, entry];
    setResults(nextResults);
    if (stepIndex + 1 < SCENARIOS.length) {
      setStepIndex(stepIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setScreen('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goHome = () => {
    stopVoiceClip();
    setScreen('home');
    setStepIndex(0);
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-[#eae3d5] sm:py-6 sm:px-4 flex flex-col items-center justify-start">
      {/* Simulated Phone Shell */}
      <div className="w-full max-w-md min-h-screen sm:min-h-[820px] bg-[#f8f5f0] sm:rounded-[2.5rem] sm:border-[8px] sm:border-slate-900 sm:shadow-2xl flex flex-col overflow-hidden">
        {/* Top Phone Status Bar */}
        <div className="bg-slate-900 text-white px-5 py-2.5 flex items-center justify-between text-xs font-semibold">
          <span className="font-mono">
            {screen === 'play' ? currentScenario.timeOfDay : '08:00 AM'}
          </span>
          <button
            type="button"
            onClick={goHome}
            className="flex items-center gap-1.5 font-bold tracking-tight hover:text-teal-300 transition"
          >
            <Shield className="w-3.5 h-3.5 text-teal-400" />
            <span>Is That Really You?</span>
          </button>
          <div className="flex items-center gap-2 text-slate-300">
            <Wifi className="w-3.5 h-3.5" />
            <BatteryCharging className="w-4 h-4 text-emerald-400" />
          </div>
        </div>

        {/* Quick Accessibility & Controls Bar */}
        <div className="bg-white/80 backdrop-blur border-b border-slate-200 px-4 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setComfortMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-full border transition ${
              comfortMode
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-700 border-slate-300'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{comfortMode ? 'Large Text: ON' : 'Aa Comfort Mode'}</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (!muted) stopVoiceClip();
                setMuted((v) => !v);
              }}
              aria-label="Toggle sound"
              className="p-1.5 rounded-full bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setShowAbout(true)}
              aria-label="About this game"
              className="p-1.5 rounded-full bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar During Gameplay */}
        {screen === 'play' && (
          <div className="px-4 pt-3 pb-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-1">
              <span>
                Notification {stepIndex + 1} of {SCENARIOS.length}
              </span>
              <span>{Math.round(((stepIndex + 1) / SCENARIOS.length) * 100)}% of Day</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 transition-all duration-300 rounded-full"
                style={{ width: `${((stepIndex + 1) / SCENARIOS.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 px-4 pt-4 overflow-y-auto">
          {screen === 'home' && (
            <div className="space-y-5 pb-6">
              {isFamilyInvite && (
                <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 text-sm text-amber-950 flex items-start gap-2.5">
                  <Heart className="w-5 h-5 text-rose-500 fill-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Family Safety Invite</p>
                    <p className="text-xs mt-0.5">
                      Someone who cares about you sent this calm 4-minute checkup. Large text is already turned on for you!
                    </p>
                  </div>
                </div>
              )}

              {/* Hero Card */}
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 shadow-sm space-y-3 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center">
                  <Shield className="w-9 h-9 text-teal-700" />
                </div>
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider bg-teal-100 text-teal-900 px-3 py-1 rounded-full">
                  4-Minute Phone Simulator • No Tech Jargon
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  Is That Really You?
                </h1>
                <p className={`text-slate-600 ${comfortMode ? 'text-base' : 'text-sm'}`}>
                  Can you survive one day on your phone? Spot <strong>AI voice clones</strong>,{' '}
                  <strong>deepfake videos</strong>, and <strong>sneaky texts</strong> before tapping the wrong thing.
                </p>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => startGame(null)}
                    className="w-full bg-teal-700 hover:bg-teal-600 text-white font-extrabold py-4 px-5 rounded-2xl shadow-md transition text-base"
                  >
                    Start Your Day Check →
                  </button>
                  <button
                    type="button"
                    onClick={() => startGame(true)}
                    className="w-full bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold py-3 px-4 rounded-2xl transition text-sm"
                  >
                    Start in Parent / Large-Text Mode
                  </button>
                </div>
              </div>

              {/* What You'll Encounter */}
              <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  6 Realistic Everyday Traps
                </h2>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-1">
                    <PhoneCall className="w-4 h-4 text-rose-600" />
                    <p className="font-bold text-slate-900">AI Voice Clone</p>
                    <p className="text-slate-600">Panicked &ldquo;family&rdquo; asking for urgent cash.</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-1">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <p className="font-bold text-slate-900">Deepfake Video</p>
                    <p className="text-slate-600">Fake celebrity giveaway with bot comments.</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-1">
                    <MessageSquareWarning className="w-4 h-4 text-amber-600" />
                    <p className="font-bold text-slate-900">Spoofed Links</p>
                    <p className="text-slate-600">Delivery fees & fake bank login pop-ups.</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-1">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <p className="font-bold text-slate-900">Real vs. Fake</p>
                    <p className="text-slate-600">Learn to spot safe messages too!</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {screen === 'play' && (
            <ScenarioView
              scenario={currentScenario}
              comfortMode={comfortMode}
              muted={muted}
              onComplete={handleScenarioComplete}
            />
          )}

          {screen === 'result' && (
            <ResultView
              results={results}
              totalScenarios={SCENARIOS.length}
              comfortMode={comfortMode}
              onRestart={() => startGame(null)}
              onStartFamilyMode={() => startGame(true)}
            />
          )}
        </main>

        {/* Persistent Footer */}
        <footer className="bg-white border-t border-slate-200 px-4 py-3 text-center text-[11px] text-slate-500 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <a
            href="https://poidh.xyz/base/bounty/1586"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
          >
            poidh Bounty #1586 <ExternalLink className="w-3 h-3" />
          </a>
          <span>•</span>
          <a
            href="https://github.com/andryaoe/is-that-really-you"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-700 hover:underline inline-flex items-center gap-1"
          >
            Open Source (GitHub) <ExternalLink className="w-3 h-3" />
          </a>
        </footer>
      </div>

      {/* About / Why We Built This Modal */}
      {showAbout && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-base">
                About &ldquo;Is That Really You?&rdquo;
              </h3>
              <button
                type="button"
                onClick={() => setShowAbout(false)}
                className="p-1 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Built as an open-source, mobile-first educational game for{' '}
              <strong>poidh Bounty #1586</strong>. Instead of scary technical jargon, it teaches everyday people, parents, and grandparents how to pause, inspect clues, and verify safely.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-700 space-y-1">
              <p>✅ 100% simulated &amp; safe — no real links or data collected.</p>
              <p>✅ Dynamic Open Graph score cards powered by Vercel OG.</p>
              <p>✅ MIT Licensed open-source repository.</p>
            </div>
            <div className="flex gap-2 pt-1">
              <a
                href="https://poidh.xyz/base/bounty/1586"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-teal-700 text-white font-bold text-xs py-2.5 rounded-xl text-center"
              >
                View poidh Bounty
              </a>
              <a
                href="https://github.com/andryaoe/is-that-really-you"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-slate-900 text-white font-bold text-xs py-2.5 rounded-xl text-center"
              >
                GitHub Repo
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
