import { useEffect, useState } from 'react';
import { LECTURES, ALL_QUESTIONS, LECTURE_MAP, QUESTION_MAP } from './data/lectures/index.js';
import { CHEAT_SHEET_SECTIONS } from './data/cheatSheet.js';
import type {
  ActiveTab,
  AnswerRecord,
  CheatSheetSection,
  ExamAttempt,
  LectureMeta,
  Question,
} from './types/quiz';
import {
  loadActiveTab,
  loadAutoAdvance,
  loadBookmarks,
  loadExamHistory,
  loadMicroOpsProgress,
  loadPracticeAnswers,
  saveActiveTab,
  saveAutoAdvance,
  saveBookmarks,
  saveExamHistory,
  saveMicroOpsProgress,
  savePracticeAnswers,
} from './utils/storage';
import { gradeQuestion } from './utils/examEngine';
import { sanitizeActiveTab } from './utils/practiceSession';
import type { GradingResult, MicroOpsProgressRecord } from './types/microOps';
import { PracticeView } from './components/PracticeView';
import { ExamsView } from './components/ExamsView';
import { CheatSheetView } from './components/CheatSheetView';
import { MicroOpsView } from './components/MicroOpsView';

const typedLectures = LECTURES as unknown as LectureMeta[];
const typedQuestions = ALL_QUESTIONS as unknown as Question[];
const typedLectureMap = LECTURE_MAP as unknown as Record<string, LectureMeta>;
const typedQuestionMap = QUESTION_MAP as unknown as Record<string, Question>;
const typedCheatSheet = CHEAT_SHEET_SECTIONS as unknown as CheatSheetSection[];

const TABS: { id: ActiveTab; label: string }[] = [
  { id: 'practice', label: 'Practice' },
  { id: 'exams', label: 'Exams' },
  { id: 'microops', label: 'Micro-Ops' },
  { id: 'cheatsheet', label: 'Cheat-Sheet' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    sanitizeActiveTab(loadActiveTab())
  );
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>(() => {
    const loaded = loadPracticeAnswers();
    const normalized: Record<string, AnswerRecord> = {};
    for (const [id, rec] of Object.entries(loaded)) {
      const q = typedQuestionMap[id];
      if (!q || !rec) {
        normalized[id] = rec;
        continue;
      }
      const graded = gradeQuestion(q, rec);
      normalized[id] = rec.isCorrect === graded ? rec : { ...rec, isCorrect: graded };
    }
    return normalized;
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks());
  const [autoAdvance, setAutoAdvance] = useState<boolean>(() => loadAutoAdvance());
  const [examHistory, setExamHistory] = useState<ExamAttempt[]>(() => loadExamHistory());
  const [microOpsProgress, setMicroOpsProgress] = useState<
    Record<string, MicroOpsProgressRecord>
  >(() => loadMicroOpsProgress());

  useEffect(() => {
    saveActiveTab(activeTab);
  }, [activeTab]);

  useEffect(() => {
    savePracticeAnswers(answers);
  }, [answers]);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    saveAutoAdvance(autoAdvance);
  }, [autoAdvance]);

  useEffect(() => {
    saveExamHistory(examHistory);
  }, [examHistory]);

  useEffect(() => {
    saveMicroOpsProgress(microOpsProgress);
  }, [microOpsProgress]);

  const handleUpdateAnswer = (questionId: string, record: AnswerRecord | null) => {
    setAnswers((prev) => {
      if (record === null) {
        const next = { ...prev };
        delete next[questionId];
        return next;
      }
      return { ...prev, [questionId]: record };
    });
  };

  const handleBulkResetIds = (questionIds: string[]) => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const id of questionIds) {
        delete next[id];
      }
      return next;
    });
  };

  const handleToggleBookmark = (questionId: string) => {
    setBookmarks((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleSaveExamAttempt = (attempt: ExamAttempt) => {
    setExamHistory((prev) => [attempt, ...prev].slice(0, 30));
  };

  const handleClearExamHistory = () => {
    setExamHistory([]);
  };

  const handleRecordMicroOpsResult = (problemId: string, result: GradingResult) => {
    setMicroOpsProgress((prev) => {
      const existing = prev[problemId];
      const nextBest = Math.max(existing?.bestScore ?? 0, result.scorePercent);
      return {
        ...prev,
        [problemId]: {
          bestScore: nextBest,
          isPerfect: Boolean(existing?.isPerfect || result.isPerfect),
          attempts: (existing?.attempts ?? 0) + 1,
          updatedAt: Date.now(),
        },
      };
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1E293B]">
      {/* Compact single-line 4-tab header */}
      <header className="sticky top-0 z-30 border-b border-[#E6E2D8] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <button
            type="button"
            onClick={() => setActiveTab('practice')}
            className="text-left text-sm font-bold tracking-tight text-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded sm:text-base"
          >
            CSE 301
          </button>

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-0.5 rounded-lg bg-[#FAF8F5] p-0.5 border border-[#E6E2D8] sm:gap-1 sm:p-1"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[32px] rounded-md px-2 py-1 text-[11px] font-semibold transition-colors sm:min-h-[34px] sm:px-3.5 sm:py-1.5 sm:text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    active
                      ? 'bg-white text-[#0F766E] shadow-xs'
                      : 'text-[#475569] hover:text-[#1E293B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === 'practice' && (
          <PracticeView
            lectures={typedLectures}
            allQuestions={typedQuestions}
            lectureMap={typedLectureMap}
            answers={answers}
            bookmarks={bookmarks}
            autoAdvance={autoAdvance}
            onToggleAutoAdvance={() => setAutoAdvance((v) => !v)}
            onUpdateAnswer={handleUpdateAnswer}
            onToggleBookmark={handleToggleBookmark}
            onBulkResetIds={handleBulkResetIds}
          />
        )}

        {activeTab === 'exams' && (
          <ExamsView
            lectures={typedLectures}
            questionMap={typedQuestionMap}
            lectureMap={typedLectureMap}
            bookmarks={bookmarks}
            autoAdvance={autoAdvance}
            onToggleAutoAdvance={() => setAutoAdvance((v) => !v)}
            onToggleBookmark={handleToggleBookmark}
            history={examHistory}
            onSaveAttempt={handleSaveExamAttempt}
            onClearHistory={handleClearExamHistory}
          />
        )}

        {activeTab === 'microops' && (
          <MicroOpsView
            progress={microOpsProgress}
            onRecordResult={handleRecordMicroOpsResult}
          />
        )}

        {activeTab === 'cheatsheet' && <CheatSheetView sections={typedCheatSheet} />}
      </main>

      <footer className="border-t border-[#E6E2D8] bg-white py-3 text-center text-xs text-[#475569]">
        © 2026 · Made by{' '}
        <a
          href="https://github.com/Ahm3d0x"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#0F766E] hover:underline"
        >
          Ahmed Attia
        </a>
      </footer>
    </div>
  );
}
