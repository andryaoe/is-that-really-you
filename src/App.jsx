import React, { useEffect, useState } from 'react';
import {
  Box,
  ExternalLink,
  Eye,
  Heart,
  Info,
  MessageSquareWarning,
  PhoneCall,
  Shield,
  Smartphone,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { buildGameRun } from './data/scenarios';
import Scene3D from './components/Scene3D';
import ScenarioView from './components/ScenarioView';
import ResultView from './components/ResultView';
import { playTone, stopVoiceClip } from './utils/sound';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'story' | 'play' | 'result'
  const [runIndex, setRunIndex] = useState(0);
  const [runScenarios, setRunScenarios] = useState(() => buildGameRun(0));
  const [stepIndex, setStepIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [comfortMode, setComfortMode] = useState(false);
  const [isFamilyInvite, setIsFamilyInvite] = useState(false);
  const [muted, setMuted] = useState(false);
  const [scene3dOn, setScene3dOn] = useState(true);
  const [showAbout, setShowAbout] = useState(false);
  const [bestScore, setBestScore] = useState(0);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'family') {
        setComfortMode(true);
        setIsFamilyInvite(true);
      }
      try {
        setBestScore(Number(localStorage.getItem('itry_best_score') || 0));
        setPlayCount(Number(localStorage.getItem('itry_play_count') || 0));
      } catch {
        // ignore storage errors
      }
    }
  }, []);

  const currentScenario = runScenarios[stepIndex] || runScenarios[0];
  const isNightPhase = (screen === 'story' || screen === 'play') && stepIndex >= 4;

  const startGame = (forceComfort = null, nextRun = false) => {
    if (forceComfort !== null) setComfortMode(forceComfort);
    const targetRunIdx = nextRun ? runIndex + 1 : runIndex;
    if (nextRun) {
      setRunIndex(targetRunIdx);
    }
    setRunScenarios(buildGameRun(targetRunIdx));
    setStepIndex(0);
    setResults([]);
    setScreen(scene3dOn ? 'story' : 'play');
    playTone('notify', muted);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([90, 50, 90]);
    }
  };

  const openPhoneFromStory = () => {
    setScreen('play');
    playTone('tap', muted);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScenarioComplete = (entry) => {
    const nextResults = [...results, entry];
    setResults(nextResults);
    if (stepIndex + 1 < runScenarios.length) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      setScreen(scene3dOn ? 'story' : 'play');
      playTone('notify', muted);
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(100);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const correctCount = nextResults.filter((r) => r.correct).length;
      const cluesFound = nextResults.reduce((sum, r) => sum + r.cluesFound, 0);
      const totalClues = nextResults.reduce((sum, r) => sum + r.totalClues, 0);
      const finalScore = Math.min(
        100,
        Math.round(
          (correctCount / Math.max(1, runScenarios.length)) * 85 +
            (correctCount > 0 ? (cluesFound / Math.max(1, totalClues)) * 15 : 0)
        )
      );
      const nextBest = Math.max(bestScore, finalScore);
      const nextPlays = playCount + 1;
      setBestScore(nextBest);
      setPlayCount(nextPlays);
      try {
        localStorage.setItem('itry_best_score', String(nextBest));
        localStorage.setItem('itry_play_count', String(nextPlays));
      } catch {
        // ignore storage errors
      }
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
    <div
      className={`min-h-screen relative flex flex-col items-center transition-colors duration-700 ${
        scene3dOn ? 'bg-transparent' : isNightPhase ? 'bg-slate-900' : 'bg-[#efe9dc]'
      }`}
    >
      {/* 3D Story Diorama Backdrop */}
      <Scene3D screen={screen} stepIndex={stepIndex} enabled={scene3dOn} />

      <div className="relative z-10 w-full max-w-md min-h-screen flex flex-col">
        {/* Top Game Navbar */}
        <header
          className={`sticky top-0 z-20 backdrop-blur-md border-b px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors duration-500 ${
            isNightPhase
              ? 'bg-slate-900/80 border-slate-700/80 text-white'
              : 'bg-[#f8f5f0]/80 border-stone-300/80 text-slate-900'
          }`}
        >
          <button
            type="button"
            onClick={goHome}
            className="flex items-center gap-1.5 font-extrabold text-sm hover:opacity-80 transition"
          >
            <div className="w-7 h-7 rounded-xl bg-teal-700 text-white flex items-center justify-center shadow-sm">
              <Shield className="w-4 h-4" />
            </div>
            <span className="truncate">Is That Really You?</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setComfortMode((v) => !v)}
              title="Toggle large text"
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-full border transition ${
                comfortMode
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white/90 text-slate-700 border-stone-300'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{comfortMode ? 'Large' : 'Aa'}</span>
            </button>
            <button
              type="button"
              onClick={() => setScene3dOn((v) => !v)}
              title="Toggle 3D Story Scenes"
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1.5 rounded-full border transition ${
                scene3dOn
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white/90 text-slate-700 border-stone-300'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (!muted) stopVoiceClip();
                setMuted((v) => !v);
              }}
              aria-label="Toggle sound"
              className="p-1.5 rounded-full bg-white/90 border border-stone-300 text-slate-700 hover:bg-slate-100"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setShowAbout(true)}
              aria-label="About this game"
              className="p-1.5 rounded-full bg-white/90 border border-stone-300 text-slate-700 hover:bg-slate-100"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Progress Bar During Story & Gameplay */}
        {(screen === 'story' || screen === 'play') && (
          <div className="px-4 pt-2.5 pb-1">
            <div
              className={`flex items-center justify-between text-[11px] font-bold mb-1 ${
                isNightPhase ? 'text-amber-200' : 'text-slate-800'
              }`}
            >
              <span>
                Scene {stepIndex + 1} of {runScenarios.length} • {currentScenario.timeOfDay}
              </span>
              <span>{currentScenario.settingLabel}</span>
            </div>
            <div className="w-full h-1.5 bg-white/40 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className="h-full bg-teal-600 transition-all duration-300 rounded-full"
                style={{ width: `${((stepIndex + 1) / runScenarios.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 px-3.5 pt-3 flex flex-col">
          {screen === 'home' && (
            <div className="space-y-4 pb-6 pt-1">
              {isFamilyInvite && (
                <div className="bg-amber-50/95 backdrop-blur-md border-2 border-amber-300 rounded-2xl p-3.5 text-sm text-amber-950 flex items-start gap-2.5 shadow-sm">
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
              <div className="bg-white/88 backdrop-blur-md border border-white/80 rounded-3xl p-5 shadow-lg space-y-3 text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center">
                  <Shield className="w-8 h-8 text-teal-700" />
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider bg-teal-100 text-teal-900 px-3 py-1 rounded-full">
                    6 3D Story Moments • 12 Scenarios
                  </span>
                  {bestScore > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full">
                      <Trophy className="w-3 h-3" /> Best: {bestScore}%
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  Is That Really You?
                </h1>
                <p className={`text-slate-700 ${comfortMode ? 'text-base' : 'text-sm'}`}>
                  Follow one day across <strong>6 everyday moments</strong>—from your front door to bedtime. When your phone buzzes, spot the AI scam!
                </p>

                <div className="pt-1.5 space-y-2">
                  <button
                    type="button"
                    onClick={() => startGame(null, false)}
                    className="w-full bg-teal-700 hover:bg-teal-600 text-white font-extrabold py-4 px-5 rounded-2xl shadow-md transition text-base"
                  >
                    Start Your Day →
                  </button>
                  <button
                    type="button"
                    onClick={() => startGame(true, false)}
                    className="w-full bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold py-3 px-4 rounded-2xl transition text-sm"
                  >
                    Start in Parent / Large-Text Mode
                  </button>
                </div>
              </div>

              {/* What You'll Encounter */}
              <div className="bg-white/88 backdrop-blur-md border border-white/80 rounded-3xl p-4 shadow-md space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  Realistic 2026 Threats Inside
                </h2>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-white/80 border border-stone-200 rounded-2xl p-3 space-y-1">
                    <PhoneCall className="w-4 h-4 text-rose-600" />
                    <p className="font-bold text-slate-900">AI Voice Clone</p>
                    <p className="text-slate-600">Test callers with your Family Safe Word.</p>
                  </div>
                  <div className="bg-white/80 border border-stone-200 rounded-2xl p-3 space-y-1">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <p className="font-bold text-slate-900">Deepfake Video</p>
                    <p className="text-slate-600">Spot glitchy AI faces &amp; bot comments.</p>
                  </div>
                  <div className="bg-white/80 border border-stone-200 rounded-2xl p-3 space-y-1">
                    <MessageSquareWarning className="w-4 h-4 text-amber-600" />
                    <p className="font-bold text-slate-900">QR &amp; Spoof Links</p>
                    <p className="text-slate-600">Doorstep QR traps, tasks &amp; fake banks.</p>
                  </div>
                  <div className="bg-white/80 border border-stone-200 rounded-2xl p-3 space-y-1">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <p className="font-bold text-slate-900">Real vs. Fake</p>
                    <p className="text-slate-600">Learn to spot safe messages too!</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STORY CUTSCENE SCREEN (3D Scene clearly visible & rotatable!) */}
          {screen === 'story' && (
            <div className="flex-1 flex flex-col justify-between pb-5">
              <div className="flex flex-col items-center gap-1.5 pt-1">
                <div className="inline-flex items-center gap-2 bg-slate-900/90 text-white text-xs font-bold px-3.5 py-2 rounded-full shadow-lg animate-bounce">
                  <Smartphone className="w-4 h-4 text-amber-400" />
                  <span>Incoming {currentScenario.phaseLabel}</span>
                </div>
                <span className="text-[10px] font-bold bg-white/75 backdrop-blur px-2.5 py-0.5 rounded-full text-slate-700 shadow-sm">
                  ↔ Drag left or right to look around 3D scene
                </span>
              </div>

              <div className="flex-1 min-h-[265px]" />

              <div className="bg-white/92 backdrop-blur-md border-2 border-white rounded-3xl p-4 shadow-xl space-y-3">
                <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-teal-800">
                  <span>{currentScenario.timeOfDay} • {currentScenario.settingLabel}</span>
                  <span className="bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full">
                    {currentScenario.difficulty}
                  </span>
                </div>
                <p className={`font-semibold text-slate-900 ${comfortMode ? 'text-lg' : 'text-base'}`}>
                  {currentScenario.storyIntro}
                </p>
                <button
                  type="button"
                  onClick={openPhoneFromStory}
                  className="w-full bg-teal-700 hover:bg-teal-600 text-white font-extrabold py-3.5 px-4 rounded-2xl shadow-md flex items-center justify-center gap-2 transition text-base"
                >
                  <Smartphone className="w-5 h-5" />
                  <span>Check Your Phone →</span>
                </button>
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
              totalScenarios={runScenarios.length}
              comfortMode={comfortMode}
              bestScore={bestScore}
              playCount={playCount}
              onRestart={() => startGame(null, true)}
              onStartFamilyMode={() => startGame(true, true)}
            />
          )}
        </main>

        {/* Persistent Footer */}
        <footer
          className={`backdrop-blur-md border-t px-4 py-3 text-center text-[11px] flex flex-wrap items-center justify-center gap-x-3 gap-y-1 ${
            isNightPhase
              ? 'bg-slate-900/80 border-slate-700/80 text-slate-300'
              : 'bg-white/75 border-stone-300/70 text-slate-600'
          }`}
        >
          <a
            href="https://poidh.xyz/base/bounty/1586"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-teal-600 hover:underline inline-flex items-center gap-1"
          >
            poidh Bounty #1586 <ExternalLink className="w-3 h-3" />
          </a>
          <span>•</span>
          <a
            href="https://github.com/andryaoe/is-that-really-you"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:underline inline-flex items-center gap-1"
          >
            Open Source (GitHub) <ExternalLink className="w-3 h-3" />
          </a>
        </footer>
      </div>

      {/* About / Why We Built This Modal */}
      {showAbout && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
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
              Built as an open-source, mobile-first 3D story &amp; smartphone simulator for{' '}
              <strong>poidh Bounty #1586</strong>. Inspired by real consumer fraud warnings, it teaches everyday people and parents how to pause, inspect clues, and verify safely without jargon.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-700 space-y-1">
              <p>✅ 6 custom 3D story dioramas + 12 replayable 2026 scenarios.</p>
              <p>✅ Interactive Answer/Decline calls &amp; Family Safe Word test.</p>
              <p>✅ Dynamic Open Graph score cards powered by Vercel OG.</p>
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
