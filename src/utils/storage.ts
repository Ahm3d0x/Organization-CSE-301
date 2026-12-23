import type { ActiveTab, AnswerRecord, ExamAttempt } from '../types/quiz';
import type { MicroOpsProgressRecord } from '../types/microOps';
import {
  DEFAULT_PRACTICE_SESSION,
  type PracticeSessionState,
} from './practiceSession';

const KEYS = {
  answers: 'cse301_practice_answers_v1',
  bookmarks: 'cse301_bookmarks_v1',
  autoAdvance: 'cse301_auto_advance_v1',
  examHistory: 'cse301_exam_history_v1',
  microOps: 'cse301_microops_v1',
  practiceSession: 'cse301_practice_session_v1',
  activeTab: 'cse301_active_tab_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully.
  }
}

export function loadPracticeAnswers(): Record<string, AnswerRecord> {
  return readJson<Record<string, AnswerRecord>>(KEYS.answers, {});
}

export function savePracticeAnswers(answers: Record<string, AnswerRecord>): void {
  writeJson(KEYS.answers, answers);
}

export function loadBookmarks(): string[] {
  return readJson<string[]>(KEYS.bookmarks, []);
}

export function saveBookmarks(bookmarks: string[]): void {
  writeJson(KEYS.bookmarks, bookmarks);
}

export function loadAutoAdvance(): boolean {
  return readJson<boolean>(KEYS.autoAdvance, false);
}

export function saveAutoAdvance(enabled: boolean): void {
  writeJson(KEYS.autoAdvance, enabled);
}

export function loadExamHistory(): ExamAttempt[] {
  return readJson<ExamAttempt[]>(KEYS.examHistory, []);
}

export function saveExamHistory(history: ExamAttempt[]): void {
  writeJson(KEYS.examHistory, history);
}

export function loadMicroOpsProgress(): Record<string, MicroOpsProgressRecord> {
  return readJson<Record<string, MicroOpsProgressRecord>>(KEYS.microOps, {});
}

export function saveMicroOpsProgress(
  progress: Record<string, MicroOpsProgressRecord>
): void {
  writeJson(KEYS.microOps, progress);
}

export function loadPracticeSession(): unknown {
  return readJson<PracticeSessionState>(KEYS.practiceSession, DEFAULT_PRACTICE_SESSION);
}

export function savePracticeSession(state: PracticeSessionState): void {
  writeJson(KEYS.practiceSession, state);
}

export function loadActiveTab(): unknown {
  return readJson<ActiveTab>(KEYS.activeTab, 'practice');
}

export function saveActiveTab(tab: ActiveTab): void {
  writeJson(KEYS.activeTab, tab);
}
