import type {
  FillQuestion,
  LectureMeta,
  MatchPair,
  MatchQuestion,
  McqQuestion,
  Question,
  TfQuestion,
} from '../types/quiz';

export const MIXED_LECTURE_ID = 'mixed';

export const COMPREHENSIVE_EXAM_SPEC = {
  tfCount: 12,
  tfFalseTarget: 8,
  matchCount: 2,
  matchPairsPerQuestion: 10,
  fillCount: 8,
  fillOptionCount: 7,
  mcqCount: 8,
  totalQuestions: 30,
  durationSec: 30 * 60,
} as const;

export interface CleanCrossPair extends MatchPair {
  sourceLectureId: string;
  sourceQuestionId: string;
}

const CONTEXT_DEPENDENT_PATTERN =
  /\b(above|below|shown|figure|diagram|segment\s+\d|loop\s+\d|row\s+[ab]|step\s+\d|opcode\s+0|hex\s+\d)\b/i;

export function createSeededRng(seed: string): () => number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return () => {
    hash += 0x6d2b79f5;
    let t = hash;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function getOptionStyleBucket(
  option: string
): 'binary' | 'hex' | 'decimal' | 'formula' | 'short' | 'phrase' {
  const trimmed = option.trim();
  if (/^[01]{4,}(\s*[01]{4,})*$/.test(trimmed)) return 'binary';
  if (/^0x[0-9a-fA-F]+$|^[0-9A-F]{4,}$/.test(trimmed)) return 'hex';
  if (/^[\d.,%+\-−×/\s]+([a-zA-Z]{0,3})$/.test(trimmed)) return 'decimal';
  if (/[=×÷+/^²³₁₂₀¹⁰⁻_]/.test(trimmed)) return 'formula';
  if (trimmed.split(/\s+/).length <= 2) return 'short';
  return 'phrase';
}

/**
 * Collects self-contained matching pairs from no-diagram match questions across all lectures.
 */
export function collectCleanCrossCurriculumPairs(lectures: LectureMeta[]): CleanCrossPair[] {
  const pairs: CleanCrossPair[] = [];
  for (const lecture of lectures) {
    for (const q of lecture.questions) {
      if (q.type !== 'match' || q.diagramId) continue;
      for (const p of q.pairs) {
        if (CONTEXT_DEPENDENT_PATTERN.test(`${p.left} ${p.right}`)) continue;
        pairs.push({
          id: p.id,
          left: p.left,
          right: p.right,
          sourceLectureId: lecture.id,
          sourceQuestionId: q.id,
        });
      }
    }
  }
  return pairs;
}

/**
 * Synthesizes a cross-curriculum matching question with `pairCount` unique pairs
 * distributed across as many distinct lectures as possible.
 */
export function buildCrossCurriculumMatchQuestion(
  allCleanPairs: CleanCrossPair[],
  options: {
    id: string;
    topic: string;
    pairCount: number;
    lectureLabels: Record<string, string>;
    rng: () => number;
    usedLeftKeys: Set<string>;
    usedRightKeys: Set<string>;
    usedPairIds: Set<string>;
    preferredQuestionIds?: Set<string>;
  }
): MatchQuestion {
  const {
    id,
    topic,
    pairCount,
    lectureLabels,
    rng,
    usedLeftKeys,
    usedRightKeys,
    usedPairIds,
    preferredQuestionIds,
  } = options;

  const isUsable = (p: CleanCrossPair, perLecture: Map<string, number>, maxPerLec: number, usedQIds: Set<string>, enforceDistinctQ: boolean) => {
    if (usedPairIds.has(p.id)) return false;
    if (usedLeftKeys.has(normalizeText(p.left))) return false;
    if (usedRightKeys.has(normalizeText(p.right))) return false;
    if ((perLecture.get(p.sourceLectureId) ?? 0) >= maxPerLec) return false;
    if (enforceDistinctQ && usedQIds.has(p.sourceQuestionId)) return false;
    return true;
  };

  const candidates = shuffleWithRng(allCleanPairs, rng);
  // Sort preferred source question pairs first while preserving shuffled tie-breaking
  candidates.sort((a, b) => {
    const aPref = preferredQuestionIds?.has(a.sourceQuestionId) ? 0 : 1;
    const bPref = preferredQuestionIds?.has(b.sourceQuestionId) ? 0 : 1;
    return aPref - bPref;
  });

  const chosen: CleanCrossPair[] = [];
  const perLecture = new Map<string, number>();
  const usedQIds = new Set<string>();

  const take = (p: CleanCrossPair) => {
    chosen.push(p);
    usedPairIds.add(p.id);
    usedLeftKeys.add(normalizeText(p.left));
    usedRightKeys.add(normalizeText(p.right));
    usedQIds.add(p.sourceQuestionId);
    perLecture.set(p.sourceLectureId, (perLecture.get(p.sourceLectureId) ?? 0) + 1);
  };

  // Pass 1: At most 1 pair per lecture and 1 per source question (maximizes syllabus breadth)
  for (const p of candidates) {
    if (chosen.length >= pairCount) break;
    if (isUsable(p, perLecture, 1, usedQIds, true)) take(p);
  }
  // Pass 2: Allow up to 2 pairs per lecture while still keeping distinct source questions
  for (const p of candidates) {
    if (chosen.length >= pairCount) break;
    if (isUsable(p, perLecture, 2, usedQIds, true)) take(p);
  }
  // Pass 3: Relax distinct source question constraint if needed
  for (const p of candidates) {
    if (chosen.length >= pairCount) break;
    if (isUsable(p, perLecture, 3, usedQIds, false)) take(p);
  }
  // Pass 4: Fallback if bank is small (never crash)
  for (const p of candidates) {
    if (chosen.length >= pairCount) break;
    if (isUsable(p, perLecture, pairCount, usedQIds, false)) take(p);
  }

  const orderedPairs = shuffleWithRng(chosen, rng).map((p, idx) => ({
    id: `${id}-p${idx + 1}`,
    left: p.left,
    right: p.right,
    sourceLectureId: p.sourceLectureId,
  }));

  const coveredLabels = Array.from(
    new Set(orderedPairs.map((p) => lectureLabels[p.sourceLectureId] ?? p.sourceLectureId.toUpperCase()))
  );

  return {
    id,
    lectureId: MIXED_LECTURE_ID,
    type: 'match',
    topic,
    prompt: `Match all ${orderedPairs.length} concepts from across the entire course (${coveredLabels.join(', ')}) on the left with their exact definitions on the right.`,
    pairs: orderedPairs,
    explanation: `Cross-curriculum synthesis covering ${coveredLabels.join(', ')}. Review each pair's source lecture tag above to reinforce weak chapters.`,
  };
}

/**
 * Expands a fill-in-the-blank question's word bank from 4 options up to `targetCount` (e.g. 7)
 * using plausible, non-duplicate distractors from other fill questions.
 */
export function expandFillQuestion(
  question: FillQuestion,
  allFillQuestions: FillQuestion[],
  targetCount: number = COMPREHENSIVE_EXAM_SPEC.fillOptionCount,
  rng: () => number = Math.random
): FillQuestion {
  const existing = [...question.options];
  const seen = new Set(existing.map(normalizeText));
  seen.add(normalizeText(question.correctOption));

  const targetBucket = getOptionStyleBucket(question.correctOption);
  const candidates: { option: string; score: number; tie: number }[] = [];

  for (const other of allFillQuestions) {
    if (other.id === question.id) continue;
    const sameLecture = other.lectureId === question.lectureId;
    for (const opt of other.options) {
      const key = normalizeText(opt);
      if (!key || seen.has(key)) continue;
      // Avoid trivial length/format mismatches when possible
      const bucket = getOptionStyleBucket(opt);
      const sameBucket = bucket === targetBucket;
      const score = (sameLecture ? 2 : 0) + (sameBucket ? 2 : 0);
      candidates.push({ option: opt, score, tie: rng() });
    }
  }

  candidates.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.tie - b.tie));

  const expanded = [...existing];
  for (const cand of candidates) {
    if (expanded.length >= targetCount) break;
    const key = normalizeText(cand.option);
    if (seen.has(key)) continue;
    seen.add(key);
    expanded.push(cand.option);
  }

  return {
    ...question,
    options: shuffleWithRng(expanded, rng),
  };
}

function pickDiverseAcrossLectures<T extends Question>(
  pool: T[],
  count: number,
  lectures: LectureMeta[],
  rng: () => number,
  preferIds?: string[]
): T[] {
  const byId = new Map(pool.map((q) => [q.id, q]));
  const picked: T[] = [];
  const used = new Set<string>();

  if (preferIds) {
    for (const id of preferIds) {
      if (picked.length >= count) break;
      const q = byId.get(id);
      if (q && !used.has(q.id)) {
        picked.push(q);
        used.add(q.id);
      }
    }
  }

  if (picked.length >= count) return picked;

  const lectureOrder = shuffleWithRng(
    lectures.map((l) => l.id),
    rng
  );
  const buckets = new Map<string, T[]>();
  for (const lecId of lectureOrder) {
    buckets.set(
      lecId,
      shuffleWithRng(
        pool.filter((q) => q.lectureId === lecId && !used.has(q.id)),
        rng
      )
    );
  }

  // Round-robin pick prioritizing lectures with fewer items currently selected
  while (picked.length < count) {
    let addedAny = false;
    for (const lecId of lectureOrder) {
      if (picked.length >= count) break;
      const bucket = buckets.get(lecId);
      const next = bucket?.pop();
      if (next && !used.has(next.id)) {
        picked.push(next);
        used.add(next.id);
        addedAny = true;
      }
    }
    if (!addedAny) break;
  }

  return picked;
}

function arrangeWithoutAdjacentMatch(questions: Question[], rng: () => number): Question[] {
  const shuffled = shuffleWithRng(questions, rng);
  const result: Question[] = [];
  const matches = shuffled.filter((q) => q.type === 'match');
  const others = shuffled.filter((q) => q.type !== 'match');

  if (matches.length === 0) return others;

  // Spread cross-curriculum 10-pair matching cards evenly through the exam (e.g., Q10 & Q21)
  const interval = Math.max(1, Math.floor(others.length / (matches.length + 1)));
  let matchIdx = 0;
  for (let i = 0; i < others.length; i += 1) {
    result.push(others[i]);
    if (matchIdx < matches.length && (i + 1) % interval === 0) {
      result.push(matches[matchIdx]);
      matchIdx += 1;
    }
  }
  while (matchIdx < matches.length) {
    result.push(matches[matchIdx]);
    matchIdx += 1;
  }
  return result;
}

export interface ComposedComprehensiveExam {
  mode: string;
  title: string;
  questionIds: string[];
  questions: Question[];
  durationSec: number;
}

/**
 * Builds a comprehensive 30-question mixed exam spanning ALL 8 lecture modules:
 * - 12 T/F + Fix (8 FALSE / 4 TRUE balanced across lectures)
 * - 2 Cross-Curriculum 10-pair Matching questions (20 unique pairs across all modules)
 * - 8 Expanded Fill-in-the-Blank questions (7 unique choices each)
 * - 8 MCQ questions (balanced across all modules)
 */
export function buildComprehensiveExam(
  lectures: LectureMeta[],
  options: {
    mode: string;
    title: string;
    seedQuestionIds?: string[];
    rng?: () => number;
  }
): ComposedComprehensiveExam {
  const { mode, title, seedQuestionIds, rng = Math.random } = options;

  const allQuestions = lectures.flatMap((l) => l.questions);
  const allTf = allQuestions.filter((q): q is TfQuestion => q.type === 'tf');
  const allFill = allQuestions.filter((q): q is FillQuestion => q.type === 'fill');
  const allMcq = allQuestions.filter((q): q is McqQuestion => q.type === 'mcq');
  const lectureLabels = Object.fromEntries(lectures.map((l) => [l.id, l.shortLabel]));

  const seedSet = seedQuestionIds ? new Set(seedQuestionIds) : undefined;
  const seedTfIds = seedQuestionIds?.filter((id) => allTf.some((q) => q.id === id));
  const seedFillIds = seedQuestionIds?.filter((id) => allFill.some((q) => q.id === id));
  const seedMcqIds = seedQuestionIds?.filter((id) => allMcq.some((q) => q.id === id));

  // 12 T/F balanced ~8 FALSE / 4 TRUE across lectures
  let pickedTf: TfQuestion[];
  if (seedTfIds && seedTfIds.length >= COMPREHENSIVE_EXAM_SPEC.tfCount) {
    pickedTf = pickDiverseAcrossLectures(
      allTf,
      COMPREHENSIVE_EXAM_SPEC.tfCount,
      lectures,
      rng,
      seedTfIds
    );
  } else {
    const falsePool = allTf.filter((q) => !q.answer);
    const truePool = allTf.filter((q) => q.answer);
    const pickedFalse = pickDiverseAcrossLectures(
      falsePool,
      COMPREHENSIVE_EXAM_SPEC.tfFalseTarget,
      lectures,
      rng,
      seedTfIds
    );
    const pickedTrue = pickDiverseAcrossLectures(
      truePool,
      COMPREHENSIVE_EXAM_SPEC.tfCount - pickedFalse.length,
      lectures,
      rng,
      seedTfIds
    );
    pickedTf = shuffleWithRng([...pickedFalse, ...pickedTrue], rng);
  }

  // 8 Fill questions expanded to 7 choices each
  const baseFill = pickDiverseAcrossLectures(
    allFill,
    COMPREHENSIVE_EXAM_SPEC.fillCount,
    lectures,
    rng,
    seedFillIds
  );
  const expandedFill = baseFill.map((q) =>
    expandFillQuestion(q, allFill, COMPREHENSIVE_EXAM_SPEC.fillOptionCount, rng)
  );

  // 8 MCQ questions across all lectures
  const pickedMcq = pickDiverseAcrossLectures(
    allMcq,
    COMPREHENSIVE_EXAM_SPEC.mcqCount,
    lectures,
    rng,
    seedMcqIds
  );

  // 2 Cross-Curriculum 10-pair Matching questions (zero duplicate lefts/rights/pairs across both!)
  const cleanPairs = collectCleanCrossCurriculumPairs(lectures);
  const usedLeftKeys = new Set<string>();
  const usedRightKeys = new Set<string>();
  const usedPairIds = new Set<string>();

  const match1 = buildCrossCurriculumMatchQuestion(cleanPairs, {
    id: `${mode}-cross-match-1`,
    topic: 'Cross-Curriculum Matching I (10 Pairs)',
    pairCount: COMPREHENSIVE_EXAM_SPEC.matchPairsPerQuestion,
    lectureLabels,
    rng,
    usedLeftKeys,
    usedRightKeys,
    usedPairIds,
    preferredQuestionIds: seedSet,
  });

  const match2 = buildCrossCurriculumMatchQuestion(cleanPairs, {
    id: `${mode}-cross-match-2`,
    topic: 'Cross-Curriculum Matching II (10 Pairs)',
    pairCount: COMPREHENSIVE_EXAM_SPEC.matchPairsPerQuestion,
    lectureLabels,
    rng,
    usedLeftKeys,
    usedRightKeys,
    usedPairIds,
    preferredQuestionIds: seedSet,
  });

  const assembled = arrangeWithoutAdjacentMatch(
    [...pickedTf, ...expandedFill, ...pickedMcq, match1, match2],
    rng
  );

  return {
    mode,
    title,
    questionIds: assembled.map((q) => q.id),
    questions: assembled,
    durationSec: COMPREHENSIVE_EXAM_SPEC.durationSec,
  };
}
