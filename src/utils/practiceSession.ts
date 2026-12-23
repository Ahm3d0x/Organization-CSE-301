import type { ActiveTab, Question, StatusFilter, TypeFilter } from '../types/quiz';

export interface PracticeSessionState {
  questionId: string | null;
  lectureFilter: string;
  typeFilter: TypeFilter;
  statusFilter: StatusFilter;
  shuffledOrder: string[] | null;
}

export const DEFAULT_PRACTICE_SESSION: PracticeSessionState = {
  questionId: null,
  lectureFilter: 'all',
  typeFilter: 'all',
  statusFilter: 'all',
  shuffledOrder: null,
};

const VALID_TABS: ReadonlySet<ActiveTab> = new Set([
  'practice',
  'exams',
  'microops',
  'cheatsheet',
]);

const VALID_TYPES: ReadonlySet<TypeFilter> = new Set([
  'all',
  'tf',
  'match',
  'fill',
  'mcq',
]);

const VALID_STATUSES: ReadonlySet<StatusFilter> = new Set([
  'all',
  'unanswered',
  'wrong',
  'bookmarked',
]);

export function sanitizeActiveTab(raw: unknown): ActiveTab {
  if (typeof raw === 'string' && VALID_TABS.has(raw as ActiveTab)) {
    return raw as ActiveTab;
  }
  return 'practice';
}

export function sanitizePracticeSession(
  raw: unknown,
  validLectureIds: Iterable<string>
): PracticeSessionState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PRACTICE_SESSION };
  }

  const candidate = raw as Partial<PracticeSessionState>;
  const lectureSet = new Set(validLectureIds);

  const lectureFilter =
    typeof candidate.lectureFilter === 'string' &&
    (candidate.lectureFilter === 'all' || lectureSet.has(candidate.lectureFilter))
      ? candidate.lectureFilter
      : 'all';

  const typeFilter =
    typeof candidate.typeFilter === 'string' &&
    VALID_TYPES.has(candidate.typeFilter as TypeFilter)
      ? (candidate.typeFilter as TypeFilter)
      : 'all';

  const statusFilter =
    typeof candidate.statusFilter === 'string' &&
    VALID_STATUSES.has(candidate.statusFilter as StatusFilter)
      ? (candidate.statusFilter as StatusFilter)
      : 'all';

  const questionId =
    typeof candidate.questionId === 'string' && candidate.questionId.length > 0
      ? candidate.questionId
      : null;

  const shuffledOrder =
    Array.isArray(candidate.shuffledOrder) &&
    candidate.shuffledOrder.length > 0 &&
    candidate.shuffledOrder.every((id) => typeof id === 'string')
      ? [...candidate.shuffledOrder]
      : null;

  return {
    questionId,
    lectureFilter,
    typeFilter,
    statusFilter,
    shuffledOrder,
  };
}

/**
 * Finds the saved question inside the visible list, falling back to index 0
 * if the question is unset or no longer visible under the active filters.
 */
export function resolveQuestionIndex(
  questions: Pick<Question, 'id'>[],
  savedQuestionId: string | null
): number {
  if (!savedQuestionId || questions.length === 0) return 0;
  const idx = questions.findIndex((q) => q.id === savedQuestionId);
  return idx >= 0 ? idx : 0;
}

/**
 * Applies a persisted manual shuffle order without mutating the source array.
 */
export function applyShuffleOrder<T extends Pick<Question, 'id'>>(
  questions: T[],
  shuffledOrder: string[] | null
): T[] {
  if (!shuffledOrder || shuffledOrder.length === 0) return questions;
  const rank = new Map(shuffledOrder.map((id, i) => [id, i]));
  return [...questions].sort(
    (a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999)
  );
}
