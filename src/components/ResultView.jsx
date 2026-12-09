import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Heart,
  RotateCcw,
  Share2,
  Shield,
  Users,
  XCircle,
} from 'lucide-react';
import { getRankInfo } from '../data/scenarios';

export default function ResultView({
  results,
  totalScenarios,
  comfortMode,
  onRestart,
  onStartFamilyMode,
}) {
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedFamily, setCopiedFamily] = useState(false);

  const correctCount = results.filter((r) => r.correct).length;
  const cluesFound = results.reduce((sum, r) => sum + r.cluesFound, 0);
  const totalClues = results.reduce((sum, r) => sum + r.totalClues, 0);

  const rawScore =
    (correctCount / Math.max(1, totalScenarios)) * 85 +
    (correctCount > 0 ? (cluesFound / Math.max(1, totalClues)) * 15 : 0);
  const scorePercent = Math.min(100, Math.round(rawScore));

  const rankInfo = getRankInfo(scorePercent);

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://andryaoeproject.vercel.app';

  const shareParams = new URLSearchParams({
    score: String(scorePercent),
    rank: rankInfo.rank,
    caught: String(correctCount),
    total: String(totalScenarios),
  }).toString();

  const shareUrl = `${origin}/share?${shareParams}`;
  const ogPreviewUrl = `${origin}/api/og?${shareParams}`;
  const familyUrl = `${origin}/?mode=family`;

  const shareText = `I scored ${scorePercent}% (${rankInfo.rank}) on "Is That Really You?" — spotting AI voice clones, deepfakes & fake texts! Can you protect your phone?`;

  const handleCopy = async (text, setter) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 2000);
    } catch {
      // ignore
    }
  };

  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const warpcastUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;

  const bodySize = comfortMode ? 'text-base' : 'text-sm';

  return (
    <div className="space-y-5 pb-8">
      {/* Main Score Badge */}
      <div className={`border-2 rounded-3xl p-5 text-center space-y-2 shadow-sm ${rankInfo.bg}`}>
        <div className="text-4xl">{rankInfo.emoji}</div>
        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
          Day Complete • Final Safety Score
        </p>
        <h2 className={`text-4xl font-black ${rankInfo.color}`}>{scorePercent}% Safe</h2>
        <p className="text-lg font-extrabold text-slate-900">{rankInfo.rank}</p>
        <p className={`text-slate-700 ${bodySize}`}>{rankInfo.summary}</p>

        <div className="flex justify-center gap-3 pt-2 text-xs font-bold text-slate-700">
          <span className="bg-white/80 px-3 py-1.5 rounded-full border border-slate-200">
            🛡️ Threats Handled: {correctCount}/{totalScenarios}
          </span>
          <span className="bg-white/80 px-3 py-1.5 rounded-full border border-slate-200">
            🔍 Clues Spotted: {cluesFound}/{totalClues}
          </span>
        </div>
      </div>

      {/* Live Dynamic Open Graph Share Card Preview */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Share2 className="w-3.5 h-3.5 text-teal-700" />
            Your Shareable Score Card
          </p>
          <span className="text-[10px] font-bold bg-teal-50 text-teal-800 px-2 py-0.5 rounded-full">
            Dynamic OG
          </span>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
          <img
            src={ogPreviewUrl}
            alt={`Score card showing ${scorePercent}% Safe`}
            className="w-full h-auto block"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 px-3 rounded-xl text-center transition"
          >
            Share on X
          </a>
          <a
            href={warpcastUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs py-3 px-3 rounded-xl text-center transition"
          >
            Share on Farcaster
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 px-3 rounded-xl text-center transition"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => handleCopy(shareUrl, setCopiedShare)}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 transition"
          >
            {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedShare ? 'Link Copied!' : 'Copy Score Link'}
          </button>
        </div>
      </div>

      {/* Send to Parents / Grandparents Feature */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span>Protect Someone You Love</span>
        </div>
        <p className={`text-amber-950 ${bodySize}`}>
          Send a calm, large-text <strong>Family Comfort Mode</strong> link to your parents or grandparents so they can practice safely.
        </p>
        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={() =>
              handleCopy(
                `Hey! Try this fun 4-minute phone safety game so we can spot AI scams together: ${familyUrl}`,
                setCopiedFamily
              )
            }
            className="flex-1 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 transition"
          >
            <Users className="w-4 h-4" />
            {copiedFamily ? 'Family Invite Copied!' : 'Copy Family Invite Link'}
          </button>
          <button
            type="button"
            onClick={onStartFamilyMode}
            className="bg-white border border-amber-300 text-amber-900 font-bold text-xs py-3 px-3 rounded-xl transition"
          >
            Preview Mode
          </button>
        </div>
      </div>

      {/* Scenario Breakdown */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-2.5 shadow-sm">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          Your Day Breakdown
        </h3>
        <div className="divide-y divide-slate-100">
          {results.map((r) => (
            <div key={r.id} className="py-2.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-slate-900">{r.title}</p>
                <p className="text-xs text-slate-500">
                  {r.category} • Clues: {r.cluesFound}/{r.totalClues}
                </p>
              </div>
              {r.correct ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Play Again + Bounty Attribution */}
      <button
        type="button"
        onClick={onRestart}
        className="w-full bg-teal-700 hover:bg-teal-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Play Again</span>
      </button>

      <div className="text-center text-xs text-slate-500 space-y-1 pt-1">
        <p className="flex items-center justify-center gap-1 font-semibold text-slate-600">
          <Shield className="w-3.5 h-3.5 text-teal-700" />
          Built for{' '}
          <a
            href="https://poidh.xyz/base/bounty/1586"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-700 underline inline-flex items-center gap-0.5"
          >
            poidh Bounty #1586 <ExternalLink className="w-3 h-3" />
          </a>
        </p>
      </div>
    </div>
  );
}
