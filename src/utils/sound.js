let audioCtx = null;
let currentAudio = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(type = 'tap', muted = false) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'notify') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.setValueAtTime(880, now + 0.09);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.start(now);
    osc.stop(now + 0.25);
  } else if (type === 'clue') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(783.99, now + 0.08);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.22);
  } else if (type === 'good') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.08);
    osc.frequency.setValueAtTime(1046.5, now + 0.16);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now);
    osc.stop(now + 0.35);
  } else if (type === 'bad') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.25);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.start(now);
    osc.stop(now + 0.28);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.start(now);
    osc.stop(now + 0.08);
  }
}

function detectClipProfile(text) {
  const t = String(text || '');
  if (t.includes('it is Leo')) return { file: '/audio/leo-call.mp3', gender: 'male', rate: 1.15, pitch: 1.05 };
  if (t.includes('silly code words')) return { file: '/audio/leo-safeword.mp3', gender: 'male', rate: 1.22, pitch: 1.12 };
  if (t.includes('Apple gift cards')) return { file: '/audio/sarah-call.mp3', gender: 'female', rate: 1.14, pitch: 1.08 };
  if (t.includes('asking weird questions')) return { file: '/audio/sarah-safeword.mp3', gender: 'female', rate: 1.2, pitch: 1.12 };
  if (t.includes('five hundred dollar grant')) return { file: '/audio/dr-marcus.mp3', gender: 'male', rate: 1.08, pitch: 0.96 };
  if (t.includes('MetroBank Fraud Prevention')) return { file: '/audio/bank-otp.mp3', gender: 'male', rate: 1.02, pitch: 0.92 };
  if (t.includes('Security Support')) return { file: '/audio/tech-otp.mp3', gender: 'male', rate: 1.06, pitch: 0.95 };
  return { file: null, gender: 'male', rate: 1.05, pitch: 1.0 };
}

function fallbackSpeech(text, profile, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) setTimeout(onEnd, 1800);
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices() || [];
    const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    const maleHint = /male|david|mark|guy|daniel|ryan|brian|andrew|george|james|alex|tom/i;
    const femaleHint = /female|samantha|victoria|ava|jenny|aria|karen|sara|emma|olivia/i;

    const picked =
      profile.gender === 'male'
        ? enVoices.find((v) => maleHint.test(v.name)) || enVoices[0]
        : enVoices.find((v) => femaleHint.test(v.name)) || enVoices[0];

    if (picked) utter.voice = picked;
    utter.rate = profile.rate;
    utter.pitch = profile.pitch;
    utter.volume = 0.95;
    utter.onend = () => { if (onEnd) onEnd(); };
    utter.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(utter);
  } catch {
    if (onEnd) setTimeout(onEnd, 1800);
  }
}

export function speakVoiceClip(text, muted = false, onEnd) {
  stopVoiceClip();
  if (muted) {
    if (onEnd) setTimeout(onEnd, 1500);
    return;
  }

  const profile = detectClipProfile(text);
  if (profile.file && typeof Audio !== 'undefined') {
    try {
      const audio = new Audio(profile.file);
      currentAudio = audio;
      audio.onended = () => {
        if (currentAudio === audio) currentAudio = null;
        if (onEnd) onEnd();
      };
      audio.onerror = () => {
        if (currentAudio === audio) currentAudio = null;
        fallbackSpeech(text, profile, onEnd);
      };
      audio.play().catch(() => {
        if (currentAudio === audio) currentAudio = null;
        fallbackSpeech(text, profile, onEnd);
      });
      return;
    } catch {
      // fall through to speechSynthesis
    }
  }
  fallbackSpeech(text, profile, onEnd);
}

export function stopVoiceClip() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
