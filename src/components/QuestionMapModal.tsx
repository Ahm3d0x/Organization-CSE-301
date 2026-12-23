import React from 'react';
import { RotateCcw } from 'lucide-react';
import type { AnswerRecord, Question } from '../types/quiz';
import { isRecordAnswered, isTfAwaitingCorrection } from '../utils/examEngine';
import { Modal } from './Modal';

interface QuestionMapModalProps {
  open: boolean;
  onClose: () => void;
  questions: Question[];
  answers: Record<string, AnswerRecord>;
  bookmarks: string[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  wrongCount: number;
  onRequestResetWrong: () => void;
}

export function QuestionMapModal({
  open,
  onClose,
  questions,
  answers,
  bookmarks,
  currentIndex,
  onSelectIndex,
  wrongCount,
  onRequestResetWrong,
}: QuestionMapModalProps) {
  const bookmarkSet = new Set(bookmarks);

  const stats = questions.reduce(
    (acc, q) => {
      const rec = answers[q.id];
      if (!isRecordAnswered(q, rec) || isTfAwaitingCorrection(q, rec, true)) acc.unanswered += 1;
      else if (rec?.isCorrect) acc.correct += 1;
      else acc.wrong += 1;
      return acc;
    },
    { correct: 0, wrong: 0, unanswered: 0 }
  );

  return (
    <Modal open={open} title="Question Map" onClose={onClose} maxWidthClass="max-w-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
          <span className="font-medium text-[#059669]">Correct: {stats.correct}</span>
          <span className="font-medium text-[#E11D48]">Wrong: {stats.wrong}</span>
          <span>Unanswered: {stats.unanswered}</span>
        </div>
        {wrongCount > 0 && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestResetWrong();
            }}
            className="inline-flex items-center gap-1 rounded-md border border-[#E11D48]/30 bg-[#FFF1F2] px-2.5 py-1 text-xs font-semibold text-[#E11D48] transition-colors hover:bg-[#FFE4E6] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset Wrong ({wrongCount})</span>
          </button>
        )}
      </div>

      {questions.length === 0 ? (
        <p className="py-6 text-center text-sm text-[#64748B]">
          No questions match the active filters.
        </p>
      ) : (
        <div className="grid max-h-[55vh] grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-8">
          {questions.map((q, idx) => {
            const rec = answers[q.id];
            const answered = isRecordAnswered(q, rec);
            const awaiting = answered && isTfAwaitingCorrection(q, rec, true);
            const isCurrent = idx === currentIndex;
            const marked = bookmarkSet.has(q.id);

            let cls = 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E]';
            if (awaiting) {
              cls = 'border-[#0F766E]/40 bg-[#F0FDFA] text-[#0F766E]';
            } else if (answered) {
              cls = rec?.isCorrect
                ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                : 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  onSelectIndex(idx);
                  onClose();
                }}
                aria-label={`Question ${idx + 1}${marked ? ', bookmarked' : ''}`}
                className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors tabular-nums ${cls} ${
                  isCurrent ? 'ring-2 ring-[#0F766E] ring-offset-1' : ''
                }`}
              >
                {idx + 1}
                {marked && (
                  <span
                    className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#0F766E]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
