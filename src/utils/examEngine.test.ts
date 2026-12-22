import test from 'node:test';
import assert from 'node:assert/strict';
import { LECTURES, ALL_QUESTIONS } from '../data/lectures/index.js';
import { CHEAT_SHEET_SECTIONS } from '../data/cheatSheet.js';
import { FINAL_EXAM_MODELS } from '../data/finalModels.js';
import { DIAGRAM_IDS } from '../components/DiagramFigure';
import type { LectureMeta, McqQuestion, TfQuestion, FillQuestion, MatchQuestion } from '../types/quiz';
import {
  evaluateExam,
  filterQuestions,
  formatTimeMMSS,
  generateExam,
  gradeQuestion,
  splitWrongSegment,
  splitBlankSentence,
} from './examEngine';

const typedLectures = LECTURES as unknown as LectureMeta[];

test('lecture data loads L1 through L10 (8 modules) with expected question counts', () => {
  assert.equal(typedLectures.length, 8);
  assert.deepEqual(
    typedLectures.map((l) => l.id),
    ['lec1', 'lec2', 'lec3', 'lec4_5', 'lec6', 'lec7', 'lec8_9', 'lec10']
  );
  assert.equal(typedLectures[0].questions.length, 48);
  assert.equal(typedLectures[1].questions.length, 47);
  assert.equal(typedLectures[2].questions.length, 50);
  assert.equal(typedLectures[3].questions.length, 38);
  assert.equal(typedLectures[4].questions.length, 44);
  assert.equal(typedLectures[5].questions.length, 42);
  assert.equal(typedLectures[6].questions.length, 33);
  assert.equal(typedLectures[7].questions.length, 26);
  assert.equal(ALL_QUESTIONS.length, 328);

  const ids = new Set<string>();
  const pairIds = new Set<string>();
  for (const q of ALL_QUESTIONS as unknown as Array<MatchQuestion | McqQuestion | TfQuestion | FillQuestion>) {
    assert.equal(ids.has(q.id), false, `Duplicate question id: ${q.id}`);
    ids.add(q.id);
    if (q.type === 'match') {
      for (const p of q.pairs) {
        assert.equal(pairIds.has(p.id), false, `Duplicate match pair id: ${p.id}`);
        pairIds.add(p.id);
      }
    }
  }
});

test('every lecture orders questions as T/F -> Matching -> Fill -> MCQ when unshuffled', () => {
  const rank: Record<string, number> = { tf: 0, match: 1, fill: 2, mcq: 3 };
  for (const lecture of typedLectures) {
    let prevRank = -1;
    const seen = new Set<string>();
    for (const q of lecture.questions) {
      const r = rank[q.type];
      assert.ok(r !== undefined, `Unexpected question type ${q.type} in ${lecture.id}`);
      assert.ok(
        r >= prevRank,
        `${lecture.id} question ${q.id} (${q.type}) breaks T/F -> Matching -> Fill -> MCQ order`
      );
      prevRank = r;
      seen.add(q.type);
    }
    assert.deepEqual(Array.from(seen), ['tf', 'match', 'fill', 'mcq'], `${lecture.id} should contain all 4 types in order`);
  }
});

test('strict T/F distribution (65%-70% FALSE, 30%-35% TRUE) and pattern guard per lecture', () => {
  for (const lecture of typedLectures) {
    const tfs = lecture.questions.filter((q): q is TfQuestion => q.type === 'tf');
    assert.ok(tfs.length >= 6, `${lecture.id} should have at least 6 T/F questions`);

    const falseCount = tfs.filter((q) => !q.answer).length;
    const falseRatio = falseCount / tfs.length;
    assert.ok(
      falseRatio >= 0.65 && falseRatio <= 0.7,
      `${lecture.id} FALSE ratio ${(falseRatio * 100).toFixed(1)}% out of 65%-70% range`
    );

    let consecTrue = 0;
    let consecFalse = 0;
    for (const q of tfs) {
      if (q.answer) {
        consecTrue += 1;
        consecFalse = 0;
        assert.ok(consecTrue <= 2, `${lecture.id} has >2 consecutive TRUE`);
      } else {
        consecFalse += 1;
        consecTrue = 0;
        assert.ok(consecFalse <= 3, `${lecture.id} has >3 consecutive FALSE`);
        assert.ok(q.wrongSegment && q.wrongSegment.length > 0, `${q.id} missing wrongSegment`);
        assert.ok(
          q.statement.includes(q.wrongSegment!),
          `${q.id} wrongSegment "${q.wrongSegment}" not found in statement`
        );
        assert.ok(q.correction && q.correction.length > 0, `${q.id} missing correction`);
        assert.ok(
          Array.isArray(q.distractorCorrections) && q.distractorCorrections.length === 2,
          `${q.id} must define exactly 2 distractorCorrections`
        );
        const options = [q.correction!, ...q.distractorCorrections!].map((s) => s.trim());
        assert.equal(new Set(options.map((s) => s.toLowerCase())).size, 3, `${q.id} correction options must be unique`);
        for (const opt of options) {
          assert.ok(opt.length > 0, `${q.id} contains empty correction option`);
          assert.notEqual(
            opt.toLowerCase(),
            q.wrongSegment!.trim().toLowerCase(),
            `${q.id} correction option must not duplicate wrongSegment`
          );
        }
        assert.ok(q.explanation.length > 0, `${q.id} missing explanation`);
      }
    }
  }
});

test('MCQ answers are balanced with no 3 consecutive identical letters', () => {
  for (const lecture of typedLectures) {
    const mcqs = lecture.questions.filter((q): q is McqQuestion => q.type === 'mcq');
    const counts = [0, 0, 0, 0];
    let streak = 0;
    let prev = -1;

    for (const q of mcqs) {
      assert.equal(q.options.length, 4, `${q.id} must have 4 options`);
      counts[q.correctIndex] += 1;
      if (q.correctIndex === prev) {
        streak += 1;
      } else {
        streak = 1;
        prev = q.correctIndex;
      }
      assert.ok(streak < 3, `${lecture.id} repeats correct option 3 times in a row at ${q.id}`);
    }
    const min = Math.min(...counts);
    const max = Math.max(...counts);
    assert.ok(max - min <= 2, `${lecture.id} MCQ distribution imbalanced: ${counts.join(',')}`);
  }
});

test('Fill and Matching questions are well-formed', () => {
  for (const q of ALL_QUESTIONS as unknown as Array<FillQuestion | MatchQuestion | McqQuestion | TfQuestion>) {
    assert.ok(q.explanation.trim().length > 0, `${q.id} missing explanation`);
    if (q.type === 'fill') {
      assert.ok(q.sentence.includes('_____'), `${q.id} missing blank marker`);
      assert.equal(q.options.length, 4, `${q.id} must have 4 word bank chips`);
      assert.ok(q.options.includes(q.correctOption), `${q.id} correctOption not in options`);
    }
    if (q.type === 'match') {
      assert.ok(q.pairs.length >= 4 && q.pairs.length <= 5, `${q.id} should have 4-5 pairs`);
    }
  }
});

test('all attached diagramIds are valid and l1-tf-4 displays the functional view diagram', () => {
  const validIds = new Set<string>(DIAGRAM_IDS);
  const all = ALL_QUESTIONS as unknown as Array<{ id: string; diagramId?: string; diagramCaption?: string }>;
  for (const q of all) {
    if (q.diagramId !== undefined) {
      assert.ok(validIds.has(q.diagramId), `${q.id} references unknown diagramId: ${q.diagramId}`);
      assert.ok(
        q.diagramCaption && q.diagramCaption.trim().length > 0,
        `${q.id} with diagramId should include a diagramCaption`
      );
    }
  }
  const l1tf4 = all.find((q) => q.id === 'l1-tf-4');
  assert.ok(l1tf4, 'l1-tf-4 must exist');
  assert.equal(l1tf4!.diagramId, 'l1-functional-view');
});

test('no instructor, professor, or TA names leak into course data', () => {
  const serialized = JSON.stringify({ LECTURES, CHEAT_SHEET_SECTIONS, FINAL_EXAM_MODELS }).toLowerCase();
  const forbidden = [
    'aladgham',
    'shehata',
    'shahin',
    'gawish',
    'howida',
    'allatif',
    'abd allatif',
    'abdallatif',
    'dr.',
    'eng. ',
    'eng.alaa',
  ];
  for (const term of forbidden) {
    assert.equal(serialized.includes(term), false, `Found forbidden name/title: ${term}`);
  }
});

test('lec4_5 contains theory only and no MIPS coding syntax', () => {
  const lec45 = typedLectures.find((l) => l.id === 'lec4_5');
  assert.ok(lec45, 'lec4_5 should be loaded');
  const serialized = JSON.stringify(lec45).toLowerCase();
  const mipsPatterns = [
    '$s0',
    '$s1',
    '$s2',
    '$t0',
    '$t1',
    '$zero',
    '$ra',
    '$sp',
    'lw ',
    'sw ',
    'beq ',
    'bne ',
    'addi ',
    'slt ',
    'sll ',
    'srl ',
    'r-type',
    'i-type',
    'j-type',
    'funct ',
    'shamt',
  ];
  for (const pattern of mipsPatterns) {
    assert.equal(serialized.includes(pattern), false, `Found disallowed MIPS coding token in lec4_5: ${pattern}`);
  }
});

test('gradeQuestion grades all 4 question types accurately', () => {
  const mcq = typedLectures[0].questions.find((q) => q.type === 'mcq') as McqQuestion;
  assert.equal(
    gradeQuestion(mcq, { selectedMcqIndex: mcq.correctIndex, isCorrect: true, attempts: 1, updatedAt: 0 }),
    true
  );
  assert.equal(
    gradeQuestion(mcq, { selectedMcqIndex: (mcq.correctIndex + 1) % 4, isCorrect: false, attempts: 1, updatedAt: 0 }),
    false
  );

  const tf = typedLectures[0].questions.find((q) => q.type === 'tf' && !q.answer) as TfQuestion;
  assert.equal(
    gradeQuestion(tf, { selectedTf: false, isCorrect: true, attempts: 1, updatedAt: 0 }),
    true
  );
  assert.equal(
    gradeQuestion(tf, { selectedTf: true, isCorrect: false, attempts: 1, updatedAt: 0 }),
    false
  );

  const fill = typedLectures[0].questions.find((q) => q.type === 'fill') as FillQuestion;
  assert.equal(
    gradeQuestion(fill, { selectedFill: fill.correctOption, isCorrect: true, attempts: 1, updatedAt: 0 }),
    true
  );

  const match = typedLectures[0].questions.find((q) => q.type === 'match') as MatchQuestion;
  const perfect = Object.fromEntries(match.pairs.map((p) => [p.id, p.id]));
  const swapped = { ...perfect, [match.pairs[0].id]: match.pairs[1].id, [match.pairs[1].id]: match.pairs[0].id };
  assert.equal(
    gradeQuestion(match, { matchSelections: perfect, isCorrect: true, attempts: 1, updatedAt: 0 }),
    true
  );
  assert.equal(
    gradeQuestion(match, { matchSelections: swapped, isCorrect: false, attempts: 1, updatedAt: 0 }),
    false
  );
});

test('filterQuestions supports lecture, type, status, and retrySubsetIds', () => {
  const qs = ALL_QUESTIONS as unknown as LectureMeta['questions'];
  const answers = {
    'l1-mcq-1': { selectedMcqIndex: 0, isCorrect: false, attempts: 1, updatedAt: 1 },
    'l1-mcq-2': { selectedMcqIndex: 3, isCorrect: true, attempts: 1, updatedAt: 2 },
  };
  const wrong = filterQuestions(qs, {
    lectureId: 'all',
    type: 'all',
    status: 'wrong',
    answers,
    bookmarks: ['l2-mcq-1'],
  });
  assert.deepEqual(
    wrong.map((q) => q.id),
    ['l1-mcq-1']
  );

  const bookmarked = filterQuestions(qs, {
    lectureId: 'all',
    type: 'all',
    status: 'bookmarked',
    answers,
    bookmarks: ['l2-mcq-1'],
  });
  assert.deepEqual(
    bookmarked.map((q) => q.id),
    ['l2-mcq-1']
  );

  const subset = filterQuestions(qs, {
    lectureId: 'lec1',
    type: 'tf',
    status: 'wrong',
    answers: {},
    bookmarks: [],
    retrySubsetIds: ['l1-mcq-1', 'l2-tf-1'],
  });
  assert.deepEqual(
    subset.map((q) => q.id),
    ['l1-mcq-1', 'l2-tf-1']
  );
});

test('generateExam and evaluateExam produce expected sizes and breakdowns', () => {
  const finalExam = generateExam(typedLectures, 'final', () => 0.42);
  assert.equal(finalExam.questionIds.length, 25);
  assert.equal(finalExam.durationSec, 25 * 60);

  const lecQuiz = generateExam(typedLectures, 'lec1', () => 0.31);
  assert.equal(lecQuiz.questionIds.length, 20);
  assert.equal(lecQuiz.durationSec, 20 * 60);
  assert.ok(lecQuiz.questionIds.every((id) => id.startsWith('l1-')));

  const lec6Quiz = generateExam(typedLectures, 'lec6', () => 0.27);
  assert.equal(lec6Quiz.questionIds.length, 20);
  assert.equal(lec6Quiz.durationSec, 20 * 60);
  assert.ok(lec6Quiz.questionIds.every((id) => id.startsWith('l6-')));

  const lec7Quiz = generateExam(typedLectures, 'lec7', () => 0.73);
  assert.equal(lec7Quiz.questionIds.length, 20);
  assert.equal(lec7Quiz.durationSec, 20 * 60);
  assert.ok(lec7Quiz.questionIds.every((id) => id.startsWith('l7-')));

  const lec89Quiz = generateExam(typedLectures, 'lec8_9', () => 0.19);
  assert.equal(lec89Quiz.questionIds.length, 20);
  assert.equal(lec89Quiz.durationSec, 20 * 60);
  assert.ok(lec89Quiz.questionIds.every((id) => id.startsWith('l89-')));

  const lec10Quiz = generateExam(typedLectures, 'lec10', () => 0.61);
  assert.equal(lec10Quiz.questionIds.length, 20);
  assert.equal(lec10Quiz.durationSec, 20 * 60);
  assert.ok(lec10Quiz.questionIds.every((id) => id.startsWith('l10-')));

  const sampleTf = typedLectures[0].questions.find((q): q is TfQuestion => q.type === 'tf')!;
  const sampleMatch = typedLectures[0].questions.find((q): q is MatchQuestion => q.type === 'match')!;
  const sampleFill = typedLectures[0].questions.find((q): q is FillQuestion => q.type === 'fill')!;
  const sampleMcq = typedLectures[0].questions.find((q): q is McqQuestion => q.type === 'mcq')!;
  const breakdown = evaluateExam(
    [sampleMcq, sampleFill, sampleMatch, sampleTf],
    {
      [sampleTf.id]: { selectedTf: sampleTf.answer, isCorrect: true, attempts: 1, updatedAt: 1 },
      [sampleMatch.id]: { matchSelections: {}, isCorrect: false, attempts: 1, updatedAt: 1 },
      [sampleFill.id]: { selectedFill: sampleFill.correctOption, isCorrect: true, attempts: 1, updatedAt: 1 },
      [sampleMcq.id]: { selectedMcqIndex: (sampleMcq.correctIndex + 1) % 4, isCorrect: false, attempts: 1, updatedAt: 1 },
    },
    typedLectures
  );
  assert.equal(breakdown.score, 2);
  assert.equal(breakdown.total, 4);
  assert.equal(breakdown.accuracy, 50);
  assert.deepEqual(
    breakdown.byType.map((entry) => entry.type),
    ['tf', 'match', 'fill', 'mcq']
  );

  const allById = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  const finalMix = { tf: 0, match: 0, fill: 0, mcq: 0 };
  for (const id of finalExam.questionIds) {
    const q = allById.get(id);
    if (q) finalMix[q.type as keyof typeof finalMix] += 1;
  }
  assert.deepEqual(finalMix, { tf: 10, match: 5, fill: 5, mcq: 5 });
});

test('string splitters and timer formatter work cleanly', () => {
  assert.equal(formatTimeMMSS(1500), '25:00');
  assert.equal(formatTimeMMSS(65), '01:05');
  assert.equal(formatTimeMMSS(-5), '00:00');

  const split = splitWrongSegment('Function is how components relate.', 'Function');
  assert.deepEqual(split, { before: '', segment: 'Function', after: ' is how components relate.' });

  const blank = splitBlankSentence('Performance equals _____ divided by Time.');
  assert.deepEqual(blank, { before: 'Performance equals ', after: ' divided by Time.' });
});

test('5 pre-built Final Exam Models are non-overlapping, balanced, and span all 8 modules', () => {
  assert.equal(FINAL_EXAM_MODELS.length, 5);
  const allById = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  const seenAcrossModels = new Set<string>();
  const expectedLectureIds = typedLectures.map((l) => l.id).sort();

  for (let i = 0; i < FINAL_EXAM_MODELS.length; i += 1) {
    const model = FINAL_EXAM_MODELS[i];
    assert.equal(model.id, `model-${i + 1}`);
    assert.equal(model.questionIds.length, 28, `${model.id} should have 28 questions`);
    assert.equal(model.durationSec, 28 * 60, `${model.id} should have 28-minute timer`);

    const generated = generateExam(typedLectures, model.id);
    assert.deepEqual(generated.questionIds, model.questionIds);
    assert.equal(generated.title, model.title);

    const lectureSet = new Set<string>();
    const typeCounts = { tf: 0, match: 0, fill: 0, mcq: 0 };
    const tfs: TfQuestion[] = [];

    for (const id of model.questionIds) {
      assert.equal(seenAcrossModels.has(id), false, `Duplicate question across models: ${id}`);
      seenAcrossModels.add(id);

      const q = allById.get(id);
      assert.ok(q, `${model.id} references missing question id: ${id}`);
      lectureSet.add(q!.lectureId);
      typeCounts[q!.type as keyof typeof typeCounts] += 1;
      if (q!.type === 'tf') tfs.push(q as TfQuestion);
    }

    assert.deepEqual(Array.from(lectureSet).sort(), expectedLectureIds, `${model.id} must cover all 8 lectures`);
    assert.deepEqual(typeCounts, { tf: 12, match: 5, fill: 5, mcq: 6 }, `${model.id} type mix mismatch`);

    const falseCount = tfs.filter((q) => !q.answer).length;
    assert.equal(falseCount, 8, `${model.id} must have 8 FALSE / 4 TRUE (66.7% FALSE)`);
  }

  assert.equal(seenAcrossModels.size, 140);
});
