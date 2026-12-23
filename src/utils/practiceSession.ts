import type { ActiveTab, AnswerRecord, Question, StatusFilter, TypeFilter } from '../types/quiz';

export interface PracticeSessionState {
  questionId: string | null;
  lectureFilter: string;
  typeFilter: TypeFilter;
  statusFilter: StatusFilter;
  shuffledOrder: string[] | null;
  /** True once the user explicitly navigated, answered, shuffled, or filtered. */
  explicit?: boolean;
  updatedAt?: number;
}

export const DEFAULT_PRACTICE_SESSION: PracticeSessionState = {
  questionId: null,
  lectureFilter: 'all',
  typeFilter: 'all',
  statusFilter: 'all',
  shuffledOrder: null,
  explicit: false,
  updatedAt: 0,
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

  const explicit = candidate.explicit === true;
  const updatedAt =
    typeof candidate.updatedAt === 'number' && Number.isFinite(candidate.updatedAt)
      ? candidate.updatedAt
      : 0;

  return {
    questionId,
    lectureFilter,
    typeFilter,
    statusFilter,
    shuffledOrder,
    explicit,
    updatedAt,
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
 * Resolves the initial question index on app open:
 * 1. If the user explicitly navigated/answered in a saved session, return that exact question.
 * 2. Otherwise, if answered history already exists (e.g., first open after session tracking was added),
 *    resume at the next unanswered question after the most recently answered item (or first unanswered).
 * 3. Otherwise fall back to savedQuestionId or index 0.
 */
export function resolveInitialQuestionIndex(
  questions: Pick<Question, 'id'>[],
  session: PracticeSessionState,
  answers: Record<string, Pick<AnswerRecord, 'updatedAt'>>
): number {
  if (questions.length === 0) return 0;

  if (session.explicit && session.questionId) {
    const exact = questions.findIndex((q) => q.id === session.questionId);
    if (exact >= 0) return exact;
  }

  let latestIdx = -1;
  let latestTime = -1;
  let firstUnansweredIdx = -1;

  for (let i = 0; i < questions.length; i += 1) {
    const rec = answers[questions[i].id];
    if (rec) {
      const ts = typeof rec.updatedAt === 'number' ? rec.updatedAt : 0;
      if (ts >= latestTime) {
        latestTime = ts;
        latestIdx = i;
      }
    } else if (firstUnansweredIdx === -1) {
      firstUnansweredIdx = i;
    }
  }

  if (latestIdx >= 0) {
    for (let i = latestIdx + 1; i < questions.length; i += 1) {
      if (!answers[questions[i].id]) return i;
    }
    if (firstUnansweredIdx >= 0) return firstUnansweredIdx;
    return latestIdx;
  }

  return resolveQuestionIndex(questions, session.questionId);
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
