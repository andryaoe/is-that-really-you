import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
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
  Square,
  ThumbsUp,
  Video,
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
        ? 'ring-2 ring-emerald-500 bg-emerald-50/90'
        : 'ring-2 ring-rose-500 bg-rose-50/90';
    }
    return 'hover:ring-2 hover:ring-amber-400 cursor-pointer transition-all';
  };

  const textBody = comfortMode ? 'text-base leading-relaxed' : 'text-sm leading-relaxed';

  const renderChannelIcon = () => {
    switch (scenario.channel) {
      case 'sms':
        return <MessageSquare className="w-4 h-4 text-teal-700" />;
      case 'email':
        return <Mail className="w-4 h-4 text-sky-700" />;
      case 'social':
        return <Video className="w-4 h-4 text-purple-700" />;
      case 'call':
        return <PhoneCall className="w-4 h-4 text-rose-700" />;
      case 'browser':
        return <Globe className="w-4 h-4 text-amber-700" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-rose-700" />;
    }
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Phase Banner */}
      <div className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-2xl px-3.5 py-2.5 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-slate-100">{renderChannelIcon()}</div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {scenario.phaseLabel}
            </p>
            <p className="text-xs font-semibold text-slate-800">{scenario.category}</p>
          </div>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
          {scenario.difficulty}
        </span>
      </div>

      {/* Detective Instruction Bar */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-800">
          <Search className="w-3.5 h-3.5" />
          <span>
            Tap screen clues ({foundClues.length}/{redFlags.length})
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowHint((v) => !v);
            playTone('tap', muted);
          }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 bg-amber-100/80 hover:bg-amber-200/80 px-2.5 py-1 rounded-full transition"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          {showHint ? 'Hide Hint' : 'Hint'}
        </button>
      </div>

      {showHint && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs text-amber-900 font-medium">
          💡 <strong>Tip:</strong> {scenario.hint}
        </div>
      )}

      {/* SIMULATED PHONE APP SCREEN */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl overflow-hidden shadow-md">
        {/* SMS UI */}
        {scenario.channel === 'sms' && (
          <div>
            <div
              onClick={() => inspectClue('sender')}
              className={`bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center justify-between ${clueRingClass('sender')}`}
            >
              <div>
                <p className="font-bold text-slate-900 text-sm">{scenario.senderName}</p>
                <p className="text-xs text-slate-500">{scenario.senderDetail}</p>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                {isFound('sender') ? '🔍 Clue!' : 'Tap sender'}
              </span>
            </div>
            <div className="p-4 space-y-3 bg-slate-50/50">
              <div className={`bg-slate-200/80 text-slate-900 rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[92%] ${textBody}`}>
                {scenario.content.messages[0].text}
              </div>
              <div
                onClick={() => inspectClue('urgency')}
                className={`bg-slate-200/80 text-slate-900 rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[92%] ${textBody} ${clueRingClass('urgency')}`}
              >
                {scenario.content.messages[1].text}
                <div className="mt-1 text-[10px] font-bold text-slate-500">
                  {isFound('urgency') ? '🔍 Urgency trap spotted!' : 'Tap message to inspect'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => inspectClue('url')}
                className={`w-full text-left bg-sky-50 border border-sky-200 rounded-xl px-3.5 py-2.5 text-xs font-mono text-sky-800 break-all ${clueRingClass('url')}`}
              >
                <span className="font-sans font-bold text-[10px] uppercase tracking-wider text-sky-600 block mb-0.5">
                  {isFound('url') ? '🔍 Suspicious Link Inspected' : 'Tap link to inspect (safe simulation)'}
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
              className={`bg-slate-50 border-b border-slate-200 px-4 py-3 ${clueRingClass('domain', true)}`}
            >
              <p className="font-bold text-slate-900 text-sm">{scenario.content.subject}</p>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-slate-600">
                  From: <span className="font-semibold">{scenario.senderName}</span> &lt;{scenario.senderDetail}&gt;
                </p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                  {isFound('domain') ? '✅ Verified!' : 'Inspect'}
                </span>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <p className={`text-slate-800 ${textBody}`}>{scenario.content.body}</p>
              <div
                onClick={() => inspectClue('nolink')}
                className={`border border-slate-200 bg-slate-50 rounded-xl p-3 text-slate-700 ${textBody} ${clueRingClass('nolink', true)}`}
              >
                {scenario.content.note}
                <div className="mt-1.5 text-[10px] font-bold text-slate-500">
                  {isFound('nolink') ? '✅ Safe sign spotted!' : 'Tap to inspect request'}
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
              className={`px-4 py-2.5 border-b border-slate-100 flex items-center justify-between ${clueRingClass('handle')}`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-amber-500 flex items-center justify-center text-white font-bold text-sm">
                  DM
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{scenario.senderName}</p>
                  <p className="text-xs text-slate-500">{scenario.senderDetail}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                {isFound('handle') ? '🔍 Fake account!' : 'Inspect profile'}
              </span>
            </div>

            {/* Simulated Video Canvas */}
            <div
              onClick={() => inspectClue('video')}
              className={`relative bg-slate-900 text-white p-5 flex flex-col items-center justify-center min-h-[175px] text-center ${clueRingClass('video')}`}
            >
              <div className="absolute top-2.5 left-2.5 bg-rose-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Sponsored Ad
              </div>
              <div className="absolute top-2.5 right-2.5 bg-black/50 text-[10px] px-2 py-0.5 rounded">
                0:14 / 0:30
              </div>
              <div className="w-16 h-16 rounded-full bg-slate-700 border-2 border-purple-400 flex items-center justify-center mb-2 relative">
                <Video className="w-7 h-7 text-purple-200 animate-pulse" />
              </div>
              <p className="text-xs font-semibold text-amber-300 bg-black/50 px-3 py-1 rounded-lg">
                &ldquo;Claim your $500 grant today ONLY! Tap below!&rdquo;
              </p>
              <p className="text-[11px] text-slate-300 mt-2">
                {isFound('video')
                  ? '🔍 Lip movement & robotic cadence look AI-generated!'
                  : '(Notice stiff face & odd voice sync — tap video to inspect)'}
              </p>
            </div>

            <div className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1 font-semibold">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> {scenario.content.likes} likes
                </span>
                <span className="bg-emerald-600 text-white font-bold px-3 py-1 rounded-lg text-xs">
                  Claim Grant
                </span>
              </div>
              <p className={`text-slate-800 ${textBody}`}>{scenario.content.caption}</p>
              <div
                onClick={() => inspectClue('bots')}
                className={`bg-slate-50 border border-slate-200 rounded-xl p-2.5 space-y-1.5 ${clueRingClass('bots')}`}
              >
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Top Comments {isFound('bots') ? '• 🔍 Bot pattern spotted!' : '(Tap to inspect)'}
                </p>
                {scenario.content.comments.map((c, idx) => (
                  <p key={idx} className="text-xs text-slate-700 flex items-start gap-1.5">
                    <ThumbsUp className="w-3 h-3 text-slate-400 mt-0.5 shrink-0" />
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
          <div className="bg-slate-900 text-white p-5 space-y-4">
            <div
              onClick={() => inspectClue('unknown_num')}
              className={`rounded-2xl p-3 text-center border border-slate-700 ${
                isFound('unknown_num') ? 'ring-2 ring-rose-400 bg-rose-950/50' : 'bg-slate-800/70 cursor-pointer'
              }`}
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-rose-500/20 border border-rose-400 flex items-center justify-center mb-2">
                <PhoneCall className="w-7 h-7 text-rose-300 animate-pulse" />
              </div>
              <p className="text-lg font-bold">{scenario.content.callerAlias}</p>
              <p className="text-xs text-slate-300 mt-0.5">{scenario.senderDetail}</p>
              <p className="text-[10px] text-amber-300 font-semibold mt-1.5">
                {isFound('unknown_num') ? '🔍 Unknown number spotted!' : 'Tap caller info to inspect'}
              </p>
            </div>

            {/* Voice Clip Player */}
            <div className="bg-slate-800 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleVoice(scenario.content.transcript)}
                  className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs px-3.5 py-2 rounded-full transition"
                >
                  {isPlayingVoice ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlayingVoice ? 'Stop Voice' : 'Play Voice Clip'}
                </button>
                <div className="flex items-end gap-1 h-5">
                  {[3, 6, 4, 8, 5, 9, 4, 6].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${isPlayingVoice ? h * 2.2 : 5}px` }}
                      className="w-1 bg-teal-400 rounded-full transition-all duration-150"
                    />
                  ))}
                </div>
              </div>

              <div
                onClick={() => inspectClue('secrecy')}
                className={`rounded-xl p-2.5 text-slate-200 ${textBody} ${
                  isFound('secrecy')
                    ? 'ring-2 ring-rose-400 bg-rose-950/60'
                    : 'bg-slate-900/60 cursor-pointer hover:ring-1 hover:ring-amber-400'
                }`}
              >
                &ldquo;{scenario.content.transcript}&rdquo;
                <p className="text-[10px] text-amber-300 font-bold mt-1.5">
                  {isFound('secrecy')
                    ? '🔍 Secrecy + instant cash pressure spotted!'
                    : 'Tap transcript to inspect red flags'}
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
              className={`bg-slate-100 border-b border-slate-200 px-3 py-2.5 flex items-center gap-2 ${clueRingClass('address_bar')}`}
            >
              <Lock className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              <div className="bg-white border border-slate-300 rounded-lg px-2.5 py-1 text-[11px] font-mono text-slate-700 truncate flex-1">
                {scenario.senderDetail}
              </div>
              <span className="text-[10px] font-bold text-slate-600 shrink-0">
                {isFound('address_bar') ? '🔍 Fake URL!' : 'Tap URL'}
              </span>
            </div>

            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-700" />
                <h3 className="font-bold text-slate-900 text-base">{scenario.content.pageTitle}</h3>
              </div>
              <div
                onClick={() => inspectClue('countdown')}
                className={`bg-rose-50 border border-rose-200 rounded-xl p-3 text-rose-900 ${clueRingClass('countdown')}`}
              >
                <p className="text-xs font-bold flex items-center justify-between">
                  <span>⚠️ URGENT SECURITY ALERT</span>
                  <span className="font-mono bg-rose-600 text-white px-2 py-0.5 rounded">
                    {formatTimer(secondsLeft)}
                  </span>
                </p>
                <p className={`mt-1.5 ${textBody}`}>{scenario.content.alertBanner}</p>
                <p className="text-[10px] font-bold text-rose-700 mt-1">
                  {isFound('countdown') ? '🔍 Panic timer spotted!' : 'Tap alert banner to inspect'}
                </p>
              </div>
              <div className="space-y-2 opacity-80 pointer-events-none">
                <div className="border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-400">
                  Online Banking Username
                </div>
                <div className="border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-400">
                  Password / PIN
                </div>
                <div className="bg-blue-700 text-white text-center font-bold text-xs py-2.5 rounded-lg">
                  Sign In to Cancel Charge
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOSS LEVEL: COMBO ATTACK */}
        {scenario.channel === 'combo' && (
          <div className="bg-slate-900 text-white p-4 space-y-3.5">
            {/* Incoming Spoofed Call */}
            <div
              onClick={() => inspectClue('caller_id_spoof')}
              className={`rounded-2xl p-3.5 border border-slate-700 ${
                isFound('caller_id_spoof')
                  ? 'ring-2 ring-rose-400 bg-rose-950/60'
                  : 'bg-slate-800 cursor-pointer'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <PhoneCall className="w-5 h-5 text-emerald-400 animate-pulse" />
                  <div>
                    <p className="font-bold text-sm">MetroBank Support</p>
                    <p className="text-[11px] text-slate-300">Live Call • Fraud Desk</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleVoice(scenario.content.callerSpeech);
                  }}
                  className="bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1"
                >
                  {isPlayingVoice ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {isPlayingVoice ? 'Stop' : 'Hear Call'}
                </button>
              </div>
              <p className={`mt-2.5 text-slate-200 ${textBody}`}>
                &ldquo;{scenario.content.callerSpeech}&rdquo;
              </p>
              <p className="text-[10px] text-amber-300 font-bold mt-1.5">
                {isFound('caller_id_spoof')
                  ? '🔍 Caller ID can be faked!'
                  : 'Tap call card to inspect Caller ID'}
              </p>
            </div>

            {/* Simultaneous SMS Notification Banner */}
            <div
              onClick={() => inspectClue('otp_mismatch')}
              className={`bg-white text-slate-900 rounded-2xl p-3.5 border-l-4 border-amber-500 shadow ${clueRingClass('otp_mismatch')}`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-1">
                <span>💬 JUST NOW • MESSAGES</span>
                <span>{isFound('otp_mismatch') ? '🔍 Huge contradiction!' : 'Tap SMS'}</span>
              </div>
              <p className={`font-medium text-slate-900 ${textBody}`}>{scenario.content.smsCode}</p>
            </div>
          </div>
        )}
      </div>

      {/* Clue Explanation Tooltip */}
      {lastClue && (
        <div
          className={`rounded-2xl p-3.5 border text-sm ${
            lastClue.isSafeClue
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-sky-50 border-sky-200 text-sky-950'
          }`}
        >
          <p className="font-bold text-xs uppercase tracking-wider mb-0.5">
            {lastClue.isSafeClue ? '✅ Safe Sign Inspected' : '🔍 Red Flag Inspected'}
          </p>
          <p className="font-bold">{lastClue.label}</p>
          <p className="text-xs mt-0.5 opacity-90">{lastClue.detail}</p>
        </div>
      )}

      {/* STEP 2: WHAT DO YOU DO NEXT? */}
      <div className="space-y-2.5 pt-1">
        <h3 className={`font-bold text-slate-900 ${comfortMode ? 'text-lg' : 'text-base'}`}>
          What do you do next?
        </h3>
        <div className="space-y-2">
          {scenario.choices.map((choice) => {
            const isSelected = selectedChoice?.id === choice.id;
            let btnStyle = 'bg-white border-slate-200 hover:border-teal-500 text-slate-800';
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
                className={`w-full text-left border-2 rounded-2xl px-4 py-3.5 font-medium transition flex items-start gap-3 ${textBody} ${btnStyle}`}
              >
                <span className="font-bold uppercase text-xs mt-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 shrink-0">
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

          <p className={`text-slate-800 ${textBody}`}>{scenario.debrief.explanation}</p>

          <div className="bg-white/90 border border-slate-200 rounded-2xl p-3">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
              🌟 Golden Rule to Remember
            </p>
            <p className={`font-semibold text-slate-900 mt-0.5 ${textBody}`}>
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
