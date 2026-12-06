export type VoiceEmotion = 'ceria' | 'ramah' | 'semangat' | 'serius' | 'bangga' | 'sabar';

export interface VoiceGuideState {
  status: 'idle' | 'loading' | 'speaking' | 'waiting_gesture' | 'error';
  currentText: string;
  emotion: VoiceEmotion;
  errorMessage?: string;
}

type Listener = (state: VoiceGuideState) => void;

const blobUrlCache = new Map<string, string>();
const listeners = new Set<Listener>();

let state: VoiceGuideState = {
  status: 'idle',
  currentText: '',
  emotion: 'ceria',
};

let activeAudio: HTMLAudioElement | null = null;
let activeAbort: AbortController | null = null;
let pendingCue: { text: string; emotion: VoiceEmotion } | null = null;
let lastCue: { text: string; emotion: VoiceEmotion } | null = null;
let gestureArmed = false;
let requestToken = 0;

function emit(patch: Partial<VoiceGuideState>) {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn(state));
}

export function subscribeVoiceGuide(listener: Listener): () => void {
  listeners.add(listener);
  listener(state);
  return () => {
    listeners.delete(listener);
  };
}

export function getVoiceGuideState(): VoiceGuideState {
  return state;
}

export function stopVoiceGuide(): void {
  requestToken++;
  pendingCue = null;
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio = null;
  }
  if (state.status !== 'idle') {
    emit({ status: 'idle', errorMessage: undefined });
  }
}

function armFirstGestureUnlock() {
  if (gestureArmed || typeof window === 'undefined') return;
  gestureArmed = true;

  const unlock = () => {
    gestureArmed = false;
    window.removeEventListener('pointerdown', unlock, true);
    window.removeEventListener('keydown', unlock, true);
    if (pendingCue) {
      const cue = pendingCue;
      pendingCue = null;
      void speakAsRaka(cue.text, cue.emotion, true);
    }
  };

  window.addEventListener('pointerdown', unlock, true);
  window.addEventListener('keydown', unlock, true);
}

export async function speakAsRaka(
  text: string,
  emotion: VoiceEmotion = 'ramah',
  enabled = true
): Promise<void> {
  const cleanText = text.replace(/\s+/g, ' ').trim();
  if (!cleanText) return;

  lastCue = { text: cleanText, emotion };

  if (!enabled) {
    stopVoiceGuide();
    emit({ currentText: cleanText, emotion, status: 'idle', errorMessage: undefined });
    return;
  }

  if (typeof window === 'undefined') return;

  // Cancel previous audio/fetch cleanly
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio = null;
  }

  const myToken = ++requestToken;
  const cacheKey = `${emotion}::${cleanText}`;

  try {
    let url = blobUrlCache.get(cacheKey);
    if (!url) {
      emit({ status: 'loading', currentText: cleanText, emotion, errorMessage: undefined });
      const controller = new AbortController();
      activeAbort = controller;

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText, emotion }),
        signal: controller.signal,
      });

      if (myToken !== requestToken) return;

      if (!res.ok) {
        let errText = 'Suara pemandu belum bisa diputar.';
        try {
          const j = (await res.json()) as { error?: string };
          if (j?.error) errText = j.error;
        } catch {
          // ignore
        }
        emit({ status: 'error', currentText: cleanText, emotion, errorMessage: errText });
        return;
      }

      const blob = await res.blob();
      if (myToken !== requestToken) return;

      url = URL.createObjectURL(blob);
      blobUrlCache.set(cacheKey, url);
      if (blobUrlCache.size > 60) {
        const oldestKey = blobUrlCache.keys().next().value;
        if (oldestKey) {
          const oldestUrl = blobUrlCache.get(oldestKey);
          if (oldestUrl) URL.revokeObjectURL(oldestUrl);
          blobUrlCache.delete(oldestKey);
        }
      }
    }

    if (myToken !== requestToken) return;

    const audio = new Audio(url);
    activeAudio = audio;

    audio.onended = () => {
      if (myToken === requestToken) {
        activeAudio = null;
        emit({ status: 'idle' });
      }
    };
    audio.onerror = () => {
      if (myToken === requestToken) {
        activeAudio = null;
        emit({ status: 'error', errorMessage: 'Gagal memutar audio WAV.' });
      }
    };

    try {
      await audio.play();
      if (myToken === requestToken) {
        pendingCue = null;
        emit({ status: 'speaking', currentText: cleanText, emotion, errorMessage: undefined });
      }
    } catch (playErr: unknown) {
      if (myToken !== requestToken) return;
      const name = playErr instanceof Error ? playErr.name : '';
      if (name === 'NotAllowedError') {
        // Browser blocked autoplay until first user tap/click
        pendingCue = { text: cleanText, emotion };
        activeAudio = null;
        armFirstGestureUnlock();
        emit({ status: 'waiting_gesture', currentText: cleanText, emotion, errorMessage: undefined });
      } else {
        activeAudio = null;
        emit({ status: 'error', errorMessage: 'Audio tidak dapat diputar di browser ini.' });
      }
    }
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === 'AbortError') return;
    if (myToken !== requestToken) return;
    emit({
      status: 'error',
      currentText: cleanText,
      emotion,
      errorMessage: 'Koneksi ke layanan suara terganggu.',
    });
  }
}

export function replayLastRakaCue(enabled = true): void {
  if (!lastCue) return;
  void speakAsRaka(lastCue.text, lastCue.emotion, enabled);
}
