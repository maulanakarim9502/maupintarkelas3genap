import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Lock,
  Maximize2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  Unlock,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ActiveQuizSession,
  ChoiceKey,
  CompletedQuizRecord,
  ExamViolation,
  QuizAttempt,
  SoalPilgan,
  SubBabData,
} from '../types/curriculum';
import {
  calculateStars,
  clearActiveQuizSession,
  getCompletedQuiz,
  loadActiveQuizSession,
  saveActiveQuizSession,
  saveCompletedQuiz,
  unlockCompletedQuiz,
} from '../utils/storage';
import {
  playClickSound,
  playCorrectSound,
  playSelectSound,
  playVictorySound,
  playWrongSound,
} from '../utils/sound';
import { PixelChest, PixelHeart, PixelStar } from './PixelIcons';
import { speakAsRaka } from '../utils/voiceGuide';

interface QuizEngineProps {
  data: SubBabData;
  soundEnabled: boolean;
  voiceGuideEnabled: boolean;
  teacherPin: string;
  onFinishQuiz: (attempt: QuizAttempt) => number;
  onLockChange: (locked: boolean, sessionInfo?: { subBabId: string; title: string }) => void;
}

const KEYS: ChoiceKey[] = ['A', 'B', 'C', 'D'];
const MAX_VIOLATIONS_BEFORE_LOCK = 3;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createOrderAndMaps(
  source: SoalPilgan[],
  shouldShuffle: boolean
): { questionOrder: string[]; optionMaps: Record<string, ChoiceKey[]> } {
  const ordered = shouldShuffle ? shuffleArray(source) : source;
  const questionOrder = ordered.map((q) => q.id);
  const optionMaps: Record<string, ChoiceKey[]> = {};
  for (const q of ordered) {
    optionMaps[q.id] = shouldShuffle ? shuffleArray(KEYS) : [...KEYS];
  }
  return { questionOrder, optionMaps };
}

function reconstructQuestions(
  source: SoalPilgan[],
  questionOrder: string[],
  optionMaps: Record<string, ChoiceKey[]>
): SoalPilgan[] {
  const byId = new Map(source.map((q) => [q.id, q]));
  const list: SoalPilgan[] = [];

  for (const id of questionOrder) {
    const orig = byId.get(id);
    if (!orig) continue;
    const map = optionMaps[id] && optionMaps[id].length === 4 ? optionMaps[id] : KEYS;
    const newPilihan: Record<ChoiceKey, string> = { A: '', B: '', C: '', D: '' };
    let newKunci: ChoiceKey = 'A';
    map.forEach((origKey, idx) => {
      const targetKey = KEYS[idx];
      newPilihan[targetKey] = orig.pilihan[origKey];
      if (origKey === orig.kunci) {
        newKunci = targetKey;
      }
    });
    list.push({
      ...orig,
      pilihan: newPilihan,
      kunci: newKunci,
    });
  }

  // Fallback in case source data changed
  return list.length === source.length ? list : source;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatClockTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return iso;
  }
}

async function tryEnterFullscreen(): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const el = document.documentElement;
  if (document.fullscreenElement) return true;
  if (typeof el.requestFullscreen !== 'function') return false;
  try {
    await el.requestFullscreen();
    return true;
  } catch {
    return false;
  }
}

async function tryExitFullscreen(): Promise<void> {
  if (typeof document === 'undefined') return;
  if (!document.fullscreenElement) return;
  if (typeof document.exitFullscreen !== 'function') return;
  try {
    await document.exitFullscreen();
  } catch {
    // Ignore
  }
}

type QuizPhase = 'briefing' | 'active' | 'submitted';
type PinAction = 'reset_completed' | 'resume_suspended' | 'emergency_exit';

export function QuizEngine({
  data,
  soundEnabled,
  voiceGuideEnabled,
  teacherPin,
  onFinishQuiz,
  onLockChange,
}: QuizEngineProps) {
  const [phase, setPhase] = useState<QuizPhase>('briefing');
  const [wantShuffle, setWantShuffle] = useState(true);
  const [isShuffled, setIsShuffled] = useState(false);
  const [questionOrder, setQuestionOrder] = useState<string[]>(() => data.pilgan.map((q) => q.id));
  const [optionMaps, setOptionMaps] = useState<Record<string, ChoiceKey[]>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ChoiceKey>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [startedAt, setStartedAt] = useState<string>(() => new Date().toISOString());
  const [lastSavedAt, setLastSavedAt] = useState<string>('');
  const [violations, setViolations] = useState(0);
  const [violationLog, setViolationLog] = useState<ExamViolation[]>([]);
  const [suspendedByViolations, setSuspendedByViolations] = useState(false);
  const [resumedBanner, setResumedBanner] = useState(false);
  const [warningModal, setWarningModal] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);
  const [completedAt, setCompletedAt] = useState<string>('');
  const [reviewFilter, setReviewFilter] = useState<'semua' | 'salah'>('semua');

  // Teacher PIN Modal
  const [pinAction, setPinAction] = useState<PinAction | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Debounce violation recording so blur + visibilitychange in the same switch count as 1
  const lastViolationTsRef = useRef<number>(0);
  const fullscreenSupportedRef = useRef<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 3200);
  }, []);

  // Reconstruct ordered questions from persisted order/maps
  const questions = useMemo(
    () => reconstructQuestions(data.pilgan, questionOrder, optionMaps),
    [data.pilgan, optionMaps, questionOrder]
  );

  // Restore active session OR completed locked record when sub-bab mounts/changes
  useEffect(() => {
    const active = loadActiveQuizSession();
    if (active && active.subBabId === data.id) {
      setIsShuffled(active.isShuffled);
      setQuestionOrder(active.questionOrder);
      setOptionMaps(active.optionMaps);
      setCurrentIdx(Math.min(active.currentIdx, Math.max(0, data.pilgan.length - 1)));
      setAnswers(active.answers);
      setElapsedSec(active.elapsedSec);
      setStartedAt(active.startedAt);
      setLastSavedAt(active.lastSavedAt);
      setViolations(active.violations);
      setViolationLog(active.violationLog);
      setSuspendedByViolations(active.suspendedByViolations);
      setResumedBanner(true);
      setConfirmOpen(false);
      setPhase('active');
      onLockChange(true, { subBabId: data.id, title: data.subBabJudul });
      void speakAsRaka(
        `Eh, kamu masih punya ujian ${data.subBabJudul} yang belum selesai di HP ini! Tenang ya, semua jawabanmu tetap aman tersimpan. Yuk lanjutkan sampai selesai!`,
        'semangat',
        voiceGuideEnabled
      );
      return;
    }

    const done = getCompletedQuiz(data.id);
    if (done) {
      setIsShuffled(done.isShuffled);
      setQuestionOrder(done.questionOrder);
      setOptionMaps(done.optionMaps);
      setAnswers(done.answers);
      setElapsedSec(done.attempt.durasiDetik);
      setEarnedXp(done.earnedXp);
      setViolations(done.violations);
      setViolationLog(done.violationLog);
      setCompletedAt(done.completedAt);
      setResumedBanner(false);
      setConfirmOpen(false);
      setPhase('submitted');
      onLockChange(false);
      void speakAsRaka(
        `Ujian ${data.subBabJudul} sudah selesai dan nilaimu ${done.attempt.skor}, terkunci aman di perangkat ini. Kamu bisa membaca pembahasannya di bawah ya!`,
        'ramah',
        voiceGuideEnabled
      );
      return;
    }

    // Fresh briefing state
    const def = createOrderAndMaps(data.pilgan, false);
    setQuestionOrder(def.questionOrder);
    setOptionMaps(def.optionMaps);
    setIsShuffled(false);
    setCurrentIdx(0);
    setAnswers({});
    setElapsedSec(0);
    setViolations(0);
    setViolationLog([]);
    setSuspendedByViolations(false);
    setResumedBanner(false);
    setConfirmOpen(false);
    setWarningModal(null);
    setPhase('briefing');
    onLockChange(false);
    void speakAsRaka(
      `Siap mengerjakan ujian ${data.subBabJudul}? Ini mode ujian ketat ya! Saat dimulai, layar akan terkunci sampai selesai dan jawabanmu otomatis tersimpan di HP ini. Kalau sudah siap, tekan Mulai Ujian Terkunci!`,
      'serius',
      voiceGuideEnabled
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, onLockChange]);

  // Persist active session immediately on every relevant state change
  useEffect(() => {
    if (phase !== 'active') return;
    const nowIso = new Date().toISOString();
    const session: ActiveQuizSession = {
      subBabId: data.id,
      mapelId: data.mapelId,
      mapelNama: data.mapel,
      subBabJudul: data.subBabJudul,
      isShuffled,
      questionOrder,
      optionMaps,
      currentIdx,
      answers,
      elapsedSec,
      startedAt,
      lastSavedAt: nowIso,
      violations,
      violationLog,
      suspendedByViolations,
    };
    saveActiveQuizSession(session);
    setLastSavedAt(nowIso);
  }, [
    answers,
    currentIdx,
    data.id,
    data.mapel,
    data.mapelId,
    data.subBabJudul,
    elapsedSec,
    isShuffled,
    optionMaps,
    phase,
    questionOrder,
    startedAt,
    suspendedByViolations,
    violationLog,
    violations,
  ]);

  // Record a security violation (debounced 1500ms)
  const recordViolation = useCallback(
    (alasan: string) => {
      const now = Date.now();
      if (now - lastViolationTsRef.current < 1500) return;
      lastViolationTsRef.current = now;

      playWrongSound(soundEnabled);
      const entry: ExamViolation = { waktu: new Date().toISOString(), alasan };
      setViolationLog((prev) => [...prev, entry]);
      setViolations((prev) => {
        const next = prev + 1;
        if (next >= MAX_VIOLATIONS_BEFORE_LOCK) {
          setSuspendedByViolations(true);
          setWarningModal(null);
          void speakAsRaka(
            'Waduh, layar ujian terkunci sementara karena sudah tiga kali keluar layar. Jangan panik, semua jawabanmu aman tersimpan. Panggil guru atau orang tua untuk memasukkan PIN ya!',
            'sabar',
            voiceGuideEnabled
          );
        } else {
          setWarningModal(
            `${alasan}. Peringatan ke-${next} dari ${MAX_VIOLATIONS_BEFORE_LOCK}! Jika mencapai ${MAX_VIOLATIONS_BEFORE_LOCK} kali, ujian akan terkunci sementara dan membutuhkan PIN Guru.`
          );
          void speakAsRaka(
            `Ups! Kamu terdeteksi keluar dari layar ujian. Ini peringatan ke-${next} dari ${MAX_VIOLATIONS_BEFORE_LOCK}. Yuk fokus kembali ke soal ya!`,
            'serius',
            voiceGuideEnabled
          );
        }
        return next;
      });
    },
    [soundEnabled, voiceGuideEnabled]
  );

  // Strict browser lockdown listeners during active exam
  useEffect(() => {
    if (phase !== 'active') return;

    // Push guard state to trap mobile/browser Back button
    try {
      window.history.pushState({ examLock: data.id }, '', window.location.href);
    } catch {
      // Ignore in restricted origins
    }

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = 'Ujian sedang berlangsung! Jawabanmu tersimpan, selesaikan ujian sebelum keluar.';
      return e.returnValue;
    };

    const onPopState = () => {
      try {
        window.history.pushState({ examLock: data.id }, '', window.location.href);
      } catch {
        // Ignore
      }
      playWrongSound(soundEnabled);
      showToast('Tombol Kembali dikunci! Selesaikan ujian terlebih dahulu.');
    };

    const onVisibilityChange = () => {
      if (document.hidden && !suspendedByViolations) {
        recordViolation('Terdeteksi berpindah tab atau meninggalkan layar browser');
      }
    };

    const onWindowBlur = () => {
      if (!document.hidden && !suspendedByViolations && !pinAction) {
        recordViolation('Terdeteksi membuka aplikasi/jendela lain');
      }
    };

    const onFullscreenChange = () => {
      const activeFs = Boolean(document.fullscreenElement);
      setIsFullscreen(activeFs);
      if (!activeFs && fullscreenSupportedRef.current && !suspendedByViolations) {
        recordViolation('Keluar dari mode layar penuh (fullscreen)');
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      showToast('Klik kanan dinonaktifkan selama ujian.');
    };

    const onCopyCutPaste = (e: ClipboardEvent) => {
      e.preventDefault();
      showToast('Salin/tempel (copy-paste) dinonaktifkan selama ujian.');
    };

    const onBlockedShortcuts = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'p', 's', 'u', 'a', 'r'].includes(key)) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        e.key === 'F5'
      ) {
        e.preventDefault();
        showToast('Pintasan keyboard ini dikunci selama ujian berlangsung.');
      }
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    window.addEventListener('popstate', onPopState);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('copy', onCopyCutPaste);
    document.addEventListener('cut', onCopyCutPaste);
    document.addEventListener('paste', onCopyCutPaste);
    window.addEventListener('keydown', onBlockedShortcuts);

    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('copy', onCopyCutPaste);
      document.removeEventListener('cut', onCopyCutPaste);
      document.removeEventListener('paste', onCopyCutPaste);
      window.removeEventListener('keydown', onBlockedShortcuts);
    };
  }, [data.id, phase, pinAction, recordViolation, showToast, soundEnabled, suspendedByViolations]);

  // Timer tick (always runs during active exam unless suspended)
  useEffect(() => {
    if (phase !== 'active' || suspendedByViolations) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, suspendedByViolations]);

  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const total = questions.length;

  const selectChoice = useCallback(
    (key: ChoiceKey) => {
      if (phase !== 'active' || suspendedByViolations || !currentQuestion) return;
      playSelectSound(soundEnabled);
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: key }));
    },
    [currentQuestion, phase, soundEnabled, suspendedByViolations]
  );

  // Keyboard navigation (A-D, Left, Right)
  useEffect(() => {
    if (phase !== 'active' || confirmOpen || warningModal || suspendedByViolations || pinAction) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const upper = e.key.toUpperCase();
      if (upper === 'A' || upper === 'B' || upper === 'C' || upper === 'D') {
        selectChoice(upper as ChoiceKey);
      } else if (e.key === 'ArrowRight' && currentIdx < total - 1) {
        playClickSound(soundEnabled);
        setCurrentIdx((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
        playClickSound(soundEnabled);
        setCurrentIdx((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmOpen, currentIdx, phase, pinAction, selectChoice, soundEnabled, suspendedByViolations, total, warningModal]);

  const summary = useMemo(() => {
    let benar = 0;
    for (const q of questions) {
      if (answers[q.id] === q.kunci) benar++;
    }
    const salah = total - benar;
    const skor = total > 0 ? Math.round((benar / total) * 100) : 0;
    const bintang = calculateStars(skor);
    const hati = Math.max(1, Math.min(5, Math.ceil((skor / 100) * 5)));
    return { benar, salah, skor, bintang, hati };
  }, [answers, questions, total]);

  const handleStartExam = async () => {
    playClickSound(soundEnabled);
    const entered = await tryEnterFullscreen();
    fullscreenSupportedRef.current = entered;
    setIsFullscreen(entered);

    const { questionOrder: qOrder, optionMaps: oMaps } = createOrderAndMaps(data.pilgan, wantShuffle);
    const nowIso = new Date().toISOString();
    setIsShuffled(wantShuffle);
    setQuestionOrder(qOrder);
    setOptionMaps(oMaps);
    setCurrentIdx(0);
    setAnswers({});
    setElapsedSec(0);
    setStartedAt(nowIso);
    setLastSavedAt(nowIso);
    setViolations(0);
    setViolationLog([]);
    setSuspendedByViolations(false);
    setResumedBanner(false);
    setWarningModal(null);
    setPhase('active');
    onLockChange(true, { subBabId: data.id, title: data.subBabJudul });
    void speakAsRaka(
      'Oke, ujian dimulai! Kerjakan dengan teliti, jangan terburu-buru, dan jangan pindah tab ya. Aku yakin kamu pasti bisa! Semangat!',
      'semangat',
      voiceGuideEnabled
    );
  };

  const handleSubmit = async () => {
    setConfirmOpen(false);
    setWarningModal(null);
    setSuspendedByViolations(false);
    await tryExitFullscreen();
    fullscreenSupportedRef.current = false;
    setIsFullscreen(false);

    if (summary.skor >= 70) {
      playVictorySound(soundEnabled);
    } else if (summary.skor >= 50) {
      playCorrectSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
    }

    const nowIso = new Date().toISOString();
    const attempt: QuizAttempt = {
      subBabId: data.id,
      mapelId: data.mapelId,
      mapelNama: data.mapel,
      subBabJudul: data.subBabJudul,
      skor: summary.skor,
      benar: summary.benar,
      salah: summary.salah,
      total,
      bintang: summary.bintang,
      durasiDetik: elapsedSec,
      tanggal: nowIso,
      pelanggaran: violations,
    };
    const xp = onFinishQuiz(attempt);
    setEarnedXp(xp);
    setCompletedAt(nowIso);

    const record: CompletedQuizRecord = {
      subBabId: data.id,
      attempt,
      isShuffled,
      questionOrder,
      optionMaps,
      answers,
      earnedXp: xp,
      violations,
      violationLog,
      completedAt: nowIso,
    };
    saveCompletedQuiz(record);
    clearActiveQuizSession();
    setPhase('submitted');
    onLockChange(false);

    if (summary.skor >= 85) {
      void speakAsRaka(
        `Wah, kerennn! Nilaimu ${summary.skor}! Kamu benar ${summary.benar} dari ${total} soal. Aku bangga banget sama kamu!`,
        'bangga',
        voiceGuideEnabled
      );
    } else if (summary.skor >= 70) {
      void speakAsRaka(
        `Bagus sekali! Nilaimu ${summary.skor}! Kamu benar ${summary.benar} dari ${total} soal. Cek lagi pembahasan soal yang masih salah supaya makin jago ya!`,
        'ceria',
        voiceGuideEnabled
      );
    } else {
      void speakAsRaka(
        `Nilaimu ${summary.skor}. Tidak apa-apa ya, tetap semangat! Yuk baca pembahasannya pelan-pelan biar nanti makin paham!`,
        'sabar',
        voiceGuideEnabled
      );
    }
  };

  const openPinModal = (action: PinAction) => {
    playClickSound(soundEnabled);
    setPinAction(action);
    setPinInput('');
    setPinError('');
  };

  const handleVerifyPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() !== teacherPin) {
      playWrongSound(soundEnabled);
      setPinError('PIN Guru salah. Cek PIN di menu Pengaturan (bawaan: 1234).');
      return;
    }

    playCorrectSound(soundEnabled);
    const act = pinAction;
    setPinAction(null);
    setPinInput('');
    setPinError('');

    if (act === 'resume_suspended') {
      setSuspendedByViolations(false);
      setViolations(0);
      const entered = await tryEnterFullscreen();
      fullscreenSupportedRef.current = entered;
      setIsFullscreen(entered);
      showToast('Ujian dibuka kembali oleh Guru.');
    } else if (act === 'emergency_exit') {
      await tryExitFullscreen();
      fullscreenSupportedRef.current = false;
      setIsFullscreen(false);
      clearActiveQuizSession();
      setPhase('briefing');
      onLockChange(false);
    } else if (act === 'reset_completed') {
      unlockCompletedQuiz(data.id);
      setAnswers({});
      setElapsedSec(0);
      setViolations(0);
      setViolationLog([]);
      setPhase('briefing');
      onLockChange(false);
    }
  };

  const renderPinModal = () =>
    pinAction ? (
      <div
        className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Verifikasi PIN Guru"
      >
        <form
          onSubmit={handleVerifyPin}
          className="pixel-panel w-full max-w-md p-6 bg-[#f7f4ec] dark:bg-slate-900 space-y-4"
        >
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <Lock className="w-5 h-5" />
            <h3 className="font-pixel text-base font-bold text-slate-900 dark:text-white">
              Verifikasi PIN Guru / Orang Tua
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {pinAction === 'reset_completed'
              ? 'Masukkan PIN Guru untuk membuka kunci dan mengizinkan siswa mengerjakan ulang ujian sub bab ini.'
              : pinAction === 'resume_suspended'
              ? 'Masukkan PIN Guru untuk membuka kunci ujian yang terhenti karena peringatan keluar layar.'
              : 'Masukkan PIN Guru untuk membatalkan dan keluar dari ujian yang sedang berjalan.'}
          </p>
          <input
            type="password"
            inputMode="numeric"
            autoFocus
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value);
              setPinError('');
            }}
            placeholder="Masukkan PIN (bawaan: 1234)"
            className="w-full px-3.5 py-2.5 border-2 border-[#1f2328] dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-code text-base"
          />
          {pinError && <p className="text-xs font-bold text-rose-600 dark:text-rose-400">{pinError}</p>}
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setPinAction(null);
              }}
              className="pixel-btn pixel-btn-paper px-4 py-2 text-xs"
            >
              Batal
            </button>
            <button type="submit" className="pixel-btn pixel-btn-amber px-4 py-2 text-xs">
              <Unlock className="w-3.5 h-3.5" />
              <span>Buka Kunci</span>
            </button>
          </div>
        </form>
      </div>
    ) : null;

  // ===================== PHASE 1: BRIEFING =====================
  if (phase === 'briefing') {
    return (
      <div className="max-w-2xl mx-auto py-4">
        <div className="border-[3px] border-[#1f2328] dark:border-slate-700 bg-[#f7f4ec] dark:bg-[#222a36] p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/70 border-2 border-[#2f6e33] text-[#2f6e33] dark:text-emerald-400 shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <p className="font-pixel text-xs font-bold text-[#2f6e33] dark:text-emerald-400">
                Mode Keamanan Ujian Ketat
              </p>
              <h2 className="font-pixel text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                {data.subBabJudul} ({data.pilgan.length} Soal PG)
              </h2>
            </div>
          </div>

          <div className="border-2 border-[#d4cbb3] dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
            <p className="font-extrabold text-slate-900 dark:text-white">
              Aturan Selama Mengerjakan Soal:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>
                <strong>Terkunci sampai selesai:</strong> Saat ujian dimulai, menu atas, tombol Kembali, tab Materi, dan pindah bab dikunci otomatis.
              </li>
              <li>
                <strong>Mode layar penuh &amp; anti-pindah tab:</strong> Keluar layar penuh, pindah tab, atau membuka aplikasi lain akan <strong>tercatat sebagai pelanggaran</strong>. Setelah <strong>{MAX_VIOLATIONS_BEFORE_LOCK} kali</strong>, layar terkunci dan butuh <strong>PIN Guru</strong>.
              </li>
              <li>
                <strong>Otomatis tersimpan di HP ini:</strong> Setiap jawaban dan waktu langsung tersimpan. Jika browser ditutup lalu dibuka lagi, siswa <strong>langsung kembali ke nomor soal terakhir</strong>.
              </li>
              <li>
                <strong>1 kali pengerjaan per perangkat:</strong> Setelah dikumpulkan, hasil dikunci. Mengulang ujian hanya bisa dibuka memakai <strong>PIN Guru</strong>.
              </li>
              <li>
                <strong>Anti salin-tempel:</strong> Blok teks, klik kanan, dan copy-paste dinonaktifkan selama ujian.
              </li>
            </ul>
          </div>

          <label className="flex items-center gap-3 p-3 border-2 border-[#2b2924] dark:border-slate-700 bg-[#f2ede0] dark:bg-slate-800 cursor-pointer text-sm font-bold text-slate-800 dark:text-slate-100">
            <input
              type="checkbox"
              checked={wantShuffle}
              onChange={(e) => setWantShuffle(e.target.checked)}
              className="w-4 h-4 accent-[#2f6e33]"
            />
            <Shuffle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>Acak urutan soal &amp; pilihan jawaban (A–D) sebelum mulai</span>
          </label>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Tips Guru (Android): aktifkan <em>Sematkan Aplikasi / App Pinning</em> di pengaturan HP agar tombol Home juga terkunci.
            </p>
            <button
              type="button"
              onClick={handleStartExam}
              className="pixel-btn pixel-btn-emerald px-6 py-3 text-sm whitespace-nowrap shrink-0"
            >
              <Lock className="w-4 h-4" />
              <span>Mulai Ujian Terkunci</span>
            </button>
          </div>
        </div>
        {renderPinModal()}
      </div>
    );
  }

  // ===================== PHASE 3: SUBMITTED (LOCKED ON DEVICE) =====================
  if (phase === 'submitted') {
    const reviewItems = questions
      .map((q, idx) => ({
        q,
        nomor: idx + 1,
        userAnswer: answers[q.id],
        isCorrect: answers[q.id] === q.kunci,
      }))
      .filter((item) => (reviewFilter === 'salah' ? !item.isCorrect : true));

    return (
      <div className="space-y-6">
        <div className="border-[3px] border-[#1f2328] dark:border-slate-700 bg-[#f6f2e4] dark:bg-[#222a36] p-6 sm:p-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-3 border-2 border-[#2f6e33] bg-emerald-50 dark:bg-emerald-950/60 text-xs font-bold text-[#2f6e33] dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4" />
            <span>Hasil Tersimpan &amp; Terkunci di Perangkat Ini</span>
          </div>

          <div className="flex justify-center mb-2">
            <PixelChest size={60} />
          </div>
          <p className="font-pixel text-xs text-[#2f6e33] dark:text-emerald-400">
            Ujian Selesai! {isShuffled ? '· Mode Acak' : ''}
            {completedAt ? ` · ${new Date(completedAt).toLocaleDateString('id-ID')}` : ''}
          </p>
          <h2 className="font-pixel text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2 font-code">
            Nilai: {summary.skor}
          </h2>

          <div className="flex items-center justify-center gap-2 my-3" aria-label={`${summary.bintang} dari 3 bintang`}>
            {[1, 2, 3].map((n) => (
              <PixelStar key={n} size={34} filled={summary.bintang >= n} />
            ))}
          </div>

          <div className="flex items-center justify-center gap-1.5 mb-4" aria-label={`${summary.hati} dari 5 hati`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <PixelHeart key={n} size={20} filled={summary.hati >= n} />
            ))}
          </div>

          <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-200 max-w-lg mx-auto">
            {summary.skor >= 85
              ? 'Hebat sekali! Kamu sudah sangat memahami materi ini.'
              : summary.skor >= 70
              ? 'Bagus! Cek lagi pembahasan soal yang masih salah supaya makin mantap.'
              : 'Tetap semangat! Yuk baca ulang materinya lalu minta izin guru jika ingin mengulang.'}
          </p>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-3xl mx-auto text-sm font-code">
            <div className="p-3 bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-700">
              <p className="text-xs font-body text-slate-500 dark:text-slate-400">Benar</p>
              <p className="text-xl font-extrabold text-[#2f6e33] dark:text-emerald-400">{summary.benar}</p>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-700">
              <p className="text-xs font-body text-slate-500 dark:text-slate-400">Salah / Kosong</p>
              <p className="text-xl font-extrabold text-rose-600 dark:text-rose-400">{summary.salah}</p>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-700">
              <p className="text-xs font-body text-slate-500 dark:text-slate-400">Hadiah XP</p>
              <p className="text-xl font-extrabold text-amber-600 dark:text-amber-400">+{earnedXp}</p>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-700">
              <p className="text-xs font-body text-slate-500 dark:text-slate-400">Waktu</p>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white">{formatTime(elapsedSec)}</p>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-700 col-span-2 sm:col-span-1">
              <p className="text-xs font-body text-slate-500 dark:text-slate-400">Peringatan</p>
              <p
                className={`text-xl font-extrabold ${
                  violations === 0
                    ? 'text-[#2f6e33] dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {violations}x
              </p>
            </div>
          </div>

          {violationLog.length > 0 && (
            <div className="mt-4 max-w-2xl mx-auto text-left p-3 border-2 border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-900 dark:text-rose-200">
              <p className="font-extrabold mb-1">Catatan Keluar Layar ({violationLog.length}):</p>
              <ul className="list-disc pl-5 space-y-0.5">
                {violationLog.map((v, i) => (
                  <li key={i}>
                    <span className="font-code">{formatClockTime(v.waktu)}</span> — {v.alasan}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openPinModal('reset_completed')}
              className="pixel-btn pixel-btn-amber px-5 py-2.5 text-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Izinkan Ulangi (PIN Guru)</span>
            </button>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            Siswa tidak dapat mengulang ujian sendiri tanpa PIN Guru/Orang Tua.
          </p>
        </div>

        {/* Review Header + Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <h3 className="font-pixel text-lg font-bold text-slate-900 dark:text-white">
            Pembahasan Soal
          </h3>
          <div className="flex items-center gap-1 p-1 bg-[#e8e3d5] dark:bg-slate-800 border-2 border-[#1f2328] dark:border-slate-700">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setReviewFilter('semua');
              }}
              className={`px-3 py-1.5 text-xs font-bold cursor-pointer ${
                reviewFilter === 'semua'
                  ? 'bg-[#2f6e33] text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Semua ({total})
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setReviewFilter('salah');
              }}
              className={`px-3 py-1.5 text-xs font-bold cursor-pointer ${
                reviewFilter === 'salah'
                  ? 'bg-rose-700 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Belum Benar ({summary.salah})
            </button>
          </div>
        </div>

        {reviewItems.length === 0 ? (
          <p className="text-center py-8 font-bold text-[#2f6e33] dark:text-emerald-400">
            Semua jawabanmu benar! Tidak ada soal yang salah.
          </p>
        ) : (
          <div className="space-y-4">
            {reviewItems.map(({ q, nomor, userAnswer, isCorrect }) => (
              <div
                key={q.id}
                className="border-2 border-[#2b2924] dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold mb-2">
                  <span className="font-code text-slate-600 dark:text-slate-400">
                    Soal {nomor} · Tingkat: {q.level}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isCorrect
                        ? 'text-[#2f6e33] dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Benar
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> {userAnswer ? 'Salah' : 'Tidak dijawab'}
                      </>
                    )}
                  </span>
                </div>
                <p className="font-bold text-slate-900 dark:text-white mb-3">{q.soal}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm mb-3">
                  {KEYS.map((k) => {
                    const isKey = k === q.kunci;
                    const isPicked = k === userAnswer;
                    let cls =
                      'border-slate-300 dark:border-slate-700 bg-[#f8f6f0] dark:bg-slate-800/60 text-slate-800 dark:text-slate-200';
                    if (isKey) {
                      cls =
                        'border-[#2f6e33] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-bold';
                    } else if (isPicked && !isCorrect) {
                      cls =
                        'border-rose-600 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 font-bold';
                    }
                    return (
                      <div key={k} className={`px-3 py-2 border-2 ${cls}`}>
                        <span className="font-code mr-1.5">{k}.</span>
                        {q.pilihan[k]}
                        {isKey && <span className="ml-1.5 text-xs">(Kunci)</span>}
                        {isPicked && !isKey && <span className="ml-1.5 text-xs">(Pilihanmu)</span>}
                      </div>
                    );
                  })}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 bg-[#f4f1e8] dark:bg-slate-800 px-3.5 py-2.5 border border-[#dcd6c5] dark:border-slate-700">
                  <strong>Pembahasan:</strong> {q.pembahasan}
                </p>
              </div>
            ))}
          </div>
        )}
        {renderPinModal()}
      </div>
    );
  }

  // ===================== PHASE 2: ACTIVE LOCKED EXAM =====================
  return (
    <div className="space-y-5 select-none">
      {/* Strict Security Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-rose-950 text-white border-2 border-[#1f2328] text-xs font-bold">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-amber-300 shrink-0" />
          <span>MODE UJIAN TERKUNCI · Jangan keluar layar / pindah tab</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-code">
          <span className={violations > 0 ? 'text-rose-300' : 'text-emerald-300'}>
            Peringatan: {violations}/{MAX_VIOLATIONS_BEFORE_LOCK}
          </span>
          {!isFullscreen && (
            <button
              type="button"
              onClick={async () => {
                const ok = await tryEnterFullscreen();
                fullscreenSupportedRef.current = ok;
                setIsFullscreen(ok);
              }}
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/15 hover:bg-white/25 border border-white/40 cursor-pointer text-[11px]"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Layar Penuh</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => openPinModal('emergency_exit')}
            className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-500/20 hover:bg-amber-500/35 border border-amber-300/60 text-amber-200 cursor-pointer text-[11px]"
          >
            <Unlock className="w-3 h-3" />
            <span>Darurat (PIN Guru)</span>
          </button>
        </div>
      </div>

      {/* Auto-resume notification */}
      {resumedBanner && (
        <div className="p-3 bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-600 text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-200 flex items-center justify-between gap-3">
          <span>
            Progres ujian terakhirmu berhasil dipulihkan otomatis dari HP ini ({answeredCount}/{total} soal terjawab).
          </span>
          <button
            type="button"
            onClick={() => setResumedBanner(false)}
            className="text-xs underline shrink-0 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Toast message */}
      {toastMsg && (
        <div className="p-2.5 bg-rose-700 text-white border-2 border-[#1f2328] text-xs font-bold text-center">
          {toastMsg}
        </div>
      )}

      {/* Top Quiz Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-[#dfd9c8] dark:border-slate-700">
        <div className="text-sm font-bold text-slate-700 dark:text-slate-200 font-code">
          Terjawab: {answeredCount}/{total}
          {isShuffled && (
            <span className="ml-2 font-body text-xs text-amber-700 dark:text-amber-400">
              · Soal diacak
            </span>
          )}
          {lastSavedAt && (
            <span className="ml-2 font-body text-[11px] text-[#2f6e33] dark:text-emerald-400">
              · Tersimpan otomatis ({formatClockTime(lastSavedAt)})
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-[#1f2328] dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-code font-bold text-slate-900 dark:text-white min-h-[38px]">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTime(elapsedSec)}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              setConfirmOpen(true);
            }}
            className="pixel-btn pixel-btn-emerald px-4 py-1.5 text-xs min-h-[38px]"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>Selesai &amp; Kumpulkan</span>
          </button>
        </div>
      </div>

      {/* Question Number Navigator Grid */}
      <div>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
          Peta Nomor Soal (klik nomor untuk melompat):
        </p>
        <div className="grid grid-cols-10 gap-1.5">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentIdx;
            const isAnswered = answers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setCurrentIdx(idx);
                }}
                aria-label={`Soal nomor ${idx + 1}${isAnswered ? ', sudah dijawab' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`h-9 text-xs font-code font-extrabold border-2 cursor-pointer transition-colors ${
                  isCurrent
                    ? 'bg-amber-400 text-slate-950 border-[#1f2328] shadow-[inset_0_0_0_2px_#ffffff]'
                    : isAnswered
                    ? 'bg-[#2f6e33] text-white border-[#1f2328]'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-[#cfc7b2] dark:border-slate-600 hover:bg-[#f2ede0] dark:hover:bg-slate-700'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Question Card */}
      {currentQuestion && (
        <div className="border-[3px] border-[#1f2328] dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="font-code px-2.5 py-1 bg-[#ebe5d5] dark:bg-slate-800 border border-[#1f2328] dark:border-slate-700 text-slate-900 dark:text-slate-100">
              Soal {currentIdx + 1} dari {total}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  const textToRead = `Soal nomor ${currentIdx + 1}. ${currentQuestion.soal} Pilihan A: ${currentQuestion.pilihan.A}. Pilihan B: ${currentQuestion.pilihan.B}. Pilihan C: ${currentQuestion.pilihan.C}. Pilihan D: ${currentQuestion.pilihan.D}.`;
                  void speakAsRaka(textToRead, 'ramah', true);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/70 border border-[#1f2328] dark:border-amber-700 text-amber-950 dark:text-amber-200 cursor-pointer text-[11px]"
                title="Minta Raka membacakan soal ini"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Bacakan Soal</span>
              </button>
              <span className="text-slate-500 dark:text-slate-400 capitalize">
                Tingkat: {currentQuestion.level}
              </span>
            </div>
          </div>

          <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
            {currentQuestion.soal}
          </p>

          <div className="space-y-2.5">
            {KEYS.map((k) => {
              const selected = answers[currentQuestion.id] === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => selectChoice(k)}
                  className={`w-full text-left p-3.5 sm:p-4 border-2 flex items-start gap-3 cursor-pointer transition-colors min-h-[52px] ${
                    selected
                      ? 'border-[#2f6e33] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100 font-bold shadow-[inset_0_0_0_1px_#2f6e33]'
                      : 'border-[#cfc7b2] dark:border-slate-700 bg-[#faf8f2] dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 hover:border-[#1f2328] dark:hover:border-slate-400'
                  }`}
                >
                  <span
                    className={`w-7 h-7 shrink-0 flex items-center justify-center font-code text-xs font-extrabold border-2 ${
                      selected
                        ? 'bg-[#2f6e33] text-white border-[#1f2328]'
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-[#1f2328] dark:border-slate-600'
                    }`}
                  >
                    {k}
                  </span>
                  <span className="pt-0.5 text-sm sm:text-base leading-snug">
                    {currentQuestion.pilihan[k]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Prev / Next Footer */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => {
            playClickSound(soundEnabled);
            setCurrentIdx((i) => Math.max(0, i - 1));
          }}
          className="pixel-btn pixel-btn-paper px-4 py-2.5 text-sm disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        {currentIdx < total - 1 ? (
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              setCurrentIdx((i) => Math.min(total - 1, i + 1));
            }}
            className="pixel-btn pixel-btn-amber px-5 py-2.5 text-sm"
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              setConfirmOpen(true);
            }}
            className="pixel-btn pixel-btn-emerald px-5 py-2.5 text-sm"
          >
            <Flag className="w-4 h-4" />
            <span>Kumpulkan Ujian</span>
          </button>
        )}
      </div>

      {/* Confirm Submit Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi kumpulkan ujian"
        >
          <div className="pixel-panel w-full max-w-md p-6 bg-[#f7f4ec] dark:bg-slate-900 space-y-4">
            <h3 className="font-pixel text-lg font-bold text-slate-900 dark:text-white">
              Kumpulkan Ujian Sekarang?
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Kamu sudah menjawab <strong className="font-code">{answeredCount}</strong> dari{' '}
              <strong className="font-code">{total}</strong> soal.
              {answeredCount < total && (
                <span className="block mt-1.5 text-rose-600 dark:text-rose-400 font-bold">
                  Masih ada {total - answeredCount} soal yang belum dijawab!
                </span>
              )}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Setelah dikumpulkan, nilai akan langsung tersimpan &amp; terkunci di perangkat ini (tidak bisa diulang tanpa PIN Guru).
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setConfirmOpen(false);
                }}
                className="pixel-btn pixel-btn-paper px-4 py-2 text-xs sm:text-sm"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="pixel-btn pixel-btn-emerald px-5 py-2 text-xs sm:text-sm"
              >
                Ya, Kumpulkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Blocking Violation Warning Modal (1 or 2 violations) */}
      {warningModal && !suspendedByViolations && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4"
          role="alertdialog"
          aria-modal="true"
          aria-label="Peringatan keamanan ujian"
        >
          <div className="pixel-panel w-full max-w-md p-6 bg-[#fff5f5] dark:bg-slate-900 border-rose-700 space-y-4 text-center">
            <div className="mx-auto w-14 h-14 flex items-center justify-center bg-rose-100 dark:bg-rose-950 border-2 border-rose-700 text-rose-700 dark:text-rose-400">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h3 className="font-pixel text-lg font-bold text-rose-800 dark:text-rose-300">
              Peringatan Keamanan!
            </h3>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{warningModal}</p>
            <button
              type="button"
              onClick={async () => {
                playClickSound(soundEnabled);
                setWarningModal(null);
                const ok = await tryEnterFullscreen();
                fullscreenSupportedRef.current = ok;
                setIsFullscreen(ok);
              }}
              className="pixel-btn pixel-btn-emerald px-5 py-2.5 text-sm mx-auto"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Kembali ke Layar Penuh &amp; Lanjutkan</span>
            </button>
          </div>
        </div>
      )}

      {/* Strict Lockout Overlay (>= 3 violations) */}
      {suspendedByViolations && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/95 p-4"
          role="alertdialog"
          aria-modal="true"
          aria-label="Ujian terkunci sementara"
        >
          <div className="pixel-panel w-full max-w-md p-6 bg-[#fff5f5] dark:bg-slate-900 space-y-4 text-center">
            <div className="mx-auto w-16 h-16 flex items-center justify-center bg-rose-700 text-white border-2 border-[#1f2328]">
              <ShieldAlert className="w-9 h-9" />
            </div>
            <h3 className="font-pixel text-xl font-bold text-rose-800 dark:text-rose-300">
              Ujian Terkunci Sementara
            </h3>
            <p className="text-sm text-slate-800 dark:text-slate-200">
              Terdeteksi <strong>{violations} kali</strong> keluar layar / berpindah tab. Seluruh jawabanmu (
              <strong className="font-code">{answeredCount}/{total}</strong>) tetap tersimpan aman di HP ini.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Panggil Guru atau Orang Tua untuk memasukkan <strong>PIN Guru</strong> agar dapat melanjutkan, atau kumpulkan ujian sekarang.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => openPinModal('resume_suspended')}
                className="pixel-btn pixel-btn-amber px-4 py-2.5 text-xs sm:text-sm"
              >
                <Unlock className="w-4 h-4" />
                <span>Lanjutkan (PIN Guru)</span>
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="pixel-btn pixel-btn-emerald px-4 py-2.5 text-xs sm:text-sm"
              >
                <Flag className="w-4 h-4" />
                <span>Kumpulkan Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {renderPinModal()}
    </div>
  );
}
