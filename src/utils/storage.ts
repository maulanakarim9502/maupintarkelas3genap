import {
  ActiveQuizSession,
  AppSettings,
  CompletedQuizRecord,
  QuizAttempt,
  UserProgress,
} from '../types/curriculum';

const PROGRESS_KEY = 'dbk_maupintar_progress_v1';
const SETTINGS_KEY = 'dbk_maupintar_settings_v1';
const ACTIVE_QUIZ_KEY = 'dbk_maupintar_active_quiz_v1';
const COMPLETED_QUIZZES_KEY = 'dbk_maupintar_completed_quizzes_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  bestScores: {},
  materiDibaca: [],
  riwayatKuis: [],
};

export const DEFAULT_SETTINGS: AppSettings = {
  temaGelap: false,
  ukuranHuruf: 'sedang',
  suaraAktif: true,
  pemanduSuaraAktif: true,
  pinGuru: '1234',
  agamaAktif: 'islam',
  tampilkanBahasaInggris: true,
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
      materiDibaca: Array.isArray(parsed.materiDibaca) ? parsed.materiDibaca : [],
      riwayatKuis: Array.isArray(parsed.riwayatKuis) ? parsed.riwayatKuis : [],
      terakhirDibuka: parsed.terakhirDibuka,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Storage full or disabled; fail silently
  }
}

export function clearProgress(): UserProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(PROGRESS_KEY);
      window.localStorage.removeItem(ACTIVE_QUIZ_KEY);
      window.localStorage.removeItem(COMPLETED_QUIZZES_KEY);
    } catch {
      // Ignore
    }
  }
  return { ...DEFAULT_PROGRESS };
}

export function loadActiveQuizSession(): ActiveQuizSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_QUIZ_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveQuizSession>;
    if (!parsed.subBabId || !Array.isArray(parsed.questionOrder)) return null;
    return {
      subBabId: parsed.subBabId,
      mapelId: parsed.mapelId ?? '',
      mapelNama: parsed.mapelNama ?? '',
      subBabJudul: parsed.subBabJudul ?? '',
      isShuffled: Boolean(parsed.isShuffled),
      questionOrder: parsed.questionOrder,
      optionMaps: parsed.optionMaps && typeof parsed.optionMaps === 'object' ? parsed.optionMaps : {},
      currentIdx: typeof parsed.currentIdx === 'number' ? Math.max(0, parsed.currentIdx) : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      elapsedSec: typeof parsed.elapsedSec === 'number' ? Math.max(0, parsed.elapsedSec) : 0,
      startedAt: parsed.startedAt ?? new Date().toISOString(),
      lastSavedAt: parsed.lastSavedAt ?? new Date().toISOString(),
      violations: typeof parsed.violations === 'number' ? Math.max(0, parsed.violations) : 0,
      violationLog: Array.isArray(parsed.violationLog) ? parsed.violationLog : [],
      suspendedByViolations: Boolean(parsed.suspendedByViolations),
    };
  } catch {
    return null;
  }
}

export function saveActiveQuizSession(session: ActiveQuizSession): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ACTIVE_QUIZ_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearActiveQuizSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ACTIVE_QUIZ_KEY);
  } catch {
    // Ignore
  }
}

export function loadCompletedQuizzes(): Record<string, CompletedQuizRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(COMPLETED_QUIZZES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, CompletedQuizRecord>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function getCompletedQuiz(subBabId: string): CompletedQuizRecord | null {
  const all = loadCompletedQuizzes();
  return all[subBabId] ?? null;
}

export function saveCompletedQuiz(record: CompletedQuizRecord): void {
  if (typeof window === 'undefined') return;
  try {
    const all = loadCompletedQuizzes();
    all[record.subBabId] = record;
    window.localStorage.setItem(COMPLETED_QUIZZES_KEY, JSON.stringify(all));
  } catch {
    // Ignore
  }
}

export function unlockCompletedQuiz(subBabId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const all = loadCompletedQuizzes();
    delete all[subBabId];
    window.localStorage.setItem(COMPLETED_QUIZZES_KEY, JSON.stringify(all));
  } catch {
    // Ignore
  }
}

export function loadSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      temaGelap: Boolean(parsed.temaGelap),
      ukuranHuruf: parsed.ukuranHuruf ?? 'sedang',
      suaraAktif: parsed.suaraAktif !== undefined ? Boolean(parsed.suaraAktif) : true,
      pemanduSuaraAktif:
        parsed.pemanduSuaraAktif !== undefined ? Boolean(parsed.pemanduSuaraAktif) : true,
      pinGuru: typeof parsed.pinGuru === 'string' && parsed.pinGuru.length >= 4 ? parsed.pinGuru : '1234',
      agamaAktif: parsed.agamaAktif ?? 'islam',
      tampilkanBahasaInggris:
        parsed.tampilkanBahasaInggris !== undefined ? Boolean(parsed.tampilkanBahasaInggris) : true,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore
  }
}

export function calculateStars(score: number): 0 | 1 | 2 | 3 {
  if (score >= 85) return 3;
  if (score >= 70) return 2;
  if (score >= 50) return 1;
  return 0;
}

export function calculateLevel(xp: number): { level: number; currentXp: number; nextLevelXp: number } {
  const perLevel = 150;
  const level = Math.floor(xp / perLevel) + 1;
  const currentXp = xp % perLevel;
  return { level, currentXp, nextLevelXp: perLevel };
}

export function recordQuizResult(
  prev: UserProgress,
  attempt: QuizAttempt
): { next: UserProgress; earnedXp: number } {
  const existing = prev.bestScores[attempt.subBabId];
  const isImproved = !existing || attempt.skor > existing.skor;
  const earnedXp = Math.max(15, Math.round(attempt.benar * 5 + attempt.bintang * 10));

  const nextBest = isImproved
    ? {
        skor: attempt.skor,
        bintang: attempt.bintang,
        benar: attempt.benar,
        total: attempt.total,
        terakhir: attempt.tanggal,
      }
    : existing;

  const next: UserProgress = {
    ...prev,
    xp: prev.xp + earnedXp,
    bestScores: {
      ...prev.bestScores,
      [attempt.subBabId]: nextBest,
    },
    riwayatKuis: [attempt, ...prev.riwayatKuis].slice(0, 30),
  };

  return { next, earnedXp };
}

export function markMateriRead(prev: UserProgress, subBabId: string): UserProgress {
  if (prev.materiDibaca.includes(subBabId)) return prev;
  return {
    ...prev,
    xp: prev.xp + 20,
    materiDibaca: [...prev.materiDibaca, subBabId],
  };
}
