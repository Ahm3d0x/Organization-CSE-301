import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PRACTICE_SESSION,
  applyShuffleOrder,
  resolveQuestionIndex,
  sanitizeActiveTab,
  sanitizePracticeSession,
} from './practiceSession';

test('sanitizeActiveTab validates allowed tabs and falls back to practice', () => {
  assert.equal(sanitizeActiveTab('practice'), 'practice');
  assert.equal(sanitizeActiveTab('exams'), 'exams');
  assert.equal(sanitizeActiveTab('microops'), 'microops');
  assert.equal(sanitizeActiveTab('cheatsheet'), 'cheatsheet');
  assert.equal(sanitizeActiveTab('invalid'), 'practice');
  assert.equal(sanitizeActiveTab(null), 'practice');
});

test('sanitizePracticeSession keeps valid fields and resets corrupt values safely', () => {
  const validLectures = ['lec1', 'lec2', 'lec3'];

  assert.deepEqual(
    sanitizePracticeSession(
      {
        questionId: 'l2-tf-5',
        lectureFilter: 'lec2',
        typeFilter: 'tf',
        statusFilter: 'unanswered',
        shuffledOrder: ['l2-tf-5', 'l2-tf-4'],
      },
      validLectures
    ),
    {
      questionId: 'l2-tf-5',
      lectureFilter: 'lec2',
      typeFilter: 'tf',
      statusFilter: 'unanswered',
      shuffledOrder: ['l2-tf-5', 'l2-tf-4'],
    }
  );

  assert.deepEqual(
    sanitizePracticeSession(
      {
        questionId: '',
        lectureFilter: 'lec999',
        typeFilter: 'bogus',
        statusFilter: 42,
        shuffledOrder: ['ok', 123],
      },
      validLectures
    ),
    DEFAULT_PRACTICE_SESSION
  );

  assert.deepEqual(sanitizePracticeSession(null, validLectures), DEFAULT_PRACTICE_SESSION);
});

test('resolveQuestionIndex restores exact question position and falls back cleanly', () => {
  const qs = [{ id: 'l1-tf-1' }, { id: 'l2-tf-4' }, { id: 'l2-tf-5' }];
  assert.equal(resolveQuestionIndex(qs, 'l2-tf-5'), 2);
  assert.equal(resolveQuestionIndex(qs, 'l2-tf-4'), 1);
  assert.equal(resolveQuestionIndex(qs, 'missing-id'), 0);
  assert.equal(resolveQuestionIndex(qs, null), 0);
  assert.equal(resolveQuestionIndex([], 'l2-tf-5'), 0);
});

test('applyShuffleOrder preserves persisted order and puts unseen ids last', () => {
  const qs = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
  assert.deepEqual(
    applyShuffleOrder(qs, ['c', 'a', 'b']).map((q) => q.id),
    ['c', 'a', 'b', 'd']
  );
  assert.deepEqual(
    applyShuffleOrder(qs, null).map((q) => q.id),
    ['a', 'b', 'c', 'd']
  );
});
