import type {
  AnswerRecord,
  ExamAttempt,
  ExamMode,
  LectureMeta,
  MatchQuestion,
  Question,
  QuestionType,
  StatusFilter,
  TypeFilter,
} from '../types/quiz';
import { FINAL_EXAM_MODELS } from '../data/finalModels.js';

export interface FinalExamModelMeta {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  durationSec: number;
  questionIds: string[];
}

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Deterministic shuffle seeded by string id so matching right columns stay stable
 * across re-renders without mutating source data.
 */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const rng = () => {
    hash += 0x6d2b79f5;
    let t = hash;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return shuffleArray(items, rng);
}

export function isMatchComplete(
  question: MatchQuestion,
  selections: Record<string, string>
): boolean {
  return question.pairs.every((p) => Boolean(selections[p.id]));
}

export function gradeMatch(
  question: MatchQuestion,
  selections: Record<string, string>
): boolean {
  if (!isMatchComplete(question, selections)) return false;
  return question.pairs.every((p) => selections[p.id] === p.id);
}

export function gradeQuestion(question: Question, record: AnswerRecord): boolean {
  switch (question.type) {
    case 'mcq':
      return record.selectedMcqIndex === question.correctIndex;
    case 'tf':
      return record.selectedTf === question.answer;
    case 'fill':
      return record.selectedFill === question.correctOption;
    case 'match':
      return gradeMatch(question, record.matchSelections ?? {});
  }
}

export function isRecordAnswered(question: Question, record?: AnswerRecord): boolean {
  if (!record) return false;
  switch (question.type) {
    case 'mcq':
      return typeof record.selectedMcqIndex === 'number';
    case 'tf':
      return typeof record.selectedTf === 'boolean';
    case 'fill':
      return typeof record.selectedFill === 'string' && record.selectedFill.length > 0;
    case 'match':
      return isMatchComplete(question, record.matchSelections ?? {});
  }
}

export interface FilterOptions {
  lectureId: string; // 'all' or lecture id
  type: TypeFilter;
  status: StatusFilter;
  answers: Record<string, AnswerRecord>;
  bookmarks: string[];
  retrySubsetIds?: string[] | null;
}

export function filterQuestions(questions: Question[], opts: FilterOptions): Question[] {
  const bookmarkSet = new Set(opts.bookmarks);
  const subsetSet = opts.retrySubsetIds ? new Set(opts.retrySubsetIds) : null;

  return questions.filter((q) => {
    if (subsetSet) {
      return subsetSet.has(q.id);
    }
    if (opts.lectureId !== 'all' && q.lectureId !== opts.lectureId) {
      return false;
    }
    if (opts.type !== 'all' && q.type !== opts.type) {
      return false;
    }
    const rec = opts.answers[q.id];
    const answered = isRecordAnswered(q, rec);

    if (opts.status === 'unanswered' && answered) return false;
    if (opts.status === 'wrong' && (!answered || rec?.isCorrect)) return false;
    if (opts.status === 'bookmarked' && !bookmarkSet.has(q.id)) return false;

    return true;
  });
}

export function getTypeLabel(type: QuestionType): string {
  switch (type) {
    case 'mcq':
      return 'MCQ';
    case 'tf':
      return 'T/F + Fix';
    case 'match':
      return 'Matching';
    case 'fill':
      return 'Fill';
  }
}

export function formatTimeMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface GeneratedExam {
  mode: ExamMode;
  title: string;
  questionIds: string[];
  durationSec: number;
}

/**
 * Generates a balanced mixed exam:
 * - 'final': 25 mixed questions across all loaded lectures (25 min)
 * - 'model-1'..'model-5': deterministic non-overlapping 28-question Final Exam Models (28 min)
 * - lectureId: 20 mixed questions from that lecture (20 min)
 */
export function generateExam(
  lectures: LectureMeta[],
  mode: ExamMode,
  rng: () => number = Math.random
): GeneratedExam {
  const prebuiltModels = FINAL_EXAM_MODELS as FinalExamModelMeta[];
  const matchedModel = prebuiltModels.find((m) => m.id === mode);
  if (matchedModel) {
    return {
      mode: matchedModel.id,
      title: matchedModel.title,
      questionIds: [...matchedModel.questionIds],
      durationSec: matchedModel.durationSec,
    };
  }

  if (mode === 'final') {
    const all = lectures.flatMap((l) => l.questions);
    const targetCount = Math.min(25, all.length);
    const byType: Record<QuestionType, Question[]> = {
      mcq: shuffleArray(
        all.filter((q) => q.type === 'mcq'),
        rng
      ),
      tf: shuffleArray(
        all.filter((q) => q.type === 'tf'),
        rng
      ),
      fill: shuffleArray(
        all.filter((q) => q.type === 'fill'),
        rng
      ),
      match: shuffleArray(
        all.filter((q) => q.type === 'match'),
        rng
      ),
    };

    // Exam-aligned mix prioritizing T/F, Matching, and Fill over MCQ (total 25)
    const desired: Record<QuestionType, number> = {
      tf: 10,
      match: 5,
      fill: 5,
      mcq: 5,
    };

    const picked: Question[] = [];
    const used = new Set<string>();
    (Object.keys(desired) as QuestionType[]).forEach((t) => {
      for (const q of byType[t].slice(0, desired[t])) {
        picked.push(q);
        used.add(q.id);
      }
    });

    if (picked.length < targetCount) {
      const remaining = shuffleArray(
        all.filter((q) => !used.has(q.id)),
        rng
      );
      for (const q of remaining) {
        if (picked.length >= targetCount) break;
        picked.push(q);
      }
    }

    return {
      mode: 'final',
      title: 'Mixed Final Exam Simulator',
      questionIds: shuffleArray(picked, rng).map((q) => q.id),
      durationSec: 25 * 60,
    };
  }

  const lecture = lectures.find((l) => l.id === mode);
  if (!lecture) {
    return generateExam(lectures, 'final', rng);
  }
  const targetCount = Math.min(20, lecture.questions.length);
  const picked = shuffleArray(lecture.questions, rng).slice(0, targetCount);

  return {
    mode: lecture.id,
    title: `${lecture.title} Quiz`,
    questionIds: picked.map((q) => q.id),
    durationSec: 20 * 60,
  };
}

export interface ExamBreakdown {
  score: number;
  total: number;
  accuracy: number;
  byLecture: { lectureId: string; label: string; correct: number; total: number }[];
  byType: { type: QuestionType; label: string; correct: number; total: number }[];
}

export function evaluateExam(
  questions: Question[],
  answers: Record<string, AnswerRecord>,
  lectures: LectureMeta[]
): ExamBreakdown {
  const lectureLookup = new Map(lectures.map((l) => [l.id, l.shortLabel]));
  const lecStats = new Map<string, { correct: number; total: number }>();
  const typeStats = new Map<QuestionType, { correct: number; total: number }>();

  let score = 0;
  for (const q of questions) {
    const rec = answers[q.id];
    const isRight = rec ? gradeQuestion(q, rec) : false;
    if (isRight) score += 1;

    const lStat = lecStats.get(q.lectureId) ?? { correct: 0, total: 0 };
    lStat.total += 1;
    if (isRight) lStat.correct += 1;
    lecStats.set(q.lectureId, lStat);

    const tStat = typeStats.get(q.type) ?? { correct: 0, total: 0 };
    tStat.total += 1;
    if (isRight) tStat.correct += 1;
    typeStats.set(q.type, tStat);
  }

  const total = questions.length;
  const accuracy = total === 0 ? 0 : Math.round((score / total) * 100);

  return {
    score,
    total,
    accuracy,
    byLecture: lectures
      .filter((l) => lecStats.has(l.id))
      .map((l) => ({
        lectureId: l.id,
        label: lectureLookup.get(l.id) ?? l.id,
        ...(lecStats.get(l.id) ?? { correct: 0, total: 0 }),
      })),
    byType: (['tf', 'match', 'fill', 'mcq'] as QuestionType[])
      .filter((t) => typeStats.has(t))
      .map((type) => ({
        type,
        label: getTypeLabel(type),
        ...(typeStats.get(type) ?? { correct: 0, total: 0 }),
      })),
  };
}

export function createExamAttempt(
  exam: GeneratedExam,
  questions: Question[],
  answers: Record<string, AnswerRecord>,
  lectures: LectureMeta[],
  startedAt: number,
  submittedAt: number = Date.now()
): ExamAttempt {
  const breakdown = evaluateExam(questions, answers, lectures);
  return {
    id: `exam-${submittedAt}-${Math.floor(Math.random() * 1000)}`,
    mode: exam.mode,
    title: exam.title,
    startedAt,
    submittedAt,
    durationSec: exam.durationSec,
    questionIds: exam.questionIds,
    answers,
    score: breakdown.score,
    total: breakdown.total,
    accuracy: breakdown.accuracy,
  };
}

/**
 * Splits a T/F statement around its exact `wrongSegment` for highlighted correction rendering.
 */
export function splitWrongSegment(
  statement: string,
  wrongSegment?: string
): { before: string; segment: string; after: string } | null {
  if (!wrongSegment) return null;
  const idx = statement.indexOf(wrongSegment);
  if (idx === -1) return null;
  return {
    before: statement.slice(0, idx),
    segment: wrongSegment,
    after: statement.slice(idx + wrongSegment.length),
  };
}

/**
 * Splits a fill-in-the-blank sentence around the `_____` marker.
 */
export function splitBlankSentence(
  sentence: string
): { before: string; after: string } {
  const marker = '_____';
  const idx = sentence.indexOf(marker);
  if (idx === -1) return { before: sentence, after: '' };
  return {
    before: sentence.slice(0, idx),
    after: sentence.slice(idx + marker.length),
  };
}
