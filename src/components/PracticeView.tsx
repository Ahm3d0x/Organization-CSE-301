import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  AnswerRecord,
  LectureMeta,
  Question,
  StatusFilter,
  TypeFilter,
} from '../types/quiz';
import {
  filterQuestions,
  gradeQuestion,
  isMatchComplete,
  isRecordAnswered,
  isTfAwaitingCorrection,
  shuffleArray,
} from '../utils/examEngine';
import {
  applyShuffleOrder,
  resolveInitialQuestionIndex,
  sanitizePracticeSession,
} from '../utils/practiceSession';
import { loadPracticeSession, savePracticeSession } from '../utils/storage';
import { BottomSheet } from './BottomSheet';
import { ConfirmModal } from './Modal';
import { QuestionCard } from './QuestionCard';
import { QuestionMapModal } from './QuestionMapModal';

interface PracticeViewProps {
  lectures: LectureMeta[];
  allQuestions: Question[];
  lectureMap: Record<string, LectureMeta>;
  answers: Record<string, AnswerRecord>;
  bookmarks: string[];
  autoAdvance: boolean;
  onToggleAutoAdvance: () => void;
  onUpdateAnswer: (questionId: string, record: AnswerRecord | null) => void;
  onToggleBookmark: (questionId: string) => void;
  onBulkResetIds: (questionIds: string[]) => void;
}

const TYPE_OPTIONS: { id: TypeFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tf', label: 'T/F + Fix' },
  { id: 'match', label: 'Matching' },
  { id: 'fill', label: 'Fill' },
  { id: 'mcq', label: 'MCQ' },
];

const STATUS_OPTIONS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'unanswered', label: 'Unanswered' },
  { id: 'wrong', label: 'Wrong' },
  { id: 'bookmarked', label: 'Bookmarked' },
];

export function PracticeView({
  lectures,
  allQuestions,
  lectureMap,
  answers,
  bookmarks,
  autoAdvance,
  onToggleAutoAdvance,
  onUpdateAnswer,
  onToggleBookmark,
  onBulkResetIds,
}: PracticeViewProps) {
  const initialSessionRef = useRef<ReturnType<typeof sanitizePracticeSession> | null>(null);
  if (initialSessionRef.current === null) {
    initialSessionRef.current = sanitizePracticeSession(
      loadPracticeSession(),
      lectures.map((l) => l.id)
    );
  }
  const initialSession = initialSessionRef.current;

  const [lectureFilter, setLectureFilter] = useState<string>(initialSession.lectureFilter);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>(initialSession.typeFilter);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(initialSession.statusFilter);
  const [retrySubsetIds, setRetrySubsetIds] = useState<string[] | null>(null);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(
    initialSession.shuffledOrder
  );
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const initialFiltered = filterQuestions(allQuestions, {
      lectureId: initialSession.lectureFilter,
      type: initialSession.typeFilter,
      status: initialSession.statusFilter,
      answers,
      bookmarks,
      retrySubsetIds: null,
    });
    const initialVisible = applyShuffleOrder(initialFiltered, initialSession.shuffledOrder);
    return resolveInitialQuestionIndex(initialVisible, initialSession, answers);
  });
  const hasExplicitNavRef = useRef<boolean>(Boolean(initialSession.explicit));

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [confirmResetWrongOpen, setConfirmResetWrongOpen] = useState(false);
  const [confirmResetScopeOpen, setConfirmResetScopeOpen] = useState(false);

  const [autoAdvanceRunId, setAutoAdvanceRunId] = useState<number | null>(null);
  const autoTimerRef = useRef<number | null>(null);
  const autoRunCounterRef = useRef(0);

  const clearAutoTimer = () => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    setAutoAdvanceRunId(null);
  };

  useEffect(() => clearAutoTimer, []);

  useEffect(() => {
    if (!autoAdvance) {
      clearAutoTimer();
    }
  }, [autoAdvance]);

  // Compute questions matching current filters or active post-reset retry subset
  const filteredBase = useMemo(
    () =>
      filterQuestions(allQuestions, {
        lectureId: lectureFilter,
        type: typeFilter,
        status: statusFilter,
        answers,
        bookmarks,
        retrySubsetIds,
      }),
    [allQuestions, lectureFilter, typeFilter, statusFilter, answers, bookmarks, retrySubsetIds]
  );

  // Preserve manual shuffle ordering across renders
  const visibleQuestions = useMemo(
    () => applyShuffleOrder(filteredBase, shuffledOrder),
    [filteredBase, shuffledOrder]
  );

  // Keep index valid when list shrinks
  useEffect(() => {
    if (visibleQuestions.length === 0) {
      setCurrentIndex(0);
    } else if (currentIndex >= visibleQuestions.length) {
      setCurrentIndex(visibleQuestions.length - 1);
    }
  }, [visibleQuestions.length, currentIndex]);

  const currentQuestion = visibleQuestions[currentIndex] ?? null;

  const latestSessionRef = useRef<{
    questionId: string | null;
    lectureFilter: string;
    typeFilter: TypeFilter;
    statusFilter: StatusFilter;
    shuffledOrder: string[] | null;
  }>({
    questionId: currentQuestion?.id ?? null,
    lectureFilter,
    typeFilter,
    statusFilter,
    shuffledOrder,
  });
  latestSessionRef.current = {
    questionId: currentQuestion?.id ?? null,
    lectureFilter,
    typeFilter,
    statusFilter,
    shuffledOrder,
  };

  const commitSession = (
    overrides: Partial<{
      questionId: string | null;
      lectureFilter: string;
      typeFilter: TypeFilter;
      statusFilter: StatusFilter;
      shuffledOrder: string[] | null;
    }>,
    explicit: boolean = true
  ) => {
    if (explicit) hasExplicitNavRef.current = true;
    const next = {
      ...latestSessionRef.current,
      ...overrides,
      explicit: explicit || hasExplicitNavRef.current,
      updatedAt: Date.now(),
    };
    latestSessionRef.current = {
      questionId: next.questionId,
      lectureFilter: next.lectureFilter,
      typeFilter: next.typeFilter,
      statusFilter: next.statusFilter,
      shuffledOrder: next.shuffledOrder,
    };
    savePracticeSession(next);
  };

  // Persist last viewed question & filters only once the user has an explicit session
  useEffect(() => {
    if (!hasExplicitNavRef.current) return;
    savePracticeSession({
      questionId: currentQuestion?.id ?? null,
      lectureFilter,
      typeFilter,
      statusFilter,
      shuffledOrder,
      explicit: true,
      updatedAt: Date.now(),
    });
  }, [currentQuestion?.id, lectureFilter, typeFilter, statusFilter, shuffledOrder]);

  // Flush position synchronously when browser hides or closes the page (e.g., mobile tab switch)
  useEffect(() => {
    const flush = () => {
      if (!hasExplicitNavRef.current) return;
      savePracticeSession({
        ...latestSessionRef.current,
        explicit: true,
        updatedAt: Date.now(),
      });
    };
    window.addEventListener('pagehide', flush);
    window.addEventListener('beforeunload', flush);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pagehide', flush);
      window.removeEventListener('beforeunload', flush);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Overall progress stats (scoped to active lecture filter for quick clarity)
  const scopeQuestions = useMemo(
    () =>
      lectureFilter === 'all'
        ? allQuestions
        : allQuestions.filter((q) => q.lectureId === lectureFilter),
    [allQuestions, lectureFilter]
  );

  const scopeStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of scopeQuestions) {
      const rec = answers[q.id];
      if (!isRecordAnswered(q, rec)) continue;
      if (isTfAwaitingCorrection(q, rec, true)) continue;
      if (rec?.isCorrect) correct += 1;
      else wrong += 1;
    }
    return { total: scopeQuestions.length, correct, wrong, answered: correct + wrong };
  }, [scopeQuestions, answers]);

  const allWrongIds = useMemo(
    () =>
      allQuestions
        .filter((q) => {
          const rec = answers[q.id];
          if (!isRecordAnswered(q, rec) || isTfAwaitingCorrection(q, rec, true)) return false;
          return !rec?.isCorrect;
        })
        .map((q) => q.id),
    [allQuestions, answers]
  );

  const scopeLabel =
    lectureFilter === 'all'
      ? 'All Lectures'
      : lectureMap[lectureFilter]?.title ?? lectureFilter;

  const activeFilterCount =
    (lectureFilter !== 'all' ? 1 : 0) +
    (typeFilter !== 'all' ? 1 : 0) +
    (statusFilter !== 'all' ? 1 : 0);

  const AUTO_ADVANCE_DELAY_MS = 2000;

  const scheduleAutoAdvance = (isCorrect: boolean) => {
    clearAutoTimer();
    if (!autoAdvance || !isCorrect) return;
    if (currentIndex >= visibleQuestions.length - 1) return;
    autoRunCounterRef.current += 1;
    const runId = autoRunCounterRef.current;
    setAutoAdvanceRunId(runId);
    autoTimerRef.current = window.setTimeout(() => {
      autoTimerRef.current = null;
      setAutoAdvanceRunId(null);
      setCurrentIndex((prev) => {
        const nextIdx = Math.min(prev + 1, visibleQuestions.length - 1);
        commitSession({ questionId: visibleQuestions[nextIdx]?.id ?? null }, true);
        return nextIdx;
      });
    }, AUTO_ADVANCE_DELAY_MS);
  };

  const handleSelectLecture = (id: string) => {
    clearAutoTimer();
    setRetrySubsetIds(null);
    setLectureFilter(id);
    setCurrentIndex(0);
    commitSession({ lectureFilter: id, questionId: null }, true);
  };

  const handleSelectType = (t: TypeFilter) => {
    clearAutoTimer();
    setRetrySubsetIds(null);
    setTypeFilter(t);
    setCurrentIndex(0);
    commitSession({ typeFilter: t, questionId: null }, true);
  };

  const handleSelectStatus = (s: StatusFilter) => {
    clearAutoTimer();
    setRetrySubsetIds(null);
    setStatusFilter(s);
    setCurrentIndex(0);
    commitSession({ statusFilter: s, questionId: null }, true);
  };

  const handleShuffle = () => {
    clearAutoTimer();
    const order = shuffleArray(allQuestions).map((q) => q.id);
    setShuffledOrder(order);
    setCurrentIndex(0);
    commitSession({ shuffledOrder: order, questionId: order[0] ?? null }, true);
  };

  const handleClearFilters = () => {
    clearAutoTimer();
    setRetrySubsetIds(null);
    setLectureFilter('all');
    setTypeFilter('all');
    setStatusFilter('all');
    setCurrentIndex(0);
    commitSession(
      { lectureFilter: 'all', typeFilter: 'all', statusFilter: 'all', questionId: null },
      true
    );
  };

  const handleConfirmResetWrong = () => {
    clearAutoTimer();
    if (allWrongIds.length === 0) return;
    const subset = [...allWrongIds];
    onBulkResetIds(subset);
    setRetrySubsetIds(subset);
    setStatusFilter('all');
    setCurrentIndex(0);
    commitSession({ statusFilter: 'all', questionId: subset[0] ?? null }, true);
  };

  const handleConfirmResetScope = () => {
    clearAutoTimer();
    const ids = scopeQuestions.map((q) => q.id);
    onBulkResetIds(ids);
    setRetrySubsetIds(null);
    setCurrentIndex(0);
    commitSession({ questionId: scopeQuestions[0]?.id ?? null }, true);
  };

  const handleAnswerMcq = (q: Question, optionIndex: number) => {
    if (q.type !== 'mcq') return;
    const prev = answers[q.id];
    const rec: AnswerRecord = {
      selectedMcqIndex: optionIndex,
      isCorrect: false,
      attempts: (prev?.attempts ?? 0) + 1,
      updatedAt: Date.now(),
    };
    rec.isCorrect = gradeQuestion(q, rec);
    commitSession({ questionId: q.id }, true);
    onUpdateAnswer(q.id, rec);
    scheduleAutoAdvance(rec.isCorrect);
  };

  const handleAnswerTf = (q: Question, value: boolean) => {
    if (q.type !== 'tf') return;
    const prev = answers[q.id];
    const rec: AnswerRecord = {
      selectedTf: value,
      isCorrect: false,
      attempts: (prev?.attempts ?? 0) + 1,
      updatedAt: Date.now(),
    };
    rec.isCorrect = gradeQuestion(q, rec);
    commitSession({ questionId: q.id }, true);
    onUpdateAnswer(q.id, rec);
    // Only auto-advance on a correct True answer; for False statements wait for the correction choice.
    if (q.answer) {
      scheduleAutoAdvance(rec.isCorrect);
    } else {
      clearAutoTimer();
    }
  };

  const handleSelectCorrection = (q: Question, text: string) => {
    clearAutoTimer();
    const prev = answers[q.id];
    if (!prev || q.type !== 'tf') return;
    const nextRec: AnswerRecord = {
      ...prev,
      selectedCorrection: text,
      isCorrect: false,
      updatedAt: Date.now(),
    };
    nextRec.isCorrect = gradeQuestion(q, nextRec);
    commitSession({ questionId: q.id }, true);
    onUpdateAnswer(q.id, nextRec);
    scheduleAutoAdvance(nextRec.isCorrect);
  };

  const handleAnswerFill = (q: Question, option: string) => {
    if (q.type !== 'fill') return;
    const prev = answers[q.id];
    const rec: AnswerRecord = {
      selectedFill: option,
      isCorrect: false,
      attempts: (prev?.attempts ?? 0) + 1,
      updatedAt: Date.now(),
    };
    rec.isCorrect = gradeQuestion(q, rec);
    commitSession({ questionId: q.id }, true);
    onUpdateAnswer(q.id, rec);
    scheduleAutoAdvance(rec.isCorrect);
  };

  const handleUpdateMatch = (q: Question, selections: Record<string, string>) => {
    if (q.type !== 'match') return;
    const prev = answers[q.id];
    const complete = isMatchComplete(q, selections);
    const rec: AnswerRecord = {
      matchSelections: selections,
      isCorrect: false,
      attempts: complete ? (prev?.attempts ?? 0) + 1 : prev?.attempts ?? 0,
      updatedAt: Date.now(),
    };
    rec.isCorrect = complete ? gradeQuestion(q, rec) : false;
    commitSession({ questionId: q.id }, true);
    onUpdateAnswer(q.id, rec);
    if (complete) {
      scheduleAutoAdvance(rec.isCorrect);
    } else {
      clearAutoTimer();
    }
  };

  const handleRetryQuestion = (questionId: string) => {
    clearAutoTimer();
    commitSession({ questionId }, true);
    onUpdateAnswer(questionId, null);
  };

  const renderFiltersPanel = (inDrawer: boolean) => (
    <div className="space-y-5">
      {/* Compact Scope Progress & Score */}
      <div className="rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] p-3">
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="font-semibold text-[#1E293B]">{scopeLabel}</span>
          <span className="font-mono font-semibold text-[#1E293B] tabular-nums">
            {scopeStats.answered}/{scopeStats.total}
          </span>
        </div>
        <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-[#E6E2D8]">
          {scopeStats.total > 0 && scopeStats.correct > 0 && (
            <div
              className="h-full bg-[#059669] transition-all duration-200"
              style={{ width: `${(scopeStats.correct / scopeStats.total) * 100}%` }}
            />
          )}
          {scopeStats.total > 0 && scopeStats.wrong > 0 && (
            <div
              className="h-full bg-[#E11D48] transition-all duration-200"
              style={{ width: `${(scopeStats.wrong / scopeStats.total) * 100}%` }}
            />
          )}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-medium tabular-nums">
          <span className="inline-flex items-center gap-1 text-[#059669]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>Correct: {scopeStats.correct}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[#E11D48]">
            <XCircle className="h-3.5 w-3.5 shrink-0" />
            <span>Wrong: {scopeStats.wrong}</span>
          </span>
        </div>
      </div>

      {/* Lecture Filter */}
      <div>
        <div className="mb-2 text-xs font-semibold text-[#475569]">Lecture</div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => handleSelectLecture('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              lectureFilter === 'all' && !retrySubsetIds
                ? 'border-[#0F766E] bg-[#0F766E] text-white'
                : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
            }`}
          >
            All ({allQuestions.length})
          </button>
          {lectures.map((lec) => (
            <button
              key={lec.id}
              type="button"
              onClick={() => handleSelectLecture(lec.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                lectureFilter === lec.id && !retrySubsetIds
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
              }`}
            >
              {lec.shortLabel} ({lec.questions.length})
            </button>
          ))}
        </div>
      </div>

      {/* Question Type Filter */}
      <div>
        <div className="mb-2 text-xs font-semibold text-[#475569]">Question Type</div>
        <div className="flex flex-wrap gap-1.5">
          {TYPE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectType(opt.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                typeFilter === opt.id && !retrySubsetIds
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Status Filter */}
      <div>
        <div className="mb-2 text-xs font-semibold text-[#475569]">Status</div>
        <div className="flex flex-wrap gap-1.5">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectStatus(opt.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === opt.id && !retrySubsetIds
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div className="space-y-2 border-t border-[#E6E2D8] pt-4">
        <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#E6E2D8] bg-white px-3 py-2 text-xs font-medium text-[#1E293B]">
          <span>Auto-Advance on correct (2s)</span>
          <input
            type="checkbox"
            checked={autoAdvance}
            onChange={onToggleAutoAdvance}
            className="h-4 w-4 rounded border-[#CBD5E1] accent-[#0F766E]"
          />
        </label>

        <button
          type="button"
          onClick={() => {
            handleShuffle();
            if (inDrawer) setDrawerOpen(false);
          }}
          className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-2 text-xs font-medium text-[#1E293B] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA]"
        >
          <Shuffle className="h-3.5 w-3.5 text-[#0F766E]" />
          <span>Shuffle Questions</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setDrawerOpen(false);
            setMapOpen(true);
          }}
          className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-2 text-xs font-medium text-[#1E293B] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA]"
        >
          <LayoutGrid className="h-3.5 w-3.5 text-[#0F766E]" />
          <span>Question Map</span>
        </button>
      </div>

      {/* Reset Actions (always preserve Bookmarks) */}
      <div className="space-y-2 border-t border-[#E6E2D8] pt-4">
        <button
          type="button"
          disabled={allWrongIds.length === 0}
          onClick={() => {
            setDrawerOpen(false);
            setConfirmResetWrongOpen(true);
          }}
          className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#E11D48]/30 bg-[#FFF1F2] px-3 py-2 text-xs font-semibold text-[#E11D48] transition-colors hover:bg-[#FFE4E6] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Wrong ({allWrongIds.length})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setDrawerOpen(false);
            setConfirmResetScopeOpen(true);
          }}
          className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-2 text-xs font-medium text-[#475569] transition-colors hover:border-[#E11D48]/40 hover:text-[#E11D48]"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>{lectureFilter === 'all' ? 'Reset All' : `Reset ${lectureMap[lectureFilter]?.shortLabel ?? ''}`}</span>
        </button>
        <p className="text-[11px] leading-snug text-[#64748B]">
          Resets always preserve your saved bookmarks.
        </p>
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl gap-6 px-4 py-4 sm:px-6 sm:py-6">
      {/* Desktop compact sidebar */}
      <aside
        aria-label="Practice filters"
        className="hidden w-64 shrink-0 lg:block"
      >
        <div className="sticky top-20 rounded-xl border border-[#E6E2D8] bg-white p-4">
          {renderFiltersPanel(false)}
        </div>
      </aside>

      {/* Main Practice column */}
      <div className="min-w-0 flex-1">
        {/* Compact toolbar (especially clean on mobile) */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] lg:hidden whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#0F766E]" />
              <span>Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>

            <span className="text-xs font-medium text-[#475569] tabular-nums">
              {visibleQuestions.length} question{visibleQuestions.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMapOpen(true)}
              aria-label="Open Question Map"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] hover:text-[#1E293B] whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#0F766E]" />
              <span>Map</span>
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              aria-label="Shuffle questions"
              className="inline-flex min-h-[38px] w-9 items-center justify-center rounded-lg border border-[#E6E2D8] bg-white text-[#475569] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] hover:text-[#0F766E]"
            >
              <Shuffle className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetScopeOpen(true)}
              aria-label={lectureFilter === 'all' ? 'Reset All Progress' : `Reset ${scopeLabel}`}
              title={lectureFilter === 'all' ? 'Reset All' : `Reset ${scopeLabel}`}
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#E11D48]/40 hover:text-[#E11D48] sm:inline-flex lg:hidden whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{lectureFilter === 'all' ? 'Reset All' : `Reset ${lectureMap[lectureFilter]?.shortLabel ?? ''}`}</span>
            </button>
          </div>
        </div>

        {/* Compact Score Bar (mobile & tablet; desktop shows full score card in sidebar) */}
        <div
          data-testid="practice-score-bar"
          className="mb-3 rounded-lg border border-[#E6E2D8] bg-white px-3 py-2 lg:hidden"
        >
          <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
            <span className="font-medium text-[#475569] whitespace-nowrap">
              <strong className="font-mono font-semibold text-[#1E293B]">
                {scopeStats.answered}/{scopeStats.total}
              </strong>{' '}
              answered
            </span>
            <div className="flex items-center gap-2.5 font-semibold whitespace-nowrap">
              <span className="inline-flex items-center gap-1 text-[#059669]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>{scopeStats.correct} right</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[#E11D48]">
                <XCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{scopeStats.wrong} wrong</span>
              </span>
            </div>
          </div>
          <div className="mt-1.5 flex h-1.5 w-full overflow-hidden rounded-full bg-[#E6E2D8]">
            {scopeStats.total > 0 && scopeStats.correct > 0 && (
              <div
                className="h-full bg-[#059669] transition-all duration-200"
                style={{ width: `${(scopeStats.correct / scopeStats.total) * 100}%` }}
              />
            )}
            {scopeStats.total > 0 && scopeStats.wrong > 0 && (
              <div
                className="h-full bg-[#E11D48] transition-all duration-200"
                style={{ width: `${(scopeStats.wrong / scopeStats.total) * 100}%` }}
              />
            )}
          </div>
        </div>

        {/* Post-Reset Wrong Subset Banner */}
        {retrySubsetIds && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#0F766E]/30 bg-[#F0FDFA] px-3.5 py-2.5 text-xs text-[#115E59]">
            <span className="font-medium">
              Re-solving {retrySubsetIds.length} previously missed question{retrySubsetIds.length === 1 ? '' : 's'}.
            </span>
            <button
              type="button"
              onClick={() => {
                setRetrySubsetIds(null);
                setCurrentIndex(0);
              }}
              className="rounded-md border border-[#0F766E] bg-white px-2.5 py-1 text-xs font-semibold text-[#0F766E] transition-colors hover:bg-[#0F766E] hover:text-white whitespace-nowrap shrink-0"
            >
              Show all
            </button>
          </div>
        )}

        {/* Wrong-Filter Banner */}
        {!retrySubsetIds && statusFilter === 'wrong' && visibleQuestions.length > 0 && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E11D48]/25 bg-[#FFF1F2] px-3.5 py-2.5 text-xs text-[#9F1239]">
            <span className="font-medium">
              Viewing {visibleQuestions.length} missed question{visibleQuestions.length === 1 ? '' : 's'}.
            </span>
            <button
              type="button"
              onClick={() => setConfirmResetWrongOpen(true)}
              className="inline-flex items-center gap-1 rounded-md bg-[#E11D48] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#BE123C] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Wrong</span>
            </button>
          </div>
        )}

        {/* Active Question Card or Empty State */}
        {currentQuestion ? (
          <>
            <QuestionCard
              question={currentQuestion}
              lectureMap={lectureMap}
              record={answers[currentQuestion.id]}
              indexNumber={currentIndex + 1}
              totalCount={visibleQuestions.length}
              isBookmarked={bookmarks.includes(currentQuestion.id)}
              onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
              showFeedback={true}
              onAnswerMcq={(idx) => handleAnswerMcq(currentQuestion, idx)}
              onAnswerTf={(val) => handleAnswerTf(currentQuestion, val)}
              onSelectCorrection={(text) => handleSelectCorrection(currentQuestion, text)}
              onUpdateMatch={(sel) => handleUpdateMatch(currentQuestion, sel)}
              onAnswerFill={(opt) => handleAnswerFill(currentQuestion, opt)}
              onRetry={() => handleRetryQuestion(currentQuestion.id)}
            />

            {/* 2-second Auto-Advance countdown bar (only when answer is correct) */}
            {autoAdvanceRunId !== null && (
              <div
                className="mt-3 overflow-hidden rounded-lg border border-[#0F766E]/25 bg-[#F0FDFA] px-3.5 pt-2.5 pb-2"
                role="status"
                aria-live="polite"
                data-testid="auto-advance-bar"
              >
                <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#0F766E]">
                    Correct — advancing to next question...
                  </span>
                  <button
                    type="button"
                    onClick={clearAutoTimer}
                    className="rounded px-2 py-0.5 text-[11px] font-semibold text-[#0F766E] transition-colors hover:bg-[#0F766E]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] whitespace-nowrap shrink-0"
                  >
                    Stay
                  </button>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0F766E]/15">
                  <div
                    key={autoAdvanceRunId}
                    className="auto-advance-bar h-full w-full rounded-full bg-[#0F766E]"
                    data-testid="auto-advance-progress"
                  />
                </div>
              </div>
            )}

            {/* Bottom Prev / Auto / Next Controls */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => {
                  clearAutoTimer();
                  setCurrentIndex((prev) => {
                    const nextIdx = Math.max(0, prev - 1);
                    commitSession({ questionId: visibleQuestions[nextIdx]?.id ?? null }, true);
                    return nextIdx;
                  });
                }}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#E6E2D8] bg-white px-4 py-2 text-sm font-medium text-[#1E293B] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>

              <button
                type="button"
                onClick={onToggleAutoAdvance}
                aria-pressed={autoAdvance}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  autoAdvance
                    ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                    : 'border-[#E6E2D8] bg-white text-[#64748B] hover:border-[#0F766E] hover:text-[#1E293B]'
                }`}
              >
                <span>Auto: {autoAdvance ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                disabled={currentIndex >= visibleQuestions.length - 1}
                onClick={() => {
                  clearAutoTimer();
                  setCurrentIndex((prev) => {
                    const nextIdx = Math.min(visibleQuestions.length - 1, prev + 1);
                    commitSession({ questionId: visibleQuestions[nextIdx]?.id ?? null }, true);
                    return nextIdx;
                  });
                }}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#0F766E] bg-[#0F766E] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#115E59] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-[#E6E2D8] bg-white p-8 text-center">
            <h3 className="text-base font-semibold text-[#1E293B]">
              No questions match these filters
            </h3>
            <p className="mt-1 text-sm text-[#64748B]">
              Try switching lecture, type, or status filters to keep practicing.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#115E59]"
            >
              Show All Questions
            </button>
          </div>
        )}
      </div>

      {/* Mobile Bottom-Sheet Filter Drawer (slide up & drag down to close) */}
      <BottomSheet
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filters & Controls"
        ariaLabel="Filter questions"
        className="lg:hidden"
      >
        {renderFiltersPanel(true)}
      </BottomSheet>

      {/* Question Map Modal */}
      <QuestionMapModal
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        questions={visibleQuestions}
        answers={answers}
        bookmarks={bookmarks}
        currentIndex={currentIndex}
        onSelectIndex={(idx) => {
          clearAutoTimer();
          setCurrentIndex(idx);
          commitSession({ questionId: visibleQuestions[idx]?.id ?? null }, true);
        }}
        wrongCount={allWrongIds.length}
        onRequestResetWrong={() => setConfirmResetWrongOpen(true)}
      />

      {/* Reset Wrong Confirmation Modal */}
      <ConfirmModal
        open={confirmResetWrongOpen}
        title="Reset all wrong answers?"
        description={`This clears your ${allWrongIds.length} incorrect answer${allWrongIds.length === 1 ? '' : 's'} and opens those exact questions so you can re-solve them. Correct answers and bookmarks are preserved.`}
        confirmLabel="Reset Wrong"
        destructive={true}
        onConfirm={handleConfirmResetWrong}
        onClose={() => setConfirmResetWrongOpen(false)}
      />

      {/* Reset All / Filtered Lecture Confirmation Modal */}
      <ConfirmModal
        open={confirmResetScopeOpen}
        title={lectureFilter === 'all' ? 'Reset all progress?' : `Reset ${scopeLabel}?`}
        description={
          lectureFilter === 'all'
            ? 'This clears your practice answers across all lectures. Your saved bookmarks will be kept.'
            : `This clears your practice answers for ${scopeLabel}. Other lectures and your saved bookmarks will be kept.`
        }
        confirmLabel={lectureFilter === 'all' ? 'Reset All' : 'Reset Lecture'}
        destructive={true}
        onConfirm={handleConfirmResetScope}
        onClose={() => setConfirmResetScopeOpen(false)}
      />
    </div>
  );
}
