import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { AnswerRecord, LectureMeta, MatchQuestion, Question, TfQuestion } from '../types/quiz';
import {
  getTypeLabel,
  isRecordAnswered,
  isTfAwaitingCorrection,
  seededShuffle,
  splitBlankSentence,
  splitWrongSegment,
} from '../utils/examEngine';
import { DiagramFigure } from './DiagramFigure';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const PAIR_PALETTES = [
  'bg-teal-50 border-teal-500 text-teal-900',
  'bg-amber-50 border-amber-500 text-amber-900',
  'bg-indigo-50 border-indigo-400 text-indigo-900',
  'bg-sky-50 border-sky-500 text-sky-900',
  'bg-violet-50 border-violet-400 text-violet-900',
  'bg-cyan-50 border-cyan-500 text-cyan-900',
  'bg-orange-50 border-orange-400 text-orange-900',
  'bg-fuchsia-50 border-fuchsia-400 text-fuchsia-900',
  'bg-lime-50 border-lime-600 text-lime-900',
  'bg-stone-100 border-stone-500 text-stone-900',
];

interface QuestionCardProps {
  question: Question;
  lectureMap: Record<string, LectureMeta>;
  record?: AnswerRecord;
  indexNumber?: number;
  totalCount?: number;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  /** When false (active exam before submit), answers can be edited with no reveal/feedback */
  showFeedback: boolean;
  onAnswerMcq: (optionIndex: number) => void;
  onAnswerTf: (value: boolean) => void;
  onSelectCorrection?: (correctionText: string) => void;
  onUpdateMatch: (selections: Record<string, string>) => void;
  onAnswerFill: (option: string) => void;
  onRetry?: () => void;
  compact?: boolean;
}

export function QuestionCard({
  question,
  lectureMap,
  record,
  indexNumber,
  totalCount,
  isBookmarked = false,
  onToggleBookmark,
  showFeedback,
  onAnswerMcq,
  onAnswerTf,
  onSelectCorrection,
  onUpdateMatch,
  onAnswerFill,
  onRetry,
  compact = false,
}: QuestionCardProps) {
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);

  const answered = isRecordAnswered(question, record);
  const revealed = showFeedback && answered;
  const isCorrect = revealed && Boolean(record?.isCorrect);
  const isWrong = revealed && !record?.isCorrect;

  const lecture = lectureMap[question.lectureId];

  const shuffledRightPairs = useMemo(() => {
    if (question.type !== 'match') return [];
    return seededShuffle(question.pairs, `${question.id}-right`);
  }, [question]);

  const correctionOptions = useMemo(() => {
    if (question.type !== 'tf' || question.answer || !question.correction) return [];
    const distractors = question.distractorCorrections ?? [];
    return seededShuffle([question.correction, ...distractors], `${question.id}-corr`);
  }, [question]);

  const hasCorrectionStep = Boolean(onSelectCorrection) && correctionOptions.length > 0;
  const awaitingCorrection =
    revealed && isTfAwaitingCorrection(question, record, hasCorrectionStep);
  const isGradedCorrect = revealed && !awaitingCorrection && Boolean(record?.isCorrect);
  const isGradedWrong = revealed && !awaitingCorrection && !record?.isCorrect;

  const handleLeftTap = (leftId: string) => {
    if (question.type !== 'match' || revealed) return;
    setActiveLeftId((prev) => (prev === leftId ? null : leftId));
  };

  const handleRightTap = (rightPairId: string) => {
    if (question.type !== 'match' || revealed || !activeLeftId) return;
    const current = { ...(record?.matchSelections ?? {}) };

    // Remove previous left pair assigned to this right item so matching stays 1-to-1
    for (const key of Object.keys(current)) {
      if (current[key] === rightPairId) {
        delete current[key];
      }
    }
    current[activeLeftId] = rightPairId;
    setActiveLeftId(null);
    onUpdateMatch(current);
  };

  const handleClearPair = (leftId: string) => {
    if (question.type !== 'match' || revealed) return;
    const current = { ...(record?.matchSelections ?? {}) };
    delete current[leftId];
    onUpdateMatch(current);
  };

  const cardBorderClass = awaitingCorrection
    ? 'border-[#0F766E]/60'
    : isGradedCorrect
      ? 'border-[#059669]'
      : isGradedWrong
        ? 'border-[#E11D48]'
        : 'border-[#E6E2D8]';

  return (
    <article
      data-testid={`question-card-${question.id}`}
      className={`rounded-xl border bg-white ${cardBorderClass} ${
        compact ? 'p-4' : 'p-4 sm:p-5'
      } transition-colors duration-150`}
    >
      {/* Top quiet unboxed metadata row */}
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#475569]">
          {typeof indexNumber === 'number' && typeof totalCount === 'number' && (
            <span className="font-mono font-semibold text-[#1E293B] tabular-nums">
              {indexNumber}/{totalCount}
            </span>
          )}
          {typeof indexNumber === 'number' && (
            <span aria-hidden="true" className="text-[#CBD5E1]">
              ·
            </span>
          )}
          <span className="font-semibold text-[#0F766E]">
            {question.lectureId === 'mixed'
              ? 'L1–L10'
              : lecture?.shortLabel ?? question.lectureId.toUpperCase()}
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1]">
            ·
          </span>
          <span>{getTypeLabel(question.type)}</span>
          <span aria-hidden="true" className="hidden text-[#CBD5E1] sm:inline">
            ·
          </span>
          <span className="w-full text-[#64748B] sm:w-auto">{question.topic}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {revealed && (
            <span
              className={`mr-1 inline-flex items-center gap-1 text-xs font-semibold ${
                awaitingCorrection
                  ? 'text-[#0F766E]'
                  : isGradedCorrect
                    ? 'text-[#059669]'
                    : 'text-[#E11D48]'
              }`}
            >
              {awaitingCorrection ? (
                <span>Pick correction</span>
              ) : isGradedCorrect ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Correct</span>
                </>
              ) : (
                <>
                  <XCircle className="h-3.5 w-3.5" />
                  <span>Incorrect</span>
                </>
              )}
            </span>
          )}
          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              aria-pressed={isBookmarked}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                isBookmarked
                  ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                  : 'border-transparent text-[#64748B] hover:bg-[#FAF8F5] hover:text-[#1E293B]'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>
      </div>

      {/* Question Body */}
      {question.type === 'mcq' && (
        <div>
          <h3 className="text-[15px] font-medium leading-relaxed text-[#1E293B] sm:text-base">
            {question.prompt}
          </h3>
          {question.codeBlock && (
            <pre className="mt-2.5 overflow-x-auto rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] px-3 py-2 font-mono text-xs text-[#1E293B]">
              {question.codeBlock}
            </pre>
          )}
          {question.diagramId && (
            <DiagramFigure diagramId={question.diagramId} caption={question.diagramCaption} />
          )}
          <div className="mt-4 space-y-2">
            {question.options.map((opt, idx) => {
              const selected = record?.selectedMcqIndex === idx;
              const isAnswer = idx === question.correctIndex;

              let btnClass =
                'border-[#E6E2D8] bg-white text-[#1E293B] hover:border-[#0F766E] hover:bg-[#F0FDFA]';
              let badgeClass = 'border-[#E6E2D8] bg-[#FAF8F5] text-[#475569]';

              if (revealed) {
                if (isAnswer) {
                  btnClass = 'border-[#059669] bg-[#ECFDF5] text-[#065F46]';
                  badgeClass = 'border-[#059669] bg-[#059669] text-white';
                } else if (selected && !isAnswer) {
                  btnClass = 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
                  badgeClass = 'border-[#E11D48] bg-[#E11D48] text-white';
                } else {
                  btnClass = 'border-[#E6E2D8] bg-white text-[#64748B] opacity-75';
                }
              } else if (selected) {
                btnClass = 'border-[#0F766E] bg-[#F0FDFA] text-[#115E59]';
                badgeClass = 'border-[#0F766E] bg-[#0F766E] text-white';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={revealed}
                  onClick={() => onAnswerMcq(idx)}
                  className={`flex min-h-[44px] w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] disabled:cursor-default ${btnClass}`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-xs font-semibold border ${badgeClass}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {question.type === 'tf' && (
        <TfQuestionBody
          question={question}
          record={record}
          revealed={revealed}
          awaitingCorrection={awaitingCorrection}
          correctionOptions={correctionOptions}
          onAnswerTf={onAnswerTf}
          onSelectCorrection={onSelectCorrection}
        />
      )}

      {question.type === 'fill' && (
        <div>
          <p className="text-[15px] font-medium leading-relaxed text-[#1E293B] sm:text-base">
            {(() => {
              const { before, after } = splitBlankSentence(question.sentence);
              const selected = record?.selectedFill;
              const chipStyle = !selected
                ? 'border-dashed border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                : revealed
                  ? isCorrect
                    ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                    : 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]'
                  : 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]';
              return (
                <>
                  <span>{before}</span>
                  <span
                    className={`mx-1 inline-flex min-w-[84px] items-center justify-center rounded-md border px-2 py-0.5 font-mono text-sm font-semibold align-baseline ${chipStyle}`}
                  >
                    {selected || '_____'}
                  </span>
                  <span>{after}</span>
                </>
              );
            })()}
          </p>
          {question.diagramId && (
            <DiagramFigure diagramId={question.diagramId} caption={question.diagramCaption} />
          )}
          <p className="mt-2.5 text-xs text-[#64748B]">
            Tap a term from the {question.options.length}-choice word bank to complete the statement:
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {question.options.map((opt, idx) => {
              const selected = record?.selectedFill === opt;
              const isAnswer = opt === question.correctOption;
              const isOddLast =
                question.options.length % 2 === 1 && idx === question.options.length - 1;

              let btnClass =
                'border-[#E6E2D8] bg-white text-[#1E293B] hover:border-[#0F766E] hover:bg-[#F0FDFA]';
              if (revealed) {
                if (isAnswer) {
                  btnClass = 'border-[#059669] bg-[#ECFDF5] text-[#065F46] font-semibold';
                } else if (selected && !isAnswer) {
                  btnClass = 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
                } else {
                  btnClass = 'border-[#E6E2D8] bg-white text-[#64748B] opacity-70';
                }
              } else if (selected) {
                btnClass = 'border-[#0F766E] bg-[#F0FDFA] text-[#115E59] font-semibold';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  onClick={() => onAnswerFill(opt)}
                  className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] disabled:cursor-default ${
                    isOddLast ? 'col-span-2 text-center' : 'text-left'
                  } ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {question.type === 'match' && (
        <MatchQuestionBody
          question={question}
          lectureMap={lectureMap}
          shuffledRight={shuffledRightPairs}
          selections={record?.matchSelections ?? {}}
          activeLeftId={activeLeftId}
          revealed={revealed}
          onLeftTap={handleLeftTap}
          onRightTap={handleRightTap}
          onClearPair={handleClearPair}
        />
      )}

      {/* Instant Smart Explanation / Correction + Individual Retry */}
      {revealed && !awaitingCorrection && (
        <div className="mt-4 space-y-2.5">
          {question.type === 'tf' &&
            !question.answer &&
            question.correction && (
            <div className="rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm">
              <div className="mb-1.5 text-xs font-semibold text-[#475569]">Exact Correction</div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 leading-snug">
                <span className="rounded bg-[#FFF1F2] px-1.5 py-0.5 text-[#E11D48] line-through">
                  {question.wrongSegment}
                </span>
                <span className="text-[#64748B]" aria-hidden="true">
                  →
                </span>
                <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 font-medium text-[#059669]">
                  {question.correction}
                </span>
              </div>
              {record?.selectedCorrection &&
                record.selectedCorrection !== question.correction && (
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#E6E2D8] pt-2 text-xs leading-snug">
                    <span className="font-semibold text-[#E11D48]">Your correction:</span>
                    <span className="rounded bg-[#FFF1F2] px-1.5 py-0.5 text-[#9F1239] line-through">
                      {record.selectedCorrection}
                    </span>
                  </div>
                )}
            </div>
          )}

          <div className="rounded-r-lg border border-amber-200 border-l-4 border-l-[#F59E0B] bg-[#FFFBEB] px-3.5 py-2.5 text-sm leading-relaxed text-[#78350F]">
            <span className="font-semibold text-[#92400E]">Key Rule: </span>
            {question.explanation}
            {question.slideRef && (
              <span className="ml-1.5 font-mono text-[11px] text-[#B45309]">
                ({question.slideRef})
              </span>
            )}
          </div>

          {isGradedWrong && onRetry && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F766E] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retry Question</span>
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

interface TfQuestionBodyProps {
  question: TfQuestion;
  record?: AnswerRecord;
  revealed: boolean;
  awaitingCorrection: boolean;
  correctionOptions: string[];
  onAnswerTf: (val: boolean) => void;
  onSelectCorrection?: (text: string) => void;
}

function TfQuestionBody({
  question,
  record,
  revealed,
  awaitingCorrection,
  correctionOptions,
  onAnswerTf,
  onSelectCorrection,
}: TfQuestionBodyProps) {
  const split = !question.answer
    ? splitWrongSegment(question.statement, question.wrongSegment)
    : null;

  const selected = record?.selectedTf;

  const renderBtn = (value: boolean, label: string) => {
    const isPicked = selected === value;
    const isAnswer = question.answer === value;
    let cls =
      'border-[#E6E2D8] bg-white text-[#1E293B] hover:border-[#0F766E] hover:bg-[#F0FDFA]';

    if (revealed) {
      if (awaitingCorrection && isPicked) {
        cls = 'border-[#0F766E] bg-[#F0FDFA] text-[#115E59]';
      } else if (awaitingCorrection) {
        cls = 'border-[#E6E2D8] bg-white text-[#64748B] opacity-70';
      } else if (isAnswer) {
        cls = 'border-[#059669] bg-[#ECFDF5] text-[#065F46]';
      } else if (isPicked && !isAnswer) {
        cls = 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
      } else {
        cls = 'border-[#E6E2D8] bg-white text-[#64748B] opacity-75';
      }
    } else if (isPicked) {
      cls = 'border-[#0F766E] bg-[#F0FDFA] text-[#115E59]';
    }

    return (
      <button
        type="button"
        disabled={revealed}
        onClick={() => onAnswerTf(value)}
        className={`min-h-[48px] flex-1 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] disabled:cursor-default ${cls}`}
      >
        {label}
      </button>
    );
  };

  return (
    <div>
      <p className="text-[15px] font-medium leading-relaxed text-[#1E293B] sm:text-base">
        {revealed && split ? (
          <>
            <span>{split.before}</span>
            <mark className="rounded bg-[#FFF1F2] px-1 py-0.5 font-semibold text-[#E11D48] line-through">
              {split.segment}
            </mark>
            <span>{split.after}</span>
          </>
        ) : (
          question.statement
        )}
      </p>

      {question.diagramId && (
        <DiagramFigure diagramId={question.diagramId} caption={question.diagramCaption} />
      )}

      <div className="mt-4 flex gap-3">
        {renderBtn(true, 'True')}
        {renderBtn(false, 'False')}
      </div>

      {/* 3-option "Pick the right correction" step when student spots a False statement */}
      {revealed &&
        !question.answer &&
        selected === false &&
        onSelectCorrection &&
        correctionOptions.length > 0 && (
        <div
          className="mt-3 rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] p-3"
          data-testid="tf-correction-panel"
        >
          <div className="mb-2 text-xs font-semibold text-[#475569]">
            {record?.selectedCorrection
              ? record.selectedCorrection === question.correction
                ? 'Correction verified'
                : 'Wrong correction — see your choice vs. the right replacement'
              : 'Quick verify: pick the right replacement'}
          </div>
          <div className="space-y-1.5">
            {correctionOptions.map((opt) => {
              const hasPicked = Boolean(record?.selectedCorrection);
              const picked = record?.selectedCorrection === opt;
              const right = opt === question.correction;
              let cls =
                'border-[#E6E2D8] bg-white text-[#1E293B] hover:border-[#0F766E] hover:bg-[#F0FDFA]';
              if (hasPicked) {
                if (right) cls = 'border-[#059669] bg-[#ECFDF5] text-[#065F46] font-semibold';
                else if (picked) cls = 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239] font-medium';
                else cls = 'border-[#E6E2D8] bg-white text-[#64748B] opacity-65';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={hasPicked}
                  onClick={() => onSelectCorrection(opt)}
                  className={`flex min-h-[38px] w-full items-center justify-between gap-2 rounded-md border px-3 py-1.5 text-left text-xs leading-snug transition-colors disabled:cursor-default ${cls}`}
                >
                  <span className={hasPicked && picked && !right ? 'line-through' : ''}>
                    {opt}
                  </span>
                  {hasPicked && right && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#059669]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Correct</span>
                    </span>
                  )}
                  {hasPicked && picked && !right && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#E11D48]">
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Your choice</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface MatchQuestionBodyProps {
  question: MatchQuestion;
  lectureMap: Record<string, LectureMeta>;
  shuffledRight: MatchQuestion['pairs'];
  selections: Record<string, string>;
  activeLeftId: string | null;
  revealed: boolean;
  onLeftTap: (leftId: string) => void;
  onRightTap: (rightPairId: string) => void;
  onClearPair: (leftId: string) => void;
}

function MatchQuestionBody({
  question,
  lectureMap,
  shuffledRight,
  selections,
  activeLeftId,
  revealed,
  onLeftTap,
  onRightTap,
  onClearPair,
}: MatchQuestionBodyProps) {
  const leftOrder = useMemo(
    () => Object.fromEntries(question.pairs.map((p, idx) => [p.id, idx])),
    [question.pairs]
  );

  // Find which left item currently points to a given right item
  const rightToLeft = useMemo(() => {
    const map: Record<string, string> = {};
    for (const [l, r] of Object.entries(selections)) {
      map[r] = l;
    }
    return map;
  }, [selections]);

  const matchedCount = Object.keys(selections).length;
  const totalPairs = question.pairs.length;
  const allMatched = matchedCount === totalPairs;
  const hasMistake = revealed && question.pairs.some((p) => selections[p.id] !== p.id);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[15px] font-medium leading-relaxed text-[#1E293B] sm:text-base">
          {question.prompt}
        </h3>
        <span className="font-mono text-xs text-[#64748B] tabular-nums">
          {matchedCount}/{totalPairs} paired
        </span>
      </div>

      {!revealed && (
        <p className="mt-1 text-xs text-[#64748B]">
          Tap an item on the left, then tap its matching item on the right.
        </p>
      )}

      {question.diagramId && (
        <DiagramFigure diagramId={question.diagramId} caption={question.diagramCaption} />
      )}

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
        {/* Left column */}
        <div className="space-y-2">
          {question.pairs.map((pair, idx) => {
            const selectedRight = selections[pair.id];
            const isActive = activeLeftId === pair.id;
            const pairRight = revealed && selectedRight === pair.id;
            const pairWrong = revealed && selectedRight !== pair.id;

            let cls =
              'border-[#E6E2D8] bg-white text-[#1E293B] hover:border-[#0F766E]';
            if (revealed) {
              cls = pairRight
                ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                : 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
            } else if (isActive) {
              cls = 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] ring-1 ring-[#0F766E]';
            } else if (selectedRight) {
              cls = PAIR_PALETTES[idx % PAIR_PALETTES.length];
            }

            return (
              <button
                key={pair.id}
                type="button"
                disabled={revealed}
                onClick={() => (selectedRight && !isActive ? onClearPair(pair.id) : onLeftTap(pair.id))}
                className={`flex min-h-[44px] w-full items-start gap-1.5 rounded-lg border px-2.5 py-2 text-left text-xs leading-snug transition-colors sm:text-sm sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] disabled:cursor-default ${cls}`}
              >
                <span className="mt-0.5 font-mono text-[11px] font-semibold opacity-80 shrink-0 tabular-nums">
                  {idx + 1}.
                </span>
                <span className="flex-1">
                  <span className="block">{pair.left}</span>
                  {pair.sourceLectureId && (
                    <span className="mt-0.5 block font-mono text-[10px] font-medium opacity-60">
                      {lectureMap[pair.sourceLectureId]?.shortLabel ??
                        pair.sourceLectureId.toUpperCase()}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right column */}
        <div className="space-y-2">
          {shuffledRight.map((pair) => {
            const ownerLeftId = rightToLeft[pair.id];
            const ownerIdx = ownerLeftId !== undefined ? leftOrder[ownerLeftId] : undefined;
            const pairRight = revealed && ownerLeftId === pair.id;
            const pairWrong = revealed && ownerLeftId !== pair.id;

            let cls =
              'border-[#E6E2D8] bg-white text-[#1E293B]';
            if (revealed) {
              cls = pairRight
                ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                : 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
            } else if (ownerIdx !== undefined) {
              cls = PAIR_PALETTES[ownerIdx % PAIR_PALETTES.length];
            } else if (activeLeftId) {
              cls = 'border-[#99F6E4] bg-[#FAF8F5] text-[#1E293B] hover:border-[#0F766E] hover:bg-[#F0FDFA]';
            }

            return (
              <button
                key={pair.id}
                type="button"
                disabled={revealed || (!activeLeftId && !ownerLeftId)}
                onClick={() => onRightTap(pair.id)}
                className={`flex min-h-[44px] w-full items-start gap-1.5 rounded-lg border px-2.5 py-2 text-left text-xs leading-snug transition-colors sm:text-sm sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] disabled:cursor-default ${cls}`}
              >
                {ownerIdx !== undefined && (
                  <span className="mt-0.5 font-mono text-[11px] font-bold shrink-0 tabular-nums">
                    #{ownerIdx + 1}
                  </span>
                )}
                <span className="flex-1">{pair.right}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Show full correct pairs when graded with mistakes */}
      {hasMistake && (
        <div className="mt-3 rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] p-3">
          <div className="mb-1.5 text-xs font-semibold text-[#475569]">Correct Pairs</div>
          <ul className="space-y-1.5 text-xs leading-snug text-[#1E293B]">
            {question.pairs.map((p) => {
              const srcLabel = p.sourceLectureId
                ? lectureMap[p.sourceLectureId]?.shortLabel ?? p.sourceLectureId.toUpperCase()
                : null;
              return (
                <li key={p.id} className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  {srcLabel && (
                    <span className="font-mono text-[10px] font-semibold text-[#64748B]">
                      [{srcLabel}]
                    </span>
                  )}
                  <span className="font-semibold text-[#0F766E]">{p.left}</span>
                  <span className="text-[#64748B]" aria-hidden="true">
                    →
                  </span>
                  <span>{p.right}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {!revealed && allMatched && (
        <p className="mt-2 text-xs font-medium text-[#0F766E]">All pairs matched.</p>
      )}
    </div>
  );
}
