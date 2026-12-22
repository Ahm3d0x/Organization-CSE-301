import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type {
  AnswerRecord,
  ExamAttempt,
  ExamMode,
  LectureMeta,
  Question,
} from '../types/quiz';
import {
  createExamAttempt,
  evaluateExam,
  formatTimeMMSS,
  generateExam,
  gradeQuestion,
  isMatchComplete,
  isRecordAnswered,
} from '../utils/examEngine';
import type { FinalExamModelMeta } from '../utils/examEngine';
import { FINAL_EXAM_MODELS } from '../data/finalModels.js';
import { ConfirmModal } from './Modal';
import { QuestionCard } from './QuestionCard';

interface ExamsViewProps {
  lectures: LectureMeta[];
  questionMap: Record<string, Question>;
  lectureMap: Record<string, LectureMeta>;
  bookmarks: string[];
  autoAdvance: boolean;
  onToggleAutoAdvance: () => void;
  onToggleBookmark: (questionId: string) => void;
  history: ExamAttempt[];
  onSaveAttempt: (attempt: ExamAttempt) => void;
  onClearHistory: () => void;
}

type ExamPhase = 'setup' | 'active' | 'results';

export function ExamsView({
  lectures,
  questionMap,
  lectureMap,
  bookmarks,
  autoAdvance,
  onToggleAutoAdvance,
  onToggleBookmark,
  history,
  onSaveAttempt,
  onClearHistory,
}: ExamsViewProps) {
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [examTitle, setExamTitle] = useState('');
  const [examMode, setExamMode] = useState<ExamMode>('final');
  const [startedAt, setStartedAt] = useState(0);
  const [durationSec, setDurationSec] = useState(25 * 60);
  const [remainingSec, setRemainingSec] = useState(25 * 60);
  const [timerPaused, setTimerPaused] = useState(false);
  const [timerHidden, setTimerHidden] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<string, AnswerRecord>>({});
  const [reviewOverrides, setReviewOverrides] = useState<Record<string, AnswerRecord>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeAttempt, setActiveAttempt] = useState<ExamAttempt | null>(null);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmClearHistoryOpen, setConfirmClearHistoryOpen] = useState(false);

  const autoTimerRef = useRef<number | null>(null);

  const clearAutoTimer = () => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  };

  useEffect(() => clearAutoTimer, []);

  // Countdown timer effect while exam is active
  useEffect(() => {
    if (phase !== 'active' || timerPaused) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timerPaused]);

  // Auto-submit on timer reaching 0
  useEffect(() => {
    if (phase === 'active' && remainingSec === 0 && examQuestions.length > 0) {
      finalizeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec, phase]);

  const startExam = (mode: ExamMode) => {
    clearAutoTimer();
    const generated = generateExam(lectures, mode);
    const qs = generated.questionIds
      .map((id) => questionMap[id])
      .filter((q): q is Question => Boolean(q));

    setExamMode(generated.mode);
    setExamTitle(generated.title);
    setExamQuestions(qs);
    setDurationSec(generated.durationSec);
    setRemainingSec(generated.durationSec);
    setTimerPaused(false);
    setTimerHidden(false);
    setExamAnswers({});
    setReviewOverrides({});
    setCurrentIndex(0);
    setStartedAt(Date.now());
    setActiveAttempt(null);
    setPhase('active');
  };

  const finalizeExam = () => {
    clearAutoTimer();
    const attempt = createExamAttempt(
      {
        mode: examMode,
        title: examTitle,
        questionIds: examQuestions.map((q) => q.id),
        durationSec,
      },
      examQuestions,
      examAnswers,
      lectures,
      startedAt
    );
    setActiveAttempt(attempt);
    setReviewOverrides({});
    onSaveAttempt(attempt);
    setPhase('results');
  };

  const viewPastAttempt = (attempt: ExamAttempt) => {
    const qs = attempt.questionIds
      .map((id) => questionMap[id])
      .filter((q): q is Question => Boolean(q));
    setExamMode(attempt.mode);
    setExamTitle(attempt.title);
    setExamQuestions(qs);
    setExamAnswers(attempt.answers);
    setReviewOverrides({});
    setActiveAttempt(attempt);
    setPhase('results');
  };

  const scheduleAutoAdvance = () => {
    clearAutoTimer();
    if (!autoAdvance || currentIndex >= examQuestions.length - 1) return;
    autoTimerRef.current = window.setTimeout(() => {
      setCurrentIndex((prev) => Math.min(prev + 1, examQuestions.length - 1));
    }, 260);
  };

  const answeredCount = useMemo(
    () => examQuestions.filter((q) => isRecordAnswered(q, examAnswers[q.id])).length,
    [examQuestions, examAnswers]
  );

  const unansweredCount = examQuestions.length - answeredCount;

  const breakdown = useMemo(
    () => evaluateExam(examQuestions, activeAttempt?.answers ?? examAnswers, lectures),
    [examQuestions, activeAttempt, examAnswers, lectures]
  );

  // ==================== SETUP SCREEN ====================
  if (phase === 'setup') {
    const totalAll = lectures.reduce((sum, l) => sum + l.questions.length, 0);
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Primary Mixed Final Simulator Card */}
        <section className="rounded-xl border border-[#E6E2D8] bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-semibold text-[#0F766E]">Full Simulation</div>
              <h2 className="mt-1 text-lg font-semibold text-[#1E293B] sm:text-xl">
                Mixed Final Exam Simulator
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                {Math.min(25, totalAll)} mixed questions (T/F with Correction, Matching, Fill, MCQ) · 25-minute timer · No reveal until submit.
              </p>
            </div>
            <button
              type="button"
              onClick={() => startExam('final')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] whitespace-nowrap shrink-0"
            >
              Start Final Exam
            </button>
          </div>
        </section>

        {/* 5 Pre-Built Final Exam Models */}
        <section>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#1E293B]">
              5 Pre-Built Final Exam Models
            </h3>
            <span className="text-xs text-[#64748B]">
              Non-overlapping · 140 unique questions · All L1–L10
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(FINAL_EXAM_MODELS as FinalExamModelMeta[]).map((model) => (
              <div
                key={model.id}
                className="flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#64748B] tabular-nums">
                    <span className="font-semibold text-[#0F766E]">Full Mock</span>
                    <span aria-hidden="true">·</span>
                    <span>{model.questionIds.length} Qs / {Math.round(model.durationSec / 60)} min</span>
                  </div>
                  <h4 className="mt-1 text-base font-semibold text-[#1E293B]">
                    {model.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {model.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startExam(model.id)}
                  className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] whitespace-nowrap"
                >
                  Start {model.shortLabel}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Lecture-Focused Quizzes */}
        <section>
          <h3 className="mb-3 text-sm font-semibold text-[#1E293B]">
            Lecture-Focused Quizzes
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {lectures.map((lec) => {
              const count = Math.min(20, lec.questions.length);
              return (
                <div
                  key={lec.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E6E2D8] bg-white p-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#0F766E]">{lec.shortLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lec.chapters}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{count} Qs / 20 min</span>
                    </div>
                    <h4 className="mt-1 text-base font-semibold text-[#1E293B]">
                      {lec.title}: {lec.subtitle}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(lec.id)}
                    className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-lg border border-[#0F766E] bg-white px-4 py-2 text-sm font-semibold text-[#0F766E] transition-colors hover:bg-[#F0FDFA] whitespace-nowrap"
                  >
                    Start {lec.shortLabel} Quiz
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Exam History */}
        <section>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#1E293B]">
              Exam History ({history.length})
            </h3>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setConfirmClearHistoryOpen(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E6E2D8] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#E11D48]/40 hover:text-[#E11D48] whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear History</span>
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="rounded-xl border border-[#E6E2D8] bg-white p-6 text-center text-sm text-[#64748B]">
              No completed exams yet. Start a simulation above to track your scores.
            </div>
          ) : (
            <div className="divide-y divide-[#E6E2D8] overflow-hidden rounded-xl border border-[#E6E2D8] bg-white">
              {history.map((att) => (
                <div
                  key={att.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#1E293B]">{att.title}</div>
                    <div className="mt-0.5 text-xs text-[#64748B] tabular-nums">
                      {new Date(att.submittedAt).toLocaleDateString()} · Score {att.score}/{att.total} ({att.accuracy}%)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => viewPastAttempt(att)}
                    className="rounded-lg border border-[#E6E2D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F766E] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] whitespace-nowrap shrink-0"
                  >
                    Review
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <ConfirmModal
          open={confirmClearHistoryOpen}
          title="Clear exam history?"
          description="This permanently removes all saved exam attempts and scores from this browser. Your Practice progress and bookmarks are not affected."
          confirmLabel="Clear History"
          destructive={true}
          onConfirm={onClearHistory}
          onClose={() => setConfirmClearHistoryOpen(false)}
        />
      </div>
    );
  }

  // ==================== ACTIVE EXAM SCREEN ====================
  if (phase === 'active') {
    const currentQuestion = examQuestions[currentIndex];
    const isLowTime = remainingSec < 180;

    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-4 sm:px-6 sm:py-5">
        {/* Top Exam Status Bar */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6E2D8] bg-white px-3.5 py-2.5">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-[#1E293B]">{examTitle}</div>
            <div className="text-xs text-[#64748B] tabular-nums">
              {answeredCount}/{examQuestions.length} answered
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <div
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums ${
                isLowTime
                  ? 'border-[#E11D48]/40 bg-[#FFF1F2] text-[#E11D48]'
                  : 'border-[#E6E2D8] bg-[#FAF8F5] text-[#1E293B]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{timerHidden ? '••:••' : formatTimeMMSS(remainingSec)}</span>
            </div>

            <button
              type="button"
              onClick={() => setTimerPaused((p) => !p)}
              aria-label={timerPaused ? 'Resume timer' : 'Pause timer'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E]"
            >
              {timerPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setTimerHidden((h) => !h)}
              aria-label={timerHidden ? 'Show timer' : 'Hide timer'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E]"
            >
              {timerHidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() =>
                unansweredCount > 0 ? setConfirmSubmitOpen(true) : finalizeExam()
              }
              className="rounded-lg bg-[#0F766E] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#115E59] whitespace-nowrap shrink-0"
            >
              Submit
            </button>
          </div>
        </div>

        {/* Scrollable Question Pills */}
        <div className="no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-1">
          {examQuestions.map((q, idx) => {
            const done = isRecordAnswered(q, examAnswers[q.id]);
            const active = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  clearAutoTimer();
                  setCurrentIndex(idx);
                }}
                aria-label={`Exam question ${idx + 1}${done ? ', answered' : ''}`}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors tabular-nums ${
                  active
                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                    : done
                      ? 'border-[#0F766E]/40 bg-[#F0FDFA] text-[#0F766E]'
                      : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {timerPaused && (
          <div className="mb-3 rounded-lg border border-amber-200 bg-[#FFFBEB] px-3.5 py-2 text-xs font-medium text-[#92400E]">
            Timer is paused. Resume when you are ready to continue.
          </div>
        )}

        {currentQuestion && (
          <QuestionCard
            question={currentQuestion}
            lectureMap={lectureMap}
            record={examAnswers[currentQuestion.id]}
            indexNumber={currentIndex + 1}
            totalCount={examQuestions.length}
            isBookmarked={bookmarks.includes(currentQuestion.id)}
            onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
            showFeedback={false}
            onAnswerMcq={(idx) => {
              const rec: AnswerRecord = {
                selectedMcqIndex: idx,
                isCorrect: false,
                attempts: 1,
                updatedAt: Date.now(),
              };
              rec.isCorrect = gradeQuestion(currentQuestion, rec);
              setExamAnswers((prev) => ({ ...prev, [currentQuestion.id]: rec }));
              scheduleAutoAdvance();
            }}
            onAnswerTf={(val) => {
              const rec: AnswerRecord = {
                selectedTf: val,
                isCorrect: false,
                attempts: 1,
                updatedAt: Date.now(),
              };
              rec.isCorrect = gradeQuestion(currentQuestion, rec);
              setExamAnswers((prev) => ({ ...prev, [currentQuestion.id]: rec }));
              scheduleAutoAdvance();
            }}
            onUpdateMatch={(sel) => {
              const complete =
                currentQuestion.type === 'match' && isMatchComplete(currentQuestion, sel);
              const rec: AnswerRecord = {
                matchSelections: sel,
                isCorrect: false,
                attempts: complete ? 1 : 0,
                updatedAt: Date.now(),
              };
              rec.isCorrect = complete ? gradeQuestion(currentQuestion, rec) : false;
              setExamAnswers((prev) => ({ ...prev, [currentQuestion.id]: rec }));
            }}
            onAnswerFill={(opt) => {
              const rec: AnswerRecord = {
                selectedFill: opt,
                isCorrect: false,
                attempts: 1,
                updatedAt: Date.now(),
              };
              rec.isCorrect = gradeQuestion(currentQuestion, rec);
              setExamAnswers((prev) => ({ ...prev, [currentQuestion.id]: rec }));
              scheduleAutoAdvance();
            }}
          />
        )}

        {/* Bottom Prev / Auto / Next */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => {
              clearAutoTimer();
              setCurrentIndex((prev) => Math.max(0, prev - 1));
            }}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#E6E2D8] bg-white px-4 py-2 text-sm font-medium text-[#1E293B] hover:border-[#0F766E] hover:bg-[#F0FDFA] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={onToggleAutoAdvance}
            aria-pressed={autoAdvance}
            className={`inline-flex min-h-[44px] items-center rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              autoAdvance
                ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                : 'border-[#E6E2D8] bg-white text-[#64748B] hover:border-[#0F766E]'
            }`}
          >
            Auto: {autoAdvance ? 'On' : 'Off'}
          </button>

          {currentIndex < examQuestions.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                clearAutoTimer();
                setCurrentIndex((prev) => Math.min(examQuestions.length - 1, prev + 1));
              }}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-medium text-white hover:bg-[#115E59] whitespace-nowrap shrink-0"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                unansweredCount > 0 ? setConfirmSubmitOpen(true) : finalizeExam()
              }
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#115E59] whitespace-nowrap shrink-0"
            >
              Submit Exam
            </button>
          )}
        </div>

        <ConfirmModal
          open={confirmSubmitOpen}
          title="Submit exam with unanswered items?"
          description={`You have ${unansweredCount} unanswered question${unansweredCount === 1 ? '' : 's'}. Submitting now will grade unanswered items as incorrect.`}
          confirmLabel="Submit Anyway"
          onConfirm={finalizeExam}
          onClose={() => setConfirmSubmitOpen(false)}
        />
      </div>
    );
  }

  // ==================== RESULTS DASHBOARD ====================
  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 px-4 py-5 sm:px-6 sm:py-6">
      {/* Score Summary */}
      <section className="rounded-xl border border-[#E6E2D8] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#0F766E]">Results Dashboard</div>
            <h2 className="mt-1 text-xl font-semibold text-[#1E293B]">{examTitle}</h2>
            <p className="mt-1 text-sm text-[#475569] tabular-nums">
              Score: <strong className="text-[#1E293B]">{breakdown.score}/{breakdown.total}</strong> · Accuracy:{' '}
              <strong
                className={
                  breakdown.accuracy >= 70 ? 'text-[#059669]' : 'text-[#E11D48]'
                }
              >
                {breakdown.accuracy}%
              </strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => startExam(examMode)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#0F766E] bg-white px-4 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#F0FDFA] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retake</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] whitespace-nowrap shrink-0"
            >
              All Exams
            </button>
          </div>
        </div>

        {/* Breakdowns */}
        <div className="mt-5 grid gap-4 border-t border-[#E6E2D8] pt-4 sm:grid-cols-2">
          <div>
            <div className="mb-2 text-xs font-semibold text-[#475569]">By Lecture</div>
            <div className="space-y-1.5">
              {breakdown.byLecture.map((row) => (
                <div
                  key={row.lectureId}
                  className="flex items-center justify-between text-sm tabular-nums"
                >
                  <span className="font-medium text-[#1E293B]">{row.label}</span>
                  <span className="font-mono text-xs text-[#475569]">
                    {row.correct}/{row.total} ({Math.round((row.correct / row.total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs font-semibold text-[#475569]">By Question Type</div>
            <div className="space-y-1.5">
              {breakdown.byType.map((row) => (
                <div
                  key={row.type}
                  className="flex items-center justify-between text-sm tabular-nums"
                >
                  <span className="font-medium text-[#1E293B]">{row.label}</span>
                  <span className="font-mono text-xs text-[#475569]">
                    {row.correct}/{row.total} ({Math.round((row.correct / row.total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Review List with Individual Retry */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-[#1E293B]">
          Question Review ({examQuestions.length})
        </h3>
        {examQuestions.map((q, idx) => {
          const original = (activeAttempt?.answers ?? examAnswers)[q.id];
          const overridden = reviewOverrides[q.id];
          const activeRec = overridden === undefined ? original : overridden;

          const updateOverride = (next: AnswerRecord) => {
            setReviewOverrides((prev) => ({ ...prev, [q.id]: next }));
          };

          return (
            <QuestionCard
              key={q.id}
              question={q}
              lectureMap={lectureMap}
              record={activeRec}
              indexNumber={idx + 1}
              totalCount={examQuestions.length}
              isBookmarked={bookmarks.includes(q.id)}
              onToggleBookmark={() => onToggleBookmark(q.id)}
              showFeedback={true}
              compact={true}
              onAnswerMcq={(i) => {
                const rec: AnswerRecord = {
                  selectedMcqIndex: i,
                  isCorrect: false,
                  attempts: 1,
                  updatedAt: Date.now(),
                };
                rec.isCorrect = gradeQuestion(q, rec);
                updateOverride(rec);
              }}
              onAnswerTf={(v) => {
                const rec: AnswerRecord = {
                  selectedTf: v,
                  isCorrect: false,
                  attempts: 1,
                  updatedAt: Date.now(),
                };
                rec.isCorrect = gradeQuestion(q, rec);
                updateOverride(rec);
              }}
              onSelectCorrection={(text) => {
                if (!activeRec) return;
                updateOverride({ ...activeRec, selectedCorrection: text, updatedAt: Date.now() });
              }}
              onUpdateMatch={(sel) => {
                const complete = q.type === 'match' && isMatchComplete(q, sel);
                const rec: AnswerRecord = {
                  matchSelections: sel,
                  isCorrect: false,
                  attempts: complete ? 1 : 0,
                  updatedAt: Date.now(),
                };
                rec.isCorrect = complete ? gradeQuestion(q, rec) : false;
                updateOverride(rec);
              }}
              onAnswerFill={(opt) => {
                const rec: AnswerRecord = {
                  selectedFill: opt,
                  isCorrect: false,
                  attempts: 1,
                  updatedAt: Date.now(),
                };
                rec.isCorrect = gradeQuestion(q, rec);
                updateOverride(rec);
              }}
              onRetry={() => {
                setReviewOverrides((prev) => ({
                  ...prev,
                  [q.id]: { isCorrect: false, attempts: 0, updatedAt: Date.now() },
                }));
              }}
            />
          );
        })}
      </section>
    </div>
  );
}
