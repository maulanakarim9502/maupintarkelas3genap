import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Loader2,
  Play,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  replayLastRakaCue,
  stopVoiceGuide,
  subscribeVoiceGuide,
  VoiceGuideState,
} from '../utils/voiceGuide';

interface VoiceGuideDockProps {
  enabled: boolean;
  onToggleEnabled: () => void;
  examLocked?: boolean;
}

function RakaPixelAvatar({ speaking }: { speaking: boolean }) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={`w-11 h-11 shrink-0 transition-transform ${speaking ? 'scale-105' : ''}`}
      role="img"
      aria-label="Avatar Raka, pemandu belajar"
    >
      {/* Background sky tile */}
      <rect width="36" height="36" fill="#dbeafe" />
      {/* Shirt */}
      <rect x="7" y="27" width="22" height="9" fill="#2f6e33" />
      <rect x="14" y="27" width="8" height="9" fill="#fef08a" />
      {/* Neck */}
      <rect x="15" y="24" width="6" height="4" fill="#f3c095" />
      {/* Face */}
      <rect x="9" y="10" width="18" height="15" fill="#f7caa4" />
      {/* Ears */}
      <rect x="7" y="15" width="2" height="5" fill="#eab386" />
      <rect x="27" y="15" width="2" height="5" fill="#eab386" />
      {/* Hair / neat cap */}
      <rect x="8" y="5" width="20" height="6" fill="#dc2626" />
      <rect x="6" y="9" width="24" height="3" fill="#b91c1c" />
      <rect x="15" y="6" width="6" height="3" fill="#fef08a" />
      {/* Eyes */}
      <rect x="12" y="15" width="3" height="3" fill="#1f2328" />
      <rect x="21" y="15" width="3" height="3" fill="#1f2328" />
      <rect x="12" y="15" width="1" height="1" fill="#ffffff" />
      <rect x="21" y="15" width="1" height="1" fill="#ffffff" />
      {/* Cheeks */}
      <rect x="10" y="19" width="2" height="2" fill="#fca5a5" opacity="0.7" />
      <rect x="24" y="19" width="2" height="2" fill="#fca5a5" opacity="0.7" />
      {/* Mouth (animated open smile when speaking) */}
      {speaking ? (
        <>
          <rect x="14" y="20" width="8" height="3" fill="#7f1d1d" />
          <rect x="15" y="20" width="6" height="1" fill="#ffffff" />
        </>
      ) : (
        <rect x="14" y="21" width="8" height="2" fill="#7f1d1d" />
      )}
    </svg>
  );
}

export function VoiceGuideDock({
  enabled,
  onToggleEnabled,
  examLocked = false,
}: VoiceGuideDockProps) {
  const [guide, setGuide] = useState<VoiceGuideState>({
    status: 'idle',
    currentText: '',
    emotion: 'ceria',
  });
  const [expanded, setExpanded] = useState(true);

  useEffect(() => subscribeVoiceGuide(setGuide), []);

  // Automatically expand briefly if autoplay is waiting for the user's first tap
  useEffect(() => {
    if (guide.status === 'waiting_gesture') {
      setExpanded(true);
    }
  }, [guide.status]);

  const isSpeaking = guide.status === 'speaking';
  const isLoading = guide.status === 'loading';
  const isWaiting = guide.status === 'waiting_gesture';

  return (
    <div
      className="fixed bottom-4 right-4 z-50 no-print max-w-[330px] w-[calc(100vw-2rem)] sm:w-auto"
      aria-live="polite"
    >
      {/* Subtitle bubble when expanded */}
      {expanded && guide.currentText && (
        <div
          className={`mb-2 p-3 border-[3px] border-[#1f2328] shadow-[4px_4px_0_#1f2328] text-xs leading-relaxed ${
            isWaiting
              ? 'bg-amber-50 dark:bg-amber-950/95 text-amber-950 dark:text-amber-100'
              : examLocked
              ? 'bg-rose-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100'
              : 'bg-[#fbfaf5] dark:bg-slate-900 text-slate-800 dark:text-slate-100'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-pixel text-[10px] font-bold text-[#2f6e33] dark:text-emerald-400">
              {examLocked ? 'Raka · Pengawas Ujian' : 'Raka · Pemandu Belajar (10 th)'}
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              aria-label="Sembunyikan teks panduan"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="font-medium line-clamp-4">{guide.currentText}</p>
          {isWaiting && enabled && (
            <button
              type="button"
              onClick={() => replayLastRakaCue(true)}
              className="mt-2 w-full pixel-btn pixel-btn-emerald px-3 py-1.5 text-xs justify-center"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Ketuk untuk Mulai Suara Raka!</span>
            </button>
          )}
          {guide.status === 'error' && guide.errorMessage && (
            <p className="mt-1.5 text-[11px] font-bold text-rose-600 dark:text-rose-400">
              {guide.errorMessage}
            </p>
          )}
        </div>
      )}

      {/* Compact Control Dock */}
      <div className="flex items-center justify-between gap-2.5 p-1.5 pr-2.5 bg-[#f7f4ec] dark:bg-slate-900 border-[3px] border-[#1f2328] dark:border-slate-700 shadow-[4px_4px_0_#1f2328]">
        <button
          type="button"
          onClick={() => {
            if (isWaiting && enabled) {
              replayLastRakaCue(true);
            } else {
              setExpanded((v) => !v);
            }
          }}
          className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
          title="Tampilkan atau sembunyikan panduan Raka"
        >
          <div className="border-2 border-[#1f2328] overflow-hidden shrink-0">
            <RakaPixelAvatar speaking={isSpeaking} />
          </div>
          <div className="min-w-0">
            <p className="font-pixel text-[11px] font-bold text-slate-900 dark:text-white truncate flex items-center gap-1.5">
              <span>Raka</span>
              {isLoading && <Loader2 className="w-3 h-3 animate-spin text-amber-600" />}
              {isSpeaking && (
                <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                  <span className="w-1 bg-[#2f6e33] h-1.5 animate-pulse" />
                  <span className="w-1 bg-[#2f6e33] h-3 animate-pulse" />
                  <span className="w-1 bg-[#2f6e33] h-2 animate-pulse" />
                </span>
              )}
            </p>
            <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 truncate">
              {!enabled
                ? 'Suara dimatikan'
                : isWaiting
                ? 'Ketuk untuk mulai!'
                : isLoading
                ? 'Menyiapkan suara...'
                : isSpeaking
                ? 'Sedang memandu...'
                : 'Siap memandu'}
            </p>
          </div>
          {!expanded && guide.currentText && (
            <ChevronUp className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          )}
        </button>

        <div className="flex items-center gap-1 shrink-0">
          {enabled && (isSpeaking || isLoading) ? (
            <button
              type="button"
              onClick={() => stopVoiceGuide()}
              className="w-8 h-8 flex items-center justify-center border-2 border-[#1f2328] bg-rose-100 hover:bg-rose-200 text-rose-800 cursor-pointer"
              title="Hentikan suara"
              aria-label="Hentikan suara Raka"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!enabled) {
                  onToggleEnabled();
                }
                replayLastRakaCue(true);
              }}
              className="w-8 h-8 flex items-center justify-center border-2 border-[#1f2328] bg-emerald-100 hover:bg-emerald-200 text-[#166534] cursor-pointer"
              title="Ulangi panduan Raka"
              aria-label="Ulangi panduan Raka"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (enabled) stopVoiceGuide();
              onToggleEnabled();
            }}
            className={`w-8 h-8 flex items-center justify-center border-2 border-[#1f2328] cursor-pointer ${
              enabled
                ? 'bg-amber-200 hover:bg-amber-300 text-amber-950'
                : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
            title={enabled ? 'Matikan suara pemandu' : 'Aktifkan suara pemandu'}
            aria-label={enabled ? 'Matikan suara pemandu' : 'Aktifkan suara pemandu'}
          >
            {enabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
