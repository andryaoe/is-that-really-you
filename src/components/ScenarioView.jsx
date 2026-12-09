import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Battery,
  CheckCircle2,
  ChevronLeft,
  Globe,
  Heart,
  Lightbulb,
  Lock,
  Mail,
  MessageSquare,
  PhoneCall,
  Play,
  Search,
  Shield,
  Signal,
  Square,
  ThumbsUp,
  Video,
  Wifi,
  XCircle,
} from 'lucide-react';
import { playTone, speakVoiceClip, stopVoiceClip } from '../utils/sound';

export default function ScenarioView({ scenario, comfortMode, muted, onComplete }) {
  const [foundClues, setFoundClues] = useState([]);
  const [lastClue, setLastClue] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(299);

  const redFlags = scenario.content.redFlags || [];

  useEffect(() => {
    setFoundClues([]);
    setLastClue(null);
    setShowHint(false);
    setSelectedChoice(null);
    setIsPlayingVoice(false);
    setSecondsLeft(299);
    stopVoiceClip();
    playTone('notify', muted);

    return () => {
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

  const handleChoose = (choice) => {
    if (selectedChoice) return;
    stopVoiceClip();
    setIsPlayingVoice(false);
    setSelectedChoice(choice);
    playTone(choice.correct ? 'good' : 'bad', muted);
  };

  const clueRingClass = (clueId, safe = false) => {
    if (isFound(clueId)) {
      return safe
        ? 'ring-2 ring-emerald-500 bg-emerald-50/95'
        : 'ring-2 ring-rose-500 bg-rose-50/95';
    }
    return 'hover:ring-2 hover:ring-amber-400 cursor-pointer transition-all';
  };

  const phoneText = comfortMode ? 'text-[14px] leading-snug' : 'text-[12.5px] leading-snug';
  const choiceText = comfortMode ? 'text-[15px] leading-snug' : 'text-sm leading-snug';
  const isDarkScreen = scenario.channel === 'call' || scenario.channel === 'combo';

  const appBarTitle = () => {
    switch (scenario.channel) {
      case 'sms':
        return { icon: <MessageSquare className="w-3.5 h-3.5" />, label: 'Messages' };
      case 'email':
        return { icon: <Mail className="w-3.5 h-3.5" />, label: 'Inbox' };
      case 'social':
        return { icon: <Video className="w-3.5 h-3.5" />, label: 'Social Reels' };
      case 'call':
        return { icon: <PhoneCall className="w-3.5 h-3.5" />, label: 'Incoming Call' };
      case 'browser':
        return { icon: <Globe className="w-3.5 h-3.5" />, label: 'Browser' };
      default:
        return { icon: <AlertTriangle className="w-3.5 h-3.5" />, label: 'Call + SMS' };
    }
  };

  const bar = appBarTitle();

  return (
    <div className="space-y-3.5 pb-6">
      {/* Top Detective Controls Bar (Outside the Phone) */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-900 bg-teal-100/80 border border-teal-200 px-2.5 py-1 rounded-full">
          <Search className="w-3.5 h-3.5" />
          <span>
            Tap clues inside phone ({foundClues.length}/{redFlags.length})
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowHint((v) => !v);
            playTone('tap', muted);
          }}
          className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 px-2.5 py-1 rounded-full transition"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          {showHint ? 'Hide Hint' : 'Hint'}
        </button>
      </div>

      {showHint && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl px-3.5 py-2 text-xs text-amber-950 font-medium shadow-sm">
          💡 <strong>Tip:</strong> {scenario.hint}
        </div>
      )}

      {/* ========================================================= */}
      {/* REALISTIC COMPACT SMARTPHONE MOCKUP (CLEARLY SEPARATE!)   */}
      {/* ========================================================= */}
      <div className={`mx-auto w-full ${comfortMode ? 'max-w-[355px]' : 'max-w-[320px]'}`}>
        <div className="bg-slate-900 rounded-[2.2rem] p-[7px] shadow-xl border-2 border-slate-700 relative">
          {/* Side hardware buttons decoration */}
          <div className="hidden sm:block absolute -right-[4px] top-20 w-[3px] h-10 bg-slate-700 rounded-r" />
          <div className="hidden sm:block absolute -left-[4px] top-16 w-[3px] h-7 bg-slate-700 rounded-l" />
          <div className="hidden sm:block absolute -left-[4px] top-26 w-[3px] h-7 bg-slate-700 rounded-l" />

          {/* Inner Phone Display */}
          <div
            className={`rounded-[1.75rem] overflow-hidden flex flex-col ${
              isDarkScreen ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
            }`}
          >
            {/* Phone Status Bar + Dynamic Island Camera Notch */}
            <div
              className={`px-4 pt-2 pb-1.5 flex items-center justify-between text-[10px] font-bold relative ${
                isDarkScreen ? 'bg-slate-950 text-slate-200' : 'bg-slate-100 text-slate-800'
              }`}
            >
              <span className="font-mono">{scenario.timeOfDay.replace(/ AM| PM/, '')}</span>
              {/* Camera / Speaker Pill */}
              <div className="w-16 h-3.5 bg-black rounded-full flex items-center justify-end px-1.5 border border-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
              </div>
              <div className="flex items-center gap-1">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <span className="flex items-center gap-0.5 font-mono text-[9px]">
                  84%
                  <Battery className="w-3.5 h-3.5 text-emerald-500" />
                </span>
              </div>
            </div>

            {/* Simulated App Top Bar */}
            <div
              className={`px-3 py-1.5 border-b flex items-center justify-between text-[11px] font-bold ${
                isDarkScreen
                  ? 'bg-slate-900 border-slate-800 text-slate-200'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <span className="inline-flex items-center gap-0.5 text-sky-600">
                <ChevronLeft className="w-3.5 h-3.5" />
                Back
              </span>
              <span className="inline-flex items-center gap-1">
                {bar.icon}
                {bar.label}
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 font-extrabold">
                {scenario.difficulty}
              </span>
            </div>

            {/* Phone App Content Area */}
            <div className="max-h-[310px] overflow-y-auto">
              {/* SMS UI */}
              {scenario.channel === 'sms' && (
                <div>
                  <div
                    onClick={() => inspectClue('sender')}
                    className={`bg-slate-100/80 border-b border-slate-200 px-3 py-2 flex items-center justify-between ${clueRingClass('sender')}`}
                  >
                    <div>
                      <p className="font-bold text-slate-900 text-xs">{scenario.senderName}</p>
                      <p className="text-[10px] text-slate-500">{scenario.senderDetail}</p>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                      {isFound('sender') ? '🔍 Clue!' : 'Tap sender'}
                    </span>
                  </div>
                  <div className="p-3 space-y-2 bg-slate-50/40">
                    <div className={`bg-slate-200/80 text-slate-900 rounded-2xl rounded-tl-sm px-3 py-2 max-w-[92%] ${phoneText}`}>
                      {scenario.content.messages[0].text}
                    </div>
                    <div
                      onClick={() => inspectClue('urgency')}
                      className={`bg-slate-200/80 text-slate-900 rounded-2xl rounded-tl-sm px-3 py-2 max-w-[92%] ${phoneText} ${clueRingClass('urgency')}`}
                    >
                      {scenario.content.messages[1].text}
                      <div className="mt-1 text-[9px] font-bold text-slate-500">
                        {isFound('urgency') ? '🔍 Urgency trap!' : 'Tap message'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => inspectClue('url')}
                      className={`w-full text-left bg-sky-50 border border-sky-200 rounded-xl px-2.5 py-2 text-[11px] font-mono text-sky-800 break-all ${clueRingClass('url')}`}
                    >
                      <span className="font-sans font-bold text-[9px] uppercase tracking-wider text-sky-600 block mb-0.5">
                        {isFound('url') ? '🔍 Link Inspected' : 'Tap link to inspect'}
                      </span>
                      {scenario.content.linkText}
                    </button>
                  </div>
                </div>
              )}

              {/* EMAIL UI */}
              {scenario.channel === 'email' && (
                <div>
                  <div
                    onClick={() => inspectClue('domain')}
                    className={`bg-slate-50 border-b border-slate-200 px-3 py-2 ${clueRingClass('domain', true)}`}
                  >
                    <p className="font-bold text-slate-900 text-xs">{scenario.content.subject}</p>
                    <div className="flex items-center justify-between gap-1 mt-1">
                      <p className="text-[10px] text-slate-600 truncate">
                        From: <strong>{scenario.senderName}</strong> &lt;{scenario.senderDetail}&gt;
                      </p>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 shrink-0">
                        {isFound('domain') ? '✅ Verified!' : 'Inspect'}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 space-y-2.5">
                    <p className={`text-slate-800 ${phoneText}`}>{scenario.content.body}</p>
                    <div
                      onClick={() => inspectClue('nolink')}
                      className={`border border-slate-200 bg-slate-50 rounded-xl p-2.5 text-slate-700 ${phoneText} ${clueRingClass('nolink', true)}`}
                    >
                      {scenario.content.note}
                      <div className="mt-1 text-[9px] font-bold text-slate-500">
                        {isFound('nolink') ? '✅ Safe sign!' : 'Tap to inspect'}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SOCIAL DEEPFAKE VIDEO UI */}
              {scenario.channel === 'social' && (
                <div>
                  <div
                    onClick={() => inspectClue('handle')}
                    className={`px-3 py-2 border-b border-slate-100 flex items-center justify-between ${clueRingClass('handle')}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-600 to-amber-500 flex items-center justify-center text-white font-bold text-[10px]">
                        DM
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{scenario.senderName}</p>
                        <p className="text-[10px] text-slate-500">{scenario.senderDetail}</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {isFound('handle') ? '🔍 Fake!' : 'Inspect'}
                    </span>
                  </div>

                  <div
                    onClick={() => inspectClue('video')}
                    className={`relative bg-slate-900 text-white p-3.5 flex flex-col items-center justify-center min-h-[125px] text-center ${clueRingClass('video')}`}
                  >
                    <div className="absolute top-2 left-2 bg-rose-600 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                      Ad
                    </div>
                    <div className="absolute top-2 right-2 bg-black/60 text-[9px] px-1.5 py-0.5 rounded">
                      0:14
                    </div>
                    <div className="w-11 h-11 rounded-full bg-slate-700 border-2 border-purple-400 flex items-center justify-center mb-1.5">
                      <Video className="w-5 h-5 text-purple-200 animate-pulse" />
                    </div>
                    <p className="text-[11px] font-semibold text-amber-300 bg-black/50 px-2.5 py-0.5 rounded">
                      &ldquo;Claim your $500 grant today ONLY!&rdquo;
                    </p>
                    <p className="text-[10px] text-slate-300 mt-1">
                      {isFound('video') ? '🔍 Odd lip-sync spotted!' : 'Tap video to inspect'}
                    </p>
                  </div>

                  <div className="p-2.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span className="flex items-center gap-1 font-semibold">
                        <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> {scenario.content.likes}
                      </span>
                      <span className="bg-emerald-600 text-white font-bold px-2.5 py-0.5 rounded text-[10px]">
                        Claim Grant
                      </span>
                    </div>
                    <p className={`text-slate-800 ${phoneText}`}>{scenario.content.caption}</p>
                    <div
                      onClick={() => inspectClue('bots')}
                      className={`bg-slate-50 border border-slate-200 rounded-xl p-2 space-y-1 ${clueRingClass('bots')}`}
                    >
                      <p className="text-[9px] font-bold uppercase text-slate-400">
                        Comments {isFound('bots') ? '• 🔍 Bot pattern!' : '(Tap)'}
                      </p>
                      {scenario.content.comments.map((c, idx) => (
                        <p key={idx} className="text-[10px] text-slate-700 flex items-start gap-1">
                          <ThumbsUp className="w-2.5 h-2.5 text-slate-400 mt-0.5 shrink-0" />
                          <span>
                            <strong>{c.user}:</strong> {c.text}
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* AI VOICE CLONE CALL UI */}
              {scenario.channel === 'call' && (
                <div className="p-3 space-y-2.5">
                  <div
                    onClick={() => inspectClue('unknown_num')}
                    className={`rounded-2xl p-2.5 text-center border border-slate-800 ${
                      isFound('unknown_num') ? 'ring-2 ring-rose-400 bg-rose-950/50' : 'bg-slate-900 cursor-pointer'
                    }`}
                  >
                    <div className="w-10 h-10 mx-auto rounded-full bg-rose-500/20 border border-rose-400 flex items-center justify-center mb-1">
                      <PhoneCall className="w-5 h-5 text-rose-300 animate-pulse" />
                    </div>
                    <p className="text-sm font-bold">{scenario.content.callerAlias}</p>
                    <p className="text-[10px] text-slate-300">{scenario.senderDetail}</p>
                    <p className="text-[9px] text-amber-300 font-bold mt-1">
                      {isFound('unknown_num') ? '🔍 Unknown number!' : 'Tap caller info'}
                    </p>
                  </div>

                  <div className="bg-slate-900 rounded-2xl p-2.5 space-y-2 border border-slate-800">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleVoice(scenario.content.transcript)}
                        className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-[11px] px-3 py-1.5 rounded-full transition"
                      >
                        {isPlayingVoice ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                        {isPlayingVoice ? 'Stop Voice' : 'Play Voice'}
                      </button>
                      <div className="flex items-end gap-0.5 h-4">
                        {[3, 6, 4, 8, 5, 9, 4, 6].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${isPlayingVoice ? h * 1.8 : 4}px` }}
                            className="w-1 bg-teal-400 rounded-full transition-all duration-150"
                          />
                        ))}
                      </div>
                    </div>

                    <div
                      onClick={() => inspectClue('secrecy')}
                      className={`rounded-xl p-2 text-slate-200 ${phoneText} ${
                        isFound('secrecy')
                          ? 'ring-2 ring-rose-400 bg-rose-950/60'
                          : 'bg-slate-950/70 cursor-pointer hover:ring-1 hover:ring-amber-400'
                      }`}
                    >
                      &ldquo;{scenario.content.transcript}&rdquo;
                      <p className="text-[9px] text-amber-300 font-bold mt-1">
                        {isFound('secrecy') ? '🔍 Secrecy pressure!' : 'Tap transcript to inspect'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* FAKE BROWSER LOGIN UI */}
              {scenario.channel === 'browser' && (
                <div>
                  <div
                    onClick={() => inspectClue('address_bar')}
                    className={`bg-slate-100 border-b border-slate-200 px-2.5 py-2 flex items-center gap-1.5 ${clueRingClass('address_bar')}`}
                  >
                    <Lock className="w-3 h-3 text-slate-600 shrink-0" />
                    <div className="bg-white border border-slate-300 rounded px-2 py-0.5 text-[10px] font-mono text-slate-700 truncate flex-1">
                      {scenario.senderDetail}
                    </div>
                    <span className="text-[9px] font-bold text-slate-600 shrink-0">
                      {isFound('address_bar') ? '🔍 Fake!' : 'Tap URL'}
                    </span>
                  </div>

                  <div className="p-3 space-y-2.5">
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-blue-700" />
                      <h3 className="font-bold text-slate-900 text-xs">{scenario.content.pageTitle}</h3>
                    </div>
                    <div
                      onClick={() => inspectClue('countdown')}
                      className={`bg-rose-50 border border-rose-200 rounded-xl p-2.5 text-rose-900 ${clueRingClass('countdown')}`}
                    >
                      <p className="text-[10px] font-bold flex items-center justify-between">
                        <span>⚠️ SECURITY ALERT</span>
                        <span className="font-mono bg-rose-600 text-white px-1.5 py-0.5 rounded">
                          {formatTimer(secondsLeft)}
                        </span>
                      </p>
                      <p className={`mt-1 ${phoneText}`}>{scenario.content.alertBanner}</p>
                      <p className="text-[9px] font-bold text-rose-700 mt-1">
                        {isFound('countdown') ? '🔍 Panic timer!' : 'Tap banner to inspect'}
                      </p>
                    </div>
                    <div className="space-y-1.5 opacity-80 pointer-events-none">
                      <div className="border border-slate-300 rounded px-2.5 py-1.5 text-[10px] text-slate-400">
                        Username / Email
                      </div>
                      <div className="bg-blue-700 text-white text-center font-bold text-[10px] py-1.5 rounded">
                        Sign In Now
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* BOSS LEVEL: COMBO ATTACK */}
              {scenario.channel === 'combo' && (
                <div className="p-3 space-y-2.5">
                  <div
                    onClick={() => inspectClue('caller_id_spoof')}
                    className={`rounded-2xl p-2.5 border border-slate-800 ${
                      isFound('caller_id_spoof') ? 'ring-2 ring-rose-400 bg-rose-950/60' : 'bg-slate-900 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <PhoneCall className="w-4 h-4 text-emerald-400 animate-pulse" />
                        <div>
                          <p className="font-bold text-xs">MetroBank Support</p>
                          <p className="text-[10px] text-slate-300">Live Call</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleVoice(scenario.content.callerSpeech);
                        }}
                        className="bg-teal-600 hover:bg-teal-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1"
                      >
                        {isPlayingVoice ? <Square className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
                        {isPlayingVoice ? 'Stop' : 'Hear'}
                      </button>
                    </div>
                    <p className={`mt-2 text-slate-200 ${phoneText}`}>
                      &ldquo;{scenario.content.callerSpeech}&rdquo;
                    </p>
                    <p className="text-[9px] text-amber-300 font-bold mt-1">
                      {isFound('caller_id_spoof') ? '🔍 Caller ID can be faked!' : 'Tap call card'}
                    </p>
                  </div>

                  <div
                    onClick={() => inspectClue('otp_mismatch')}
                    className={`bg-white text-slate-900 rounded-xl p-2.5 border-l-4 border-amber-500 shadow ${clueRingClass('otp_mismatch')}`}
                  >
                    <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 mb-0.5">
                      <span>💬 SMS JUST NOW</span>
                      <span>{isFound('otp_mismatch') ? '🔍 Contradiction!' : 'Tap SMS'}</span>
                    </div>
                    <p className={`font-medium text-slate-900 ${phoneText}`}>{scenario.content.smsCode}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Home Gesture Bar (Makes it unmistakably a Phone!) */}
            <div
              className={`py-2 flex justify-center ${
                isDarkScreen ? 'bg-slate-950' : 'bg-white border-t border-slate-100'
              }`}
            >
              <div
                className={`w-20 h-1 rounded-full ${
                  isDarkScreen ? 'bg-slate-700' : 'bg-slate-300'
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Clue Explanation Tooltip (Outside Phone) */}
      {lastClue && (
        <div
          className={`rounded-2xl p-3 border text-xs shadow-sm ${
            lastClue.isSafeClue
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-sky-50 border-sky-300 text-sky-950'
          }`}
        >
          <p className="font-extrabold text-[10px] uppercase tracking-wider mb-0.5">
            {lastClue.isSafeClue ? '✅ Safe Sign Inspected' : '🔍 Clue Spotted'}
          </p>
          <p className="font-bold text-sm">{lastClue.label}</p>
          <p className="mt-0.5 opacity-90">{lastClue.detail}</p>
        </div>
      )}

      {/* ========================================================= */}
      {/* GAME QUESTION & ACTION DECK (CLEARLY SEPARATED BELOW!)    */}
      {/* ========================================================= */}
      <div className="bg-white border-2 border-stone-300/90 rounded-3xl p-4 shadow-sm space-y-3">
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
            let btnStyle = 'bg-slate-50/70 border-slate-200 hover:border-teal-500 text-slate-800';
            if (selectedChoice) {
              if (choice.correct) {
                btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500';
              } else if (isSelected && !choice.correct) {
                btnStyle = 'bg-rose-50 border-rose-400 text-rose-950';
              } else {
                btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
              }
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
                {selectedChoice && choice.correct && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {selectedChoice && isSelected && !choice.correct && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* DEBRIEF ("AHA!" MOMENT) */}
      {selectedChoice && (
        <div
          className={`rounded-3xl p-4 border-2 space-y-3 shadow-sm ${
            selectedChoice.correct
              ? 'bg-emerald-50 border-emerald-300'
              : 'bg-amber-50 border-amber-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {selectedChoice.correct ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
            ) : (
              <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0" />
            )}
            <h4 className="font-extrabold text-slate-900 text-base">
              {selectedChoice.correct ? 'Nice Move! ' : 'Watch Out! '}
              {scenario.debrief.headline}
            </h4>
          </div>

          <p className={`text-slate-800 ${choiceText}`}>{scenario.debrief.explanation}</p>

          <div className="bg-white/90 border border-slate-200 rounded-2xl p-3">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
              🌟 Golden Rule to Remember
            </p>
            <p className={`font-semibold text-slate-900 mt-0.5 ${choiceText}`}>
              {scenario.debrief.goldenRule}
            </p>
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
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
