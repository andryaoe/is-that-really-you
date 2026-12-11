import React from 'react';
import {
  AlertTriangle,
  Battery,
  ChevronLeft,
  Globe,
  Heart,
  Lock,
  Mail,
  MessageSquare,
  PhoneCall,
  PhoneOff,
  Play,
  QrCode,
  Shield,
  Signal,
  Square,
  ThumbsUp,
  Video,
  Wifi,
} from 'lucide-react';
import DeepfakePortrait from './DeepfakePortrait';

export default function ScenarioPhoneMockup({
  scenario,
  comfortMode,
  isFound,
  inspectClue,
  isPlayingVoice,
  handleToggleVoice,
  callState,
  handleAnswerCall,
  handleDeclineCall,
  handleAskSafeWord,
  safeWordTested,
  smsTypingDone,
  secondsLeft,
  formatTimer,
}) {
  const clueRingClass = (clueId, safe = false) => {
    if (isFound(clueId)) {
      return safe ? 'ring-2 ring-emerald-500 bg-emerald-50/95' : 'ring-2 ring-rose-500 bg-rose-50/95';
    }
    return 'hover:ring-2 hover:ring-amber-400 cursor-pointer transition-all';
  };

  const phoneText = comfortMode ? 'text-[14px] leading-snug' : 'text-[12.5px] leading-snug';
  const isDarkScreen = scenario.channel === 'call' || scenario.channel === 'combo';

  const appBarTitle = () => {
    switch (scenario.channel) {
      case 'sms': return { icon: <MessageSquare className="w-3.5 h-3.5" />, label: 'Messages' };
      case 'email': return { icon: <Mail className="w-3.5 h-3.5" />, label: 'Inbox' };
      case 'social': return { icon: <Video className="w-3.5 h-3.5" />, label: 'Social Reels' };
      case 'call': return { icon: <PhoneCall className="w-3.5 h-3.5" />, label: 'Phone Call' };
      case 'browser': return { icon: <Globe className="w-3.5 h-3.5" />, label: 'Browser' };
      default: return { icon: <AlertTriangle className="w-3.5 h-3.5" />, label: 'Call + SMS' };
    }
  };
  const bar = appBarTitle();

  return (
    <div className={`mx-auto w-full ${comfortMode ? 'max-w-[355px]' : 'max-w-[320px]'}`}>
      <div className="bg-slate-900 rounded-[2.2rem] p-[7px] shadow-2xl border-2 border-slate-700 relative">
        <div className={`rounded-[1.75rem] overflow-hidden flex flex-col ${isDarkScreen ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
          <div className={`px-4 pt-2 pb-1.5 flex items-center justify-between text-[10px] font-bold ${isDarkScreen ? 'bg-slate-950 text-slate-200' : 'bg-slate-100 text-slate-800'}`}>
            <span className="font-mono">{scenario.timeOfDay.replace(/ AM| PM/, '')}</span>
            <div className="w-16 h-3.5 bg-black rounded-full flex items-center justify-end px-1.5 border border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            </div>
            <div className="flex items-center gap-1">
              <Signal className="w-3 h-3" /><Wifi className="w-3 h-3" />
              <span className="flex items-center gap-0.5 font-mono text-[9px]">84%<Battery className="w-3.5 h-3.5 text-emerald-500" /></span>
            </div>
          </div>

          <div className={`px-3 py-1.5 border-b flex items-center justify-between text-[11px] font-bold ${isDarkScreen ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
            <span className="inline-flex items-center gap-0.5 text-sky-600"><ChevronLeft className="w-3.5 h-3.5" />Back</span>
            <span className="inline-flex items-center gap-1">{bar.icon}{bar.label}</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 font-extrabold">{scenario.difficulty}</span>
          </div>

          <div className="max-h-[325px] overflow-y-auto">
            {scenario.channel === 'sms' && (
              <div>
                <div onClick={() => inspectClue('sender')} className={`bg-slate-100/80 border-b border-slate-200 px-3 py-2 flex items-center justify-between ${clueRingClass('sender')}`}>
                  <div>
                    <p className="font-bold text-slate-900 text-xs">{scenario.senderName}</p>
                    <p className="text-[10px] text-slate-500">{scenario.senderDetail}</p>
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">{isFound('sender') ? '🔍 Clue!' : 'Tap sender'}</span>
                </div>
                <div className="p-3 space-y-2 bg-slate-50/40">
                  <div className={`bg-slate-200/80 text-slate-900 rounded-2xl rounded-tl-sm px-3 py-2 max-w-[92%] ${phoneText}`}>{scenario.content.messages[0].text}</div>
                  {!smsTypingDone ? (
                    <div className="inline-flex items-center gap-1 bg-slate-200/80 rounded-2xl px-3 py-2">
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:120ms]" />
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:240ms]" />
                    </div>
                  ) : (
                    <>
                      <div onClick={() => inspectClue('urgency')} className={`bg-slate-200/80 text-slate-900 rounded-2xl rounded-tl-sm px-3 py-2 max-w-[92%] ${phoneText} ${clueRingClass('urgency')}`}>
                        {scenario.content.messages[1].text}
                        <div className="mt-1 text-[9px] font-bold text-slate-500">{isFound('urgency') ? '🔍 Red flag!' : 'Tap message'}</div>
                      </div>
                      <button type="button" onClick={() => inspectClue('url')} className={`w-full text-left bg-sky-50 border border-sky-200 rounded-xl px-2.5 py-2 text-[11px] font-mono text-sky-800 break-all ${clueRingClass('url')}`}>
                        <span className="font-sans font-bold text-[9px] uppercase tracking-wider text-sky-600 block mb-0.5">{isFound('url') ? '🔍 Link Inspected' : 'Tap link to inspect'}</span>
                        {scenario.content.linkText}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {scenario.channel === 'email' && (
              <div>
                <div onClick={() => inspectClue('domain')} className={`bg-slate-50 border-b border-slate-200 px-3 py-2 ${clueRingClass('domain', true)}`}>
                  <p className="font-bold text-slate-900 text-xs">{scenario.content.subject}</p>
                  <div className="flex items-center justify-between gap-1 mt-1">
                    <p className="text-[10px] text-slate-600 truncate">From: <strong>{scenario.senderName}</strong> &lt;{scenario.senderDetail}&gt;</p>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 shrink-0">{isFound('domain') ? '✅ Verified!' : 'Inspect'}</span>
                  </div>
                </div>
                <div className="p-3 space-y-2.5">
                  <p className={`text-slate-800 ${phoneText}`}>{scenario.content.body}</p>
                  <div onClick={() => inspectClue('nolink')} className={`border border-slate-200 bg-slate-50 rounded-xl p-2.5 text-slate-700 ${phoneText} ${clueRingClass('nolink', true)}`}>
                    {scenario.content.note}
                    <div className="mt-1 text-[9px] font-bold text-slate-500">{isFound('nolink') ? '✅ Safe sign!' : 'Tap to inspect'}</div>
                  </div>
                </div>
              </div>
            )}
            {scenario.channel === 'social' && (
              <div>
                <div onClick={() => inspectClue('handle')} className={`px-3 py-2 border-b border-slate-100 flex items-center justify-between ${clueRingClass('handle')}`}>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-600 to-amber-500 flex items-center justify-center text-white font-bold text-[10px]">DM</div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{scenario.senderName}</p>
                      <p className="text-[10px] text-slate-500">{scenario.senderDetail}</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">{isFound('handle') ? '🔍 Fake!' : 'Inspect'}</span>
                </div>
                <div onClick={() => inspectClue('video')} className={`relative bg-slate-900 text-white p-3 flex flex-col items-center justify-center min-h-[140px] text-center ${clueRingClass('video')}`}>
                  <div className="absolute top-2 left-2 bg-rose-600 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Sponsored</div>
                  <button type="button" onClick={(e) => { e.stopPropagation(); handleToggleVoice(scenario.content.videoSpeech || scenario.content.caption); }} className="absolute top-2 right-2 bg-teal-600 hover:bg-teal-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    {isPlayingVoice ? <Square className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}{isPlayingVoice ? 'Mute' : 'Hear Ad'}
                  </button>
                  <DeepfakePortrait speaking={isPlayingVoice} found={isFound('video')} />
                  <p className="text-[10px] font-semibold text-amber-300 bg-black/60 px-2.5 py-0.5 rounded mt-1.5">&ldquo;Claim your $500 grant today ONLY!&rdquo;</p>
                  <p className="text-[9px] text-slate-300 mt-1">{isFound('video') ? '🔍 AI glitch & stiff lip-sync!' : 'Tap video face to inspect'}</p>
                </div>
                <div className="p-2.5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-600">
                    <span className="flex items-center gap-1 font-semibold"><Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> {scenario.content.likes}</span>
                    <span className="bg-emerald-600 text-white font-bold px-2.5 py-0.5 rounded text-[10px]">Claim Grant</span>
                  </div>
                  <p className={`text-slate-800 ${phoneText}`}>{scenario.content.caption}</p>
                  <div onClick={() => inspectClue('bots')} className={`bg-slate-50 border border-slate-200 rounded-xl p-2 space-y-1 ${clueRingClass('bots')}`}>
                    <p className="text-[9px] font-bold uppercase text-slate-400">Comments {isFound('bots') ? '• 🔍 Bot pattern!' : '(Tap)'}</p>
                    {scenario.content.comments.map((c, idx) => (
                      <p key={idx} className="text-[10px] text-slate-700 flex items-start gap-1">
                        <ThumbsUp className="w-2.5 h-2.5 text-slate-400 mt-0.5 shrink-0" />
                        <span><strong>{c.user}:</strong> {c.text}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {scenario.channel === 'call' && (
              <div className="p-3 space-y-2.5">
                <div onClick={() => inspectClue('unknown_num')} className={`rounded-2xl p-2.5 text-center border border-slate-800 ${isFound('unknown_num') ? 'ring-2 ring-rose-400 bg-rose-950/50' : 'bg-slate-900 cursor-pointer'}`}>
                  <div className="w-10 h-10 mx-auto rounded-full bg-rose-500/20 border border-rose-400 flex items-center justify-center mb-1"><PhoneCall className="w-5 h-5 text-rose-300 animate-pulse" /></div>
                  <p className="text-sm font-bold">{scenario.content.callerAlias}</p>
                  <p className="text-[10px] text-slate-300">{scenario.senderDetail}</p>
                  <p className="text-[9px] text-amber-300 font-bold mt-1">{isFound('unknown_num') ? '🔍 Unknown number!' : 'Tap caller info'}</p>
                </div>
                {callState === 'ringing' ? (
                  <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 text-center space-y-3">
                    <p className="text-xs font-semibold text-amber-300 animate-pulse">Incoming Call Ringing...</p>
                    <div className="flex items-center justify-center gap-4">
                      <button type="button" onClick={handleDeclineCall} className="flex flex-col items-center gap-1">
                        <span className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg"><PhoneOff className="w-5 h-5" /></span>
                        <span className="text-[10px] text-slate-300 font-bold">Decline</span>
                      </button>
                      <button type="button" onClick={() => handleAnswerCall(scenario.content.transcript)} className="flex flex-col items-center gap-1">
                        <span className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg animate-bounce"><PhoneCall className="w-5 h-5" /></span>
                        <span className="text-[10px] text-emerald-300 font-bold">Answer</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-900 rounded-2xl p-2.5 space-y-2 border border-slate-800">
                    {callState === 'declined' && <p className="text-[10px] font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-800 rounded-lg px-2 py-1">Smart to screen! They left this urgent voicemail:</p>}
                    <div className="flex items-center justify-between gap-2">
                      <button type="button" onClick={() => handleToggleVoice(scenario.content.transcript)} className="inline-flex items-center gap-1.5 bg-teal-600 text-white font-bold text-[11px] px-3 py-1.5 rounded-full">
                        {isPlayingVoice ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}{isPlayingVoice ? 'Stop' : 'Replay Voice'}
                      </button>
                      <div className="flex items-end gap-0.5 h-4">
                        {[3, 6, 4, 8, 5, 9, 4, 6].map((h, i) => (
                          <span key={i} style={{ height: `${isPlayingVoice ? h * 1.8 : 4}px` }} className="w-1 bg-teal-400 rounded-full transition-all duration-150" />
                        ))}
                      </div>
                    </div>
                    <div onClick={() => inspectClue('secrecy')} className={`rounded-xl p-2 text-slate-200 ${phoneText} ${isFound('secrecy') ? 'ring-2 ring-rose-400 bg-rose-950/60' : 'bg-slate-950/70 cursor-pointer'}`}>
                      &ldquo;{scenario.content.transcript}&rdquo;
                      <p className="text-[9px] text-amber-300 font-bold mt-1">{isFound('secrecy') ? '🔍 Secrecy & cash pressure!' : 'Tap transcript'}</p>
                    </div>
                    {scenario.content.safeWordReply && (
                      !safeWordTested ? (
                        <button type="button" onClick={handleAskSafeWord} className="w-full bg-amber-500/20 border border-amber-400/70 text-amber-200 font-bold text-[11px] py-2 px-3 rounded-xl flex items-center justify-center gap-1.5">
                          <Shield className="w-3.5 h-3.5" /><span>Ask &ldquo;What&apos;s our Family Safe Word?&rdquo;</span>
                        </button>
                      ) : (
                        <div className="bg-rose-950/80 border border-rose-500/70 rounded-xl p-2 text-[11px] text-rose-100">
                          <p className="font-bold text-rose-300">🚨 Caller Panicked &amp; Dodged:</p>
                          <p>&ldquo;{scenario.content.safeWordReply}&rdquo;</p>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            )}

            {scenario.channel === 'browser' && (
              <div>
                <div onClick={() => inspectClue('address_bar')} className={`bg-slate-100 border-b border-slate-200 px-2.5 py-2 flex items-center gap-1.5 ${clueRingClass('address_bar')}`}>
                  <Lock className="w-3 h-3 text-slate-600 shrink-0" />
                  <div className="bg-white border border-slate-300 rounded px-2 py-0.5 text-[10px] font-mono text-slate-700 truncate flex-1">{scenario.senderDetail}</div>
                  <span className="text-[9px] font-bold text-slate-600 shrink-0">{isFound('address_bar') ? '🔍 Fake!' : 'Tap URL'}</span>
                </div>
                <div className="p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-blue-700" /><h3 className="font-bold text-slate-900 text-xs">{scenario.content.pageTitle}</h3></div>
                    {scenario.content.hasQr && <div className="p-1 bg-slate-100 border border-slate-300 rounded"><QrCode className="w-5 h-5 text-slate-800" /></div>}
                  </div>
                  <div onClick={() => inspectClue('countdown')} className={`bg-rose-50 border border-rose-200 rounded-xl p-2.5 text-rose-900 ${clueRingClass('countdown')}`}>
                    <p className="text-[10px] font-bold flex items-center justify-between">
                      <span>⚠️ SECURITY ALERT</span>
                      <span className="font-mono bg-rose-600 text-white px-1.5 py-0.5 rounded">{formatTimer(secondsLeft)}</span>
                    </p>
                    <p className={`mt-1 ${phoneText}`}>{scenario.content.alertBanner}</p>
                    <p className="text-[9px] font-bold text-rose-700 mt-1">{isFound('countdown') ? '🔍 Panic trap!' : 'Tap banner'}</p>
                  </div>
                  <div className="space-y-1.5 opacity-80 pointer-events-none">
                    <div className="border border-slate-300 rounded px-2.5 py-1.5 text-[10px] text-slate-400">Account / Card Details</div>
                    <div className="bg-blue-700 text-white text-center font-bold text-[10px] py-1.5 rounded">Continue Now</div>
                  </div>
                </div>
              </div>
            )}

            {scenario.channel === 'combo' && (
              <div className="p-3 space-y-2.5">
                <div onClick={() => inspectClue('caller_id_spoof')} className={`rounded-2xl p-2.5 border border-slate-800 ${isFound('caller_id_spoof') ? 'ring-2 ring-rose-400 bg-rose-950/60' : 'bg-slate-900 cursor-pointer'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PhoneCall className="w-4 h-4 text-emerald-400 animate-pulse" />
                      <div>
                        <p className="font-bold text-xs">{scenario.senderDetail.replace('Spoofed Caller ID: ', '')}</p>
                        <p className="text-[10px] text-slate-300">{callState === 'ringing' ? 'Ringing...' : 'Live Support Call'}</p>
                      </div>
                    </div>
                    {callState !== 'ringing' && (
                      <button type="button" onClick={(e) => { e.stopPropagation(); handleToggleVoice(scenario.content.callerSpeech); }} className="bg-teal-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                        {isPlayingVoice ? <Square className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}{isPlayingVoice ? 'Stop' : 'Hear'}
                      </button>
                    )}
                  </div>
                  {callState === 'ringing' ? (
                    <div className="flex items-center justify-center gap-4 pt-3 pb-1">
                      <button type="button" onClick={(e) => { e.stopPropagation(); handleDeclineCall(); }} className="bg-rose-600 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full inline-flex items-center gap-1"><PhoneOff className="w-3.5 h-3.5" /> Decline</button>
                      <button type="button" onClick={(e) => { e.stopPropagation(); handleAnswerCall(scenario.content.callerSpeech); }} className="bg-emerald-600 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full inline-flex items-center gap-1 animate-pulse"><PhoneCall className="w-3.5 h-3.5" /> Answer</button>
                    </div>
                  ) : (
                    <p className={`mt-2 text-slate-200 ${phoneText}`}>&ldquo;{scenario.content.callerSpeech}&rdquo;</p>
                  )}
                  <p className="text-[9px] text-amber-300 font-bold mt-1.5">{isFound('caller_id_spoof') ? '🔍 Caller ID can be faked!' : 'Tap call card'}</p>
                </div>
                <div onClick={() => inspectClue('otp_mismatch')} className={`bg-white text-slate-900 rounded-xl p-2.5 border-l-4 border-amber-500 shadow ${clueRingClass('otp_mismatch')}`}>
                  <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 mb-0.5">
                    <span>💬 SMS JUST NOW</span><span>{isFound('otp_mismatch') ? '🔍 Contradiction!' : 'Tap SMS'}</span>
                  </div>
                  <p className={`font-medium text-slate-900 ${phoneText}`}>{scenario.content.smsCode}</p>
                </div>
              </div>
            )}
          </div>

          <div className={`py-2 flex justify-center ${isDarkScreen ? 'bg-slate-950' : 'bg-white border-t border-slate-100'}`}>
            <div className={`w-20 h-1 rounded-full ${isDarkScreen ? 'bg-slate-700' : 'bg-slate-300'}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
