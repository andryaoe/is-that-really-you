import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Search,
  XCircle,
} from 'lucide-react';
import { playTone, speakVoiceClip, stopVoiceClip } from '../utils/sound';
import ScenarioPhoneMockup from './ScenarioPhoneMockup';

export default function ScenarioView({ scenario, comfortMode, muted, onComplete }) {
  const [foundClues, setFoundClues] = useState([]);
  const [lastClue, setLastClue] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(299);
  const [callState, setCallState] = useState('ringing');
  const [safeWordTested, setSafeWordTested] = useState(false);
  const [smsTypingDone, setSmsTypingDone] = useState(false);

  const redFlags = scenario.content.redFlags || [];

  useEffect(() => {
    setFoundClues([]);
    setLastClue(null);
    setShowHint(false);
    setSelectedChoice(null);
    setIsPlayingVoice(false);
    setSecondsLeft(299);
    setCallState('ringing');
    setSafeWordTested(false);
    setSmsTypingDone(false);
    stopVoiceClip();
    playTone('notify', muted);

    let typingTimer;
    if (scenario.channel === 'sms') {
      typingTimer = setTimeout(() => {
        setSmsTypingDone(true);
        playTone('tap', muted);
      }, 750);
    } else {
      setSmsTypingDone(true);
    }

    return () => {
      clearTimeout(typingTimer);
      stopVoiceClip();
    };
  }, [scenario.id]);

  useEffect(() => {
    if (scenario.channel !== 'browser' || selectedChoice) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 299));
    }, 1000);
    return () => clearInterval(timer);
  }, [scenario.channel, selectedChoice]);

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const inspectClue = (clueId) => {
    const clueObj = redFlags.find((c) => c.id === clueId);
    if (!clueObj) return;
    if (!foundClues.includes(clueId)) {
      setFoundClues((prev) => [...prev, clueId]);
    }
    setLastClue(clueObj);
    playTone(clueObj.isSafeClue ? 'good' : 'clue', muted);
  };

  const isFound = (clueId) => foundClues.includes(clueId);

  const handleToggleVoice = (text) => {
    if (isPlayingVoice) {
      stopVoiceClip();
      setIsPlayingVoice(false);
    } else {
      setIsPlayingVoice(true);
      speakVoiceClip(text, muted, () => setIsPlayingVoice(false));
    }
  };

  const handleAnswerCall = (speechText) => {
    setCallState('answered');
    playTone('tap', muted);
    if (speechText) {
      setIsPlayingVoice(true);
      speakVoiceClip(speechText, muted, () => setIsPlayingVoice(false));
    }
  };

  const handleDeclineCall = () => {
    stopVoiceClip();
    setIsPlayingVoice(false);
    setCallState('declined');
    playTone('tap', muted);
  };

  const handleAskSafeWord = () => {
    if (!scenario.content.safeWordReply) return;
    setSafeWordTested(true);
    inspectClue('secrecy');
    setIsPlayingVoice(true);
    speakVoiceClip(scenario.content.safeWordReply, muted, () => setIsPlayingVoice(false));
  };

  const handleChoose = (choice) => {
    if (selectedChoice) return;
    stopVoiceClip();
    setIsPlayingVoice(false);
    setSelectedChoice(choice);
    playTone(choice.correct ? 'good' : 'bad', muted);
  };

  const choiceText = comfortMode ? 'text-[15px] leading-snug' : 'text-sm leading-snug';

  return (
    <div className="space-y-3.5 pb-6">
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-900 bg-teal-100/90 border border-teal-200 px-2.5 py-1 rounded-full shadow-sm">
          <Search className="w-3.5 h-3.5" />
          <span>Tap clues inside phone ({foundClues.length}/{redFlags.length})</span>
        </div>
        <button
          type="button"
          onClick={() => { setShowHint((v) => !v); playTone('tap', muted); }}
          className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-full shadow-sm"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          {showHint ? 'Hide Hint' : 'Hint'}
        </button>
      </div>

      {showHint && (
        <div className="bg-amber-50/95 border border-amber-300 rounded-2xl px-3.5 py-2 text-xs text-amber-950 font-medium shadow-sm">
          💡 <strong>Tip:</strong> {scenario.hint}
        </div>
      )}

      <ScenarioPhoneMockup
        scenario={scenario}
        comfortMode={comfortMode}
        isFound={isFound}
        inspectClue={inspectClue}
        isPlayingVoice={isPlayingVoice}
        handleToggleVoice={handleToggleVoice}
        callState={callState}
        handleAnswerCall={handleAnswerCall}
        handleDeclineCall={handleDeclineCall}
        handleAskSafeWord={handleAskSafeWord}
        safeWordTested={safeWordTested}
        smsTypingDone={smsTypingDone}
        secondsLeft={secondsLeft}
        formatTimer={formatTimer}
      />

      {lastClue && (
        <div className={`rounded-2xl p-3 border text-xs shadow-sm ${lastClue.isSafeClue ? 'bg-emerald-50/95 border-emerald-300 text-emerald-950' : 'bg-sky-50/95 border-sky-300 text-sky-950'}`}>
          <p className="font-extrabold text-[10px] uppercase tracking-wider mb-0.5">
            {lastClue.isSafeClue ? '✅ Safe Sign Inspected' : '🔍 Clue Spotted'}
          </p>
          <p className="font-bold text-sm">{lastClue.label}</p>
          <p className="mt-0.5 opacity-90">{lastClue.detail}</p>
        </div>
      )}

      <div className="bg-white/92 backdrop-blur-md border-2 border-white/80 rounded-3xl p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full">
            Your Decision
          </span>
          <span className="text-[11px] font-semibold text-slate-500">{scenario.title}</span>
        </div>

        <h3 className={`font-extrabold text-slate-900 ${comfortMode ? 'text-lg' : 'text-base'}`}>
          What do you do next?
        </h3>

        <div className="space-y-2">
          {scenario.choices.map((choice) => {
            const isSelected = selectedChoice?.id === choice.id;
            let btnStyle = 'bg-slate-50/80 border-slate-200 hover:border-teal-500 text-slate-800';
            if (selectedChoice) {
              if (choice.correct) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500';
              else if (isSelected && !choice.correct) btnStyle = 'bg-rose-50 border-rose-400 text-rose-950';
              else btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
            }
            return (
              <button
                key={choice.id}
                type="button"
                disabled={Boolean(selectedChoice)}
                onClick={() => handleChoose(choice)}
                className={`w-full text-left border-2 rounded-2xl px-3.5 py-3 font-medium transition flex items-start gap-2.5 ${choiceText} ${btnStyle}`}
              >
                <span className="font-bold uppercase text-xs mt-0.5 px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 shrink-0">
                  {choice.id}
                </span>
                <span className="flex-1">{choice.text}</span>
                {selectedChoice && choice.correct && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
                {selectedChoice && isSelected && !choice.correct && <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {selectedChoice && (
        <div className={`rounded-3xl p-4 border-2 space-y-3 shadow-sm ${selectedChoice.correct ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'}`}>
          <div className="flex items-center gap-2">
            {selectedChoice.correct ? <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" /> : <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0" />}
            <h4 className="font-extrabold text-slate-900 text-base">
              {selectedChoice.correct ? 'Nice Move! ' : 'Watch Out! '}{scenario.debrief.headline}
            </h4>
          </div>
          <p className={`text-slate-800 ${choiceText}`}>{scenario.debrief.explanation}</p>
          <div className="bg-white/90 border border-slate-200 rounded-2xl p-3">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">🌟 Golden Rule to Remember</p>
            <p className={`font-semibold text-slate-900 mt-0.5 ${choiceText}`}>{scenario.debrief.goldenRule}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              stopVoiceClip();
              onComplete({
                id: scenario.id,
                title: scenario.title,
                category: scenario.category,
                correct: selectedChoice.correct,
                cluesFound: foundClues.length,
                totalClues: redFlags.length,
              });
            }}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 transition"
          >
            <span>Continue</span><ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
