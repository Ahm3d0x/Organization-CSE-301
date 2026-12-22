import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lightbulb,
  Plus,
  RotateCcw,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { MICRO_OPS_PROBLEMS } from '../data/microOpsProblems';
import type {
  GradingResult,
  MicroOpsProblem,
  MicroOpsProgressRecord,
  UserStepInput,
} from '../types/microOps';
import {
  buildOpString,
  formatStepsToFreeText,
  gradeMicroOpsSequence,
  parseFreeTextToSteps,
} from '../utils/microOpsEngine';
import { MicroOpsDiagram } from './MicroOpsDiagram';

type FilterId = 'all' | 'tut9' | 'ext' | 'extra';
type EditorMode = 'builder' | 'text';

interface MicroOpsViewProps {
  progress: Record<string, MicroOpsProgressRecord>;
  onRecordResult: (problemId: string, result: GradingResult) => void;
}

const FILTER_OPTIONS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All (16)' },
  { id: 'tut9', label: 'Tutorial #9 (6)' },
  { id: 'ext', label: 'External (4)' },
  { id: 'extra', label: 'Extra (6)' },
];

function makeBlankStep(idSuffix: string | number): UserStepInput {
  return {
    id: `step-${Date.now()}-${idSuffix}`,
    ops: [],
    signals: [],
  };
}

function getSourceFilter(problem: MicroOpsProblem): FilterId {
  if (problem.sourceLabel.startsWith('Tutorial #9')) return 'tut9';
  if (problem.sourceLabel.startsWith('External Problem')) return 'ext';
  return 'extra';
}

export function MicroOpsView({ progress, onRecordResult }: MicroOpsViewProps) {
  const [filter, setFilter] = useState<FilterId>('all');
  const [selectedId, setSelectedId] = useState<string>(MICRO_OPS_PROBLEMS[0].id);
  const [mode, setMode] = useState<EditorMode>('builder');
  const [drafts, setDrafts] = useState<Record<string, UserStepInput[]>>({});
  const [freeTextDrafts, setFreeTextDrafts] = useState<Record<string, string>>({});
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Quick-builder picker state
  const [pickedDest, setPickedDest] = useState<string>('MAR');
  const [pickedSrc, setPickedSrc] = useState<string>('');
  const [customSrc, setCustomSrc] = useState<string>('');

  // Toggles & results
  const [showHint, setShowHint] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [showDiagramMobile, setShowDiagramMobile] = useState(false);
  const [highlightedModelStep, setHighlightedModelStep] = useState<number | null>(null);
  const [results, setResults] = useState<Record<string, GradingResult>>({});

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const filteredProblems = useMemo(() => {
    if (filter === 'all') return MICRO_OPS_PROBLEMS;
    return MICRO_OPS_PROBLEMS.filter((p) => getSourceFilter(p) === filter);
  }, [filter]);

  const problem = useMemo(() => {
    return (
      MICRO_OPS_PROBLEMS.find((p) => p.id === selectedId) ??
      filteredProblems[0] ??
      MICRO_OPS_PROBLEMS[0]
    );
  }, [selectedId, filteredProblems]);

  const currentIdxInFilter = filteredProblems.findIndex((p) => p.id === problem.id);

  const steps: UserStepInput[] = useMemo(() => {
    const existing = drafts[problem.id];
    if (existing && existing.length > 0) return existing;
    return [{ id: `init-${problem.id}-1`, ops: [], signals: [] }];
  }, [drafts, problem.id]);

  const safeActiveIdx = Math.min(activeStepIdx, Math.max(0, steps.length - 1));
  const activeStep = steps[safeActiveIdx];
  const freeText = freeTextDrafts[problem.id] ?? formatStepsToFreeText(steps);
  const gradingResult = results[problem.id] ?? null;

  const solvedCount = useMemo(
    () =>
      MICRO_OPS_PROBLEMS.filter((p) => progress[p.id]?.isPerfect).length,
    [progress]
  );

  // Determine which control signals to highlight on the diagram
  const diagramSignals = useMemo(() => {
    if (problem.model !== 'bus-ctrl') return [];
    if (showModel && highlightedModelStep !== null) {
      return problem.steps[highlightedModelStep]?.signals ?? [];
    }
    return activeStep?.signals ?? [];
  }, [problem, showModel, highlightedModelStep, activeStep]);

  const setStepsForCurrent = (nextSteps: UserStepInput[]) => {
    const normalized =
      nextSteps.length > 0 ? nextSteps : [makeBlankStep('empty')];
    setDrafts((prev) => ({ ...prev, [problem.id]: normalized }));
    setFreeTextDrafts((prev) => ({
      ...prev,
      [problem.id]: formatStepsToFreeText(normalized),
    }));
  };

  const selectProblem = (nextProblem: MicroOpsProblem) => {
    setSelectedId(nextProblem.id);
    setActiveStepIdx(0);
    setPickedDest(nextProblem.destChips[0] ?? 'MAR');
    setPickedSrc('');
    setCustomSrc('');
    setShowHint(false);
    setShowModel(false);
    setHighlightedModelStep(null);
    setShowDiagramMobile(nextProblem.model === 'bus-ctrl');
  };

  const handleFilterChange = (nextFilter: FilterId) => {
    setFilter(nextFilter);
    const list =
      nextFilter === 'all'
        ? MICRO_OPS_PROBLEMS
        : MICRO_OPS_PROBLEMS.filter((p) => getSourceFilter(p) === nextFilter);
    if (list.length > 0 && !list.some((p) => p.id === problem.id)) {
      selectProblem(list[0]);
    }
  };

  const handleModeSwitch = (nextMode: EditorMode) => {
    if (nextMode === mode) return;
    if (nextMode === 'text') {
      setFreeTextDrafts((prev) => ({
        ...prev,
        [problem.id]: formatStepsToFreeText(steps),
      }));
    } else {
      const parsed = parseFreeTextToSteps(freeText);
      const next = parsed.length > 0 ? parsed : [makeBlankStep('ft-sync')];
      setDrafts((prev) => ({ ...prev, [problem.id]: next }));
      setActiveStepIdx((idx) => Math.min(idx, next.length - 1));
    }
    setMode(nextMode);
  };

  const handleAddOpToActiveStep = (explicitSrc?: string) => {
    const sourceVal = (explicitSrc ?? (customSrc.trim() || pickedSrc)).trim();
    if (!pickedDest || !sourceVal) return;
    const newOp = buildOpString(pickedDest, sourceVal);
    const next = steps.map((s, i) =>
      i === safeActiveIdx ? { ...s, ops: [...s.ops, newOp] } : s
    );
    setStepsForCurrent(next);
    setCustomSrc('');
    setPickedSrc('');
    setHighlightedModelStep(null);
  };

  const handleRemoveOp = (stepIdx: number, opIdx: number) => {
    const next = steps.map((s, i) =>
      i === stepIdx ? { ...s, ops: s.ops.filter((_, j) => j !== opIdx) } : s
    );
    setStepsForCurrent(next);
  };

  const handleToggleSignal = (sig: string) => {
    const next = steps.map((s, i) => {
      if (i !== safeActiveIdx) return s;
      const exists = s.signals.includes(sig);
      const signals = exists
        ? s.signals.filter((x) => x !== sig)
        : [...s.signals, sig];
      return { ...s, signals };
    });
    setStepsForCurrent(next);
    setHighlightedModelStep(null);
  };

  const handleAddStep = () => {
    const next = [...steps, makeBlankStep(steps.length + 1)];
    setStepsForCurrent(next);
    setActiveStepIdx(next.length - 1);
  };

  const handleDeleteStep = (stepIdx: number) => {
    if (steps.length <= 1) {
      setStepsForCurrent([makeBlankStep('reset')]);
      setActiveStepIdx(0);
      return;
    }
    const next = steps.filter((_, i) => i !== stepIdx);
    setStepsForCurrent(next);
    setActiveStepIdx((prev) => Math.max(0, Math.min(prev, next.length - 1)));
  };

  const handleMoveStep = (stepIdx: number, delta: -1 | 1) => {
    const target = stepIdx + delta;
    if (target < 0 || target >= steps.length) return;
    const next = [...steps];
    const tmp = next[stepIdx];
    next[stepIdx] = next[target];
    next[target] = tmp;
    setStepsForCurrent(next);
    setActiveStepIdx(target);
  };

  const handleFreeTextChange = (val: string) => {
    setFreeTextDrafts((prev) => ({ ...prev, [problem.id]: val }));
    const parsed = parseFreeTextToSteps(val);
    setDrafts((prev) => ({
      ...prev,
      [problem.id]: parsed.length > 0 ? parsed : [makeBlankStep('ft-live')],
    }));
  };

  const insertIntoFreeText = (token: string) => {
    const el = textareaRef.current;
    const current = freeText;
    if (!el) {
      handleFreeTextChange(`${current}${current.endsWith(' ') || !current ? '' : ' '}${token}`);
      return;
    }
    const start = el.selectionStart ?? current.length;
    const end = el.selectionEnd ?? current.length;
    const updated = current.slice(0, start) + token + current.slice(end);
    handleFreeTextChange(updated);
    window.requestAnimationFrame(() => {
      el.focus();
      const pos = start + token.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const handleCheckAnswer = () => {
    const stepsToGrade =
      mode === 'text' ? parseFreeTextToSteps(freeText) : steps;
    if (mode === 'text') {
      const normalized =
        stepsToGrade.length > 0 ? stepsToGrade : [makeBlankStep('empty')];
      setDrafts((prev) => ({ ...prev, [problem.id]: normalized }));
    }
    const res = gradeMicroOpsSequence(problem, stepsToGrade);
    setResults((prev) => ({ ...prev, [problem.id]: res }));
    if (stepsToGrade.some((s) => s.ops.length > 0 || s.signals.length > 0)) {
      onRecordResult(problem.id, res);
    }
    window.requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleReset = () => {
    const fresh = [makeBlankStep('clear')];
    setDrafts((prev) => ({ ...prev, [problem.id]: fresh }));
    setFreeTextDrafts((prev) => ({ ...prev, [problem.id]: 't1: ' }));
    setActiveStepIdx(0);
    setPickedSrc('');
    setCustomSrc('');
    setHighlightedModelStep(null);
    setResults((prev) => {
      const next = { ...prev };
      delete next[problem.id];
      return next;
    });
  };

  const goPrev = () => {
    if (currentIdxInFilter > 0) {
      selectProblem(filteredProblems[currentIdxInFilter - 1]);
    }
  };

  const goNext = () => {
    if (currentIdxInFilter < filteredProblems.length - 1) {
      selectProblem(filteredProblems[currentIdxInFilter + 1]);
    }
  };

  const problemProgress = progress[problem.id];

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-6 sm:py-6">
      {/* Compact top bar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-[#1E293B] sm:text-xl">
            Micro-Ops &amp; Control Signals
          </h1>
          <p className="mt-0.5 text-xs text-[#475569] sm:text-sm">
            Build single-bus micro-operations step by step with live rule checking and partial credit.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="rounded-lg border border-[#E6E2D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] tabular-nums">
            <span className="text-[#0F766E]">{solvedCount}</span> / {MICRO_OPS_PROBLEMS.length} solved
          </div>
        </div>
      </div>

      {/* Filter row */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        {FILTER_OPTIONS.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleFilterChange(opt.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                active
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Mobile problem selector */}
      <div className="mb-4 flex items-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIdxInFilter <= 0}
          aria-label="Previous problem"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E6E2D8] bg-white text-[#1E293B] disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <select
          aria-label="Choose micro-ops problem"
          value={problem.id}
          onChange={(e) => {
            const found = MICRO_OPS_PROBLEMS.find((p) => p.id === e.target.value);
            if (found) selectProblem(found);
          }}
          className="h-10 min-w-0 flex-1 rounded-lg border border-[#E6E2D8] bg-white px-3 text-sm font-medium text-[#1E293B] focus:border-[#0F766E] focus:outline-none"
        >
          {filteredProblems.map((p) => {
            const rec = progress[p.id];
            const mark = rec?.isPerfect ? '✓ ' : rec ? `${rec.bestScore}% · ` : '';
            return (
              <option key={p.id} value={p.id}>
                {mark}
                {p.title} ({p.sourceLabel})
              </option>
            );
          })}
        </select>
        <button
          type="button"
          onClick={goNext}
          disabled={currentIdxInFilter >= filteredProblems.length - 1}
          aria-label="Next problem"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E6E2D8] bg-white text-[#1E293B] disabled:opacity-40"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Main layout: sidebar on lg+, full workspace */}
      <div className="grid gap-4 lg:grid-cols-[260px_1fr] lg:items-start">
        {/* Desktop problem sidebar */}
        <aside className="hidden lg:block sticky top-18 rounded-xl border border-[#E6E2D8] bg-white overflow-hidden">
          <div className="border-b border-[#E6E2D8] bg-[#FAF8F5] px-3.5 py-2.5 text-xs font-semibold text-[#475569]">
            Problems ({filteredProblems.length})
          </div>
          <div className="max-h-[calc(100vh-160px)] overflow-y-auto divide-y divide-[#F1EDE4]">
            {filteredProblems.map((p) => {
              const active = p.id === problem.id;
              const rec = progress[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectProblem(p)}
                  className={`w-full px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F766E] ${
                    active ? 'bg-[#F0FDFA] border-l-3 border-l-[#0F766E]' : 'hover:bg-[#FAF8F5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#64748B] truncate">
                      {p.sourceLabel}
                    </span>
                    {rec?.isPerfect ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
                    ) : rec ? (
                      <span className="text-[10.5px] font-semibold text-[#B45309] tabular-nums">
                        {rec.bestScore}%
                      </span>
                    ) : null}
                  </div>
                  <p
                    className={`mt-0.5 text-xs font-semibold leading-snug ${
                      active ? 'text-[#0F766E]' : 'text-[#1E293B]'
                    }`}
                  >
                    {p.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#64748B] truncate">
                    {p.requiresSignals ? 'Ops + Signals' : 'Micro-ops'} · {p.steps.length} steps
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Problem Workspace */}
        <section className="min-w-0 space-y-4">
          <div className="rounded-xl border border-[#E6E2D8] bg-white p-4 sm:p-5">
            {/* Problem header */}
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#F1EDE4] pb-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#64748B]">
                  <span className="text-[#0F766E]">{problem.sourceLabel}</span>
                  <span>· {problem.category}</span>
                  <span>· {problem.steps.length} target steps</span>
                  {problem.requiresSignals && (
                    <span className="text-[#B45309]">· Control signals required</span>
                  )}
                </div>
                <h2 className="mt-1 font-mono text-base font-bold text-[#1E293B] sm:text-lg">
                  {problem.title}
                </h2>
                <p className="text-xs text-[#64748B]">{problem.subtitle}</p>
              </div>

              {problemProgress && (
                <div
                  className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums ${
                    problemProgress.isPerfect
                      ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]'
                      : 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]'
                  }`}
                >
                  Best: {problemProgress.bestScore}%
                </div>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#334155]">
              {problem.prompt}
            </p>

            {/* Mobile / Tablet collapsible diagram toggle */}
            <div className="mt-3 xl:hidden">
              <button
                type="button"
                onClick={() => setShowDiagramMobile((v) => !v)}
                className="flex w-full items-center justify-between rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#1E293B]"
              >
                <span>
                  {showDiagramMobile ? 'Hide' : 'Show'} CPU Bus Reference Diagram
                  {problem.model === 'bus-ctrl' ? ' (C1–C12)' : ' (R0, R1, SP)'}
                </span>
                {showDiagramMobile ? (
                  <ChevronUp className="h-4 w-4 text-[#64748B]" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#64748B]" />
                )}
              </button>
              {showDiagramMobile && (
                <div className="mt-2">
                  <MicroOpsDiagram
                    model={problem.model}
                    activeSignals={diagramSignals}
                    compact
                  />
                </div>
              )}
            </div>

            {/* Editor + side-by-side diagram on xl */}
            <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_250px] xl:items-start">
              <div className="min-w-0 space-y-4">
                {/* Mode toggle + helper rules hint */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    role="tablist"
                    aria-label="Answer input mode"
                    className="inline-flex rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] p-0.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'builder'}
                      onClick={() => handleModeSwitch('builder')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        mode === 'builder'
                          ? 'bg-white text-[#0F766E] shadow-xs'
                          : 'text-[#475569] hover:text-[#1E293B]'
                      }`}
                    >
                      Block Builder
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'text'}
                      onClick={() => handleModeSwitch('text')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        mode === 'text'
                          ? 'bg-white text-[#0F766E] shadow-xs'
                          : 'text-[#475569] hover:text-[#1E293B]'
                      }`}
                    >
                      Free Text
                    </button>
                  </div>

                  <p className="text-[11px] text-[#64748B]">
                    Rules: 1 internal bus source · 1 ALU op · 1 Mem access · MAR before Mem
                  </p>
                </div>

                {mode === 'builder' ? (
                  <div className="space-y-3">
                    {/* Time-slot selector */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {steps.map((s, idx) => {
                        const isActive = idx === safeActiveIdx;
                        const filled = s.ops.length > 0 || s.signals.length > 0;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setActiveStepIdx(idx)}
                            className={`min-h-[34px] rounded-lg border px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                              isActive
                                ? 'border-[#0F766E] bg-[#0F766E] text-white'
                                : filled
                                ? 'border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#0F766E]'
                                : 'border-dashed border-[#CBD5E1] bg-[#FAF8F5] text-[#64748B] hover:border-[#0F766E]'
                            }`}
                          >
                            t{idx + 1}
                            {s.ops.length > 0 && (
                              <span className="ml-1 opacity-75">({s.ops.length})</span>
                            )}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={handleAddStep}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-dashed border-[#0F766E] bg-[#F0FDFA] px-2.5 py-1 text-xs font-semibold text-[#0F766E] transition-colors hover:bg-[#CCFBF1]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Step</span>
                      </button>
                    </div>

                    {/* Active step composer */}
                    <div className="rounded-xl border border-[#E6E2D8] bg-[#FAF8F5] p-3 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#0F766E]">
                          Editing t{safeActiveIdx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveStep(safeActiveIdx, -1)}
                            disabled={safeActiveIdx === 0}
                            aria-label="Move step up"
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveStep(safeActiveIdx, 1)}
                            disabled={safeActiveIdx >= steps.length - 1}
                            aria-label="Move step down"
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStep(safeActiveIdx)}
                            aria-label="Remove step"
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#E6E2D8] bg-white text-[#E11D48] hover:border-[#E11D48] hover:bg-[#FFF1F2]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Destination picker */}
                      <div>
                        <p className="mb-1.5 text-[11px] font-semibold text-[#475569]">
                          1. Destination
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {problem.destChips.map((dest) => {
                            const selected = pickedDest === dest;
                            return (
                              <button
                                key={dest}
                                type="button"
                                onClick={() => setPickedDest(dest)}
                                className={`min-h-[32px] rounded-md border px-2.5 font-mono text-xs font-semibold transition-colors ${
                                  selected
                                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                                    : 'border-[#E6E2D8] bg-white text-[#1E293B] hover:border-[#0F766E]'
                                }`}
                              >
                                {dest}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Source / Operation picker */}
                      <div>
                        <p className="mb-1.5 text-[11px] font-semibold text-[#475569]">
                          2. Source / Operation (tap to add{' '}
                          <span className="font-mono text-[#0F766E]">
                            {pickedDest} ← …
                          </span>
                          )
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {problem.srcChips.map((src) => {
                            const active = pickedSrc === src;
                            return (
                              <button
                                key={src}
                                type="button"
                                onClick={() => handleAddOpToActiveStep(src)}
                                className={`min-h-[32px] rounded-md border px-2.5 font-mono text-xs font-medium transition-colors ${
                                  active
                                    ? 'border-[#0F766E] bg-[#CCFBF1] text-[#0F766E]'
                                    : 'border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
                                }`}
                              >
                                ← {src}
                              </button>
                            );
                          })}
                        </div>

                        {/* Custom free-form expression row */}
                        <div className="mt-2 flex items-center gap-2">
                          <span className="shrink-0 font-mono text-xs font-semibold text-[#475569]">
                            {pickedDest} ←
                          </span>
                          <input
                            type="text"
                            value={customSrc}
                            onChange={(e) => setCustomSrc(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddOpToActiveStep();
                              }
                            }}
                            placeholder="Or type custom source, e.g. [Y] + [MBR]"
                            className="h-9 min-w-0 flex-1 rounded-lg border border-[#E6E2D8] bg-white px-2.5 font-mono text-xs text-[#1E293B] placeholder:font-sans placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddOpToActiveStep()}
                            disabled={!customSrc.trim() && !pickedSrc}
                            className="h-9 shrink-0 rounded-lg bg-[#0F766E] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#115E59] disabled:opacity-40"
                          >
                            Add
                          </button>
                        </div>
                      </div>

                      {/* Control signals toggle grid for bus-ctrl problems */}
                      {problem.requiresSignals && problem.signalChips && (
                        <div className="border-t border-[#E6E2D8] pt-3">
                          <p className="mb-1.5 text-[11px] font-semibold text-[#475569]">
                            3. Active Control Signals for t{safeActiveIdx + 1}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {problem.signalChips.map((sig) => {
                              const active = activeStep.signals.includes(sig);
                              return (
                                <button
                                  key={sig}
                                  type="button"
                                  onClick={() => handleToggleSignal(sig)}
                                  className={`min-h-[32px] min-w-[42px] rounded-md border px-2 font-mono text-xs font-semibold transition-colors ${
                                    active
                                      ? 'border-[#0F766E] bg-[#0F766E] text-white'
                                      : 'border-[#E6E2D8] bg-white text-[#334155] hover:border-[#0F766E]'
                                  }`}
                                >
                                  {sig}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Assembled Sequence Preview */}
                    <div className="rounded-xl border border-[#E6E2D8] bg-white divide-y divide-[#F1EDE4]">
                      <div className="flex items-center justify-between px-3 py-2 bg-[#FAF8F5] text-[11px] font-semibold text-[#475569]">
                        <span>Your Sequence ({steps.length} step{steps.length > 1 ? 's' : ''})</span>
                        <span>Tap a row to edit</span>
                      </div>
                      {steps.map((s, idx) => {
                        const isSelected = idx === safeActiveIdx;
                        return (
                          <div
                            key={s.id}
                            onClick={() => setActiveStepIdx(idx)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setActiveStepIdx(idx);
                              }
                            }}
                            className={`flex flex-wrap items-start gap-2 px-3 py-2.5 cursor-pointer transition-colors ${
                              isSelected ? 'bg-[#F0FDFA]' : 'hover:bg-[#FAF8F5]'
                            }`}
                          >
                            <span
                              className={`shrink-0 pt-0.5 font-mono text-xs font-bold ${
                                isSelected ? 'text-[#0F766E]' : 'text-[#64748B]'
                              }`}
                            >
                              t{idx + 1}:
                            </span>

                            <div className="min-w-0 flex-1 space-y-1">
                              {s.ops.length === 0 ? (
                                <span className="text-xs italic text-[#94A3B8]">
                                  Empty — select destination and source above
                                </span>
                              ) : (
                                <div className="flex flex-wrap gap-1.5">
                                  {s.ops.map((op, opIdx) => (
                                    <span
                                      key={`${op}-${opIdx}`}
                                      className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-2 py-0.5 font-mono text-xs font-medium text-[#1E293B]"
                                    >
                                      <span>{op}</span>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleRemoveOp(idx, opIdx);
                                        }}
                                        aria-label={`Remove ${op}`}
                                        className="rounded text-[#94A3B8] hover:text-[#E11D48]"
                                      >
                                        <X className="h-3 w-3" />
                                      </button>
                                    </span>
                                  ))}
                                </div>
                              )}

                              {problem.requiresSignals && s.signals.length > 0 && (
                                <p className="font-mono text-[11px] font-semibold text-[#0F766E]">
                                  Signals: {s.signals.join(', ')}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[' ← ', ', ', ' | ', '[PC]', '[MBR]', '[MAR]', '[Y]', '[Z]', 'Memory'].map(
                        (tok) => (
                          <button
                            key={tok}
                            type="button"
                            onClick={() => insertIntoFreeText(tok)}
                            className="rounded border border-[#E6E2D8] bg-[#FAF8F5] px-2 py-1 font-mono text-xs font-medium text-[#1E293B] hover:border-[#0F766E] hover:text-[#0F766E]"
                          >
                            {tok.trim() === '' ? tok : tok.trim()}
                          </button>
                        )
                      )}
                      {problem.requiresSignals &&
                        problem.signalChips?.slice(0, 14).map((sig) => (
                          <button
                            key={sig}
                            type="button"
                            onClick={() => insertIntoFreeText(sig)}
                            className="rounded border border-[#CBD5E1] bg-white px-1.5 py-1 font-mono text-[11px] font-semibold text-[#0F766E] hover:bg-[#F0FDFA]"
                          >
                            {sig}
                          </button>
                        ))}
                    </div>

                    <textarea
                      ref={textareaRef}
                      rows={Math.max(6, problem.steps.length + 2)}
                      value={freeText}
                      onChange={(e) => handleFreeTextChange(e.target.value)}
                      spellCheck={false}
                      placeholder={
                        problem.requiresSignals
                          ? 't1: MAR ← [PC] | C4, C5\nt2: MBR ← Mem, Z ← [PC] + 1 | CR, C4, Cadd, C11'
                          : 't1: MAR ← [PC], Z ← [PC] + 1\nt2: MBR ← Memory, PC ← [Z]\nt3: IR ← [MBR]'
                      }
                      className="w-full rounded-xl border border-[#E6E2D8] bg-[#FAF8F5] p-3 font-mono text-xs leading-relaxed text-[#1E293B] focus:border-[#0F766E] focus:bg-white focus:outline-none sm:text-sm"
                    />
                    <p className="text-[11px] text-[#64748B]">
                      One time slot per line. Separate parallel ops with commas.{' '}
                      {problem.requiresSignals
                        ? 'Add active signals after "|" (e.g., t1: MAR ← [PC] | C4, C5).'
                        : 'Both ← and <- arrows are accepted.'}
                    </p>
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCheckAnswer}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Check Answer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#0F766E] hover:text-[#0F766E] sm:text-sm"
                  >
                    <Lightbulb className="h-4 w-4" />
                    <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowModel((v) => !v);
                      setHighlightedModelStep(null);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#0F766E] hover:text-[#0F766E] sm:text-sm"
                  >
                    {showModel ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                    <span>{showModel ? 'Hide Solution' : 'Model Answer'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#E11D48] hover:text-[#E11D48] sm:text-sm"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Hint box */}
                {showHint && (
                  <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-xs leading-relaxed text-[#78350F]">
                    <span className="font-bold">Hint: </span>
                    {problem.hint}
                  </div>
                )}
              </div>

              {/* XL side-by-side reference diagram */}
              <div className="hidden xl:block sticky top-18">
                <MicroOpsDiagram
                  model={problem.model}
                  activeSignals={diagramSignals}
                />
              </div>
            </div>
          </div>

          {/* Grading Result Card */}
          {gradingResult && (
            <div
              ref={resultRef}
              className="rounded-xl border border-[#E6E2D8] bg-white p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EDE4] pb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#1E293B] sm:text-base">
                    Grading Breakdown
                  </h3>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {gradingResult.summaryNote}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
                    <span className="text-[#059669]">✓ {gradingResult.correctSteps}</span>
                    <span className="text-[#B45309]">~ {gradingResult.partialSteps}</span>
                    <span className="text-[#E11D48]">✗ {gradingResult.wrongSteps}</span>
                  </div>
                  <div
                    className={`rounded-lg px-3 py-1.5 font-mono text-base font-bold tabular-nums ${
                      gradingResult.isPerfect
                        ? 'bg-[#ECFDF5] text-[#059669]'
                        : gradingResult.scorePercent >= 50
                        ? 'bg-[#FFFBEB] text-[#B45309]'
                        : 'bg-[#FFF1F2] text-[#E11D48]'
                    }`}
                  >
                    {gradingResult.scorePercent}%
                  </div>
                </div>
              </div>

              {/* Per-step feedback cards */}
              <div className="space-y-2.5">
                {gradingResult.stepResults.map((res) => {
                  const isOk = res.status === 'correct';
                  const isPartial = res.status === 'partial';
                  const borderBg = isOk
                    ? 'border-[#A7F3D0] bg-[#ECFDF5]'
                    : isPartial
                    ? 'border-[#FDE68A] bg-[#FFFBEB]'
                    : 'border-[#FECDD3] bg-[#FFF1F2]';
                  const iconColor = isOk
                    ? 'text-[#059669]'
                    : isPartial
                    ? 'text-[#B45309]'
                    : 'text-[#E11D48]';

                  return (
                    <div
                      key={`${res.label}-${res.stepIndex}`}
                      className={`rounded-lg border p-3 ${borderBg}`}
                    >
                      <div className="flex items-start gap-2.5">
                        {isOk ? (
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                        ) : isPartial ? (
                          <AlertTriangle className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                        ) : (
                          <XCircle className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                        )}

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className={`font-mono text-xs font-bold ${iconColor}`}>
                              {res.label}:
                            </span>
                            <span className="font-mono text-xs font-semibold text-[#1E293B]">
                              {res.userOps.join(', ') || '(empty)'}
                            </span>
                            {problem.requiresSignals && res.userSignals.length > 0 && (
                              <span className="font-mono text-[11px] font-semibold text-[#475569]">
                                | {res.userSignals.join(', ')}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-[#334155] leading-snug">
                            {res.message}
                          </p>

                          {/* Rule violations */}
                          {res.ruleViolations.length > 0 && (
                            <div className="space-y-1 pt-0.5">
                              {res.ruleViolations.map((v, vIdx) => (
                                <div
                                  key={`${v.code}-${vIdx}`}
                                  className="rounded border border-[#FECDD3] bg-white/80 px-2.5 py-1.5 text-[11.5px] text-[#881337]"
                                >
                                  <span className="font-bold">{v.title}: </span>
                                  <span>{v.detail}</span>
                                  <p className="mt-0.5 font-medium text-[#0F766E]">
                                    Fix: {v.fix}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Missing / extra diff */}
                          {!isOk && (res.expectedOps.length > 0 || res.missingSignals.length > 0 || res.extraSignals.length > 0) && (
                            <div className="flex flex-col gap-0.5 text-[11.5px] text-[#334155]">
                              {res.expectedOps.length > 0 && (
                                <p>
                                  <span className="font-semibold">Expected: </span>
                                  <span className="font-mono font-semibold text-[#0F766E]">
                                    {res.expectedOps.join(', ')}
                                  </span>
                                  {problem.requiresSignals && res.expectedSignals.length > 0 && (
                                    <span className="font-mono text-[#475569]">
                                      {' '}
                                      | {res.expectedSignals.join(', ')}
                                    </span>
                                  )}
                                </p>
                              )}
                              {res.missingSignals.length > 0 && (
                                <p className="text-[#B45309]">
                                  Missing signals:{' '}
                                  <span className="font-mono font-semibold">
                                    {res.missingSignals.join(', ')}
                                  </span>
                                </p>
                              )}
                              {res.extraSignals.length > 0 && (
                                <p className="text-[#E11D48]">
                                  Extra signals:{' '}
                                  <span className="font-mono font-semibold">
                                    {res.extraSignals.join(', ')}
                                  </span>
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Missing steps */}
              {gradingResult.missingSteps.length > 0 && (
                <div className="rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] p-3">
                  <p className="mb-1.5 text-xs font-bold text-[#1E293B]">
                    Missing Remaining Step(s)
                  </p>
                  <div className="space-y-1">
                    {gradingResult.missingSteps.map((m) => (
                      <p key={m.stepNumber} className="font-mono text-xs text-[#475569]">
                        <span className="font-bold text-[#0F766E]">
                          t{m.stepNumber}:
                        </span>{' '}
                        {m.ops.join(', ')}
                        {problem.requiresSignals && m.signals?.length
                          ? ` | ${m.signals.join(', ')}`
                          : ''}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Model Answer Card */}
          {showModel && (
            <div className="rounded-xl border border-[#0F766E]/30 bg-[#F0FDFA] p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0F766E] sm:text-base">
                  Model Answer — {problem.title}
                </h3>
                {problem.model === 'bus-ctrl' && (
                  <span className="text-[11px] font-medium text-[#115E59]">
                    Click any row to highlight gates on the CPU diagram
                  </span>
                )}
              </div>

              <div className="overflow-x-auto rounded-lg border border-[#99F6E4] bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#CCFBF1] bg-[#F0FDFA] text-[#115E59]">
                    <tr>
                      <th className="px-3 py-2 font-semibold w-12">Step</th>
                      <th className="px-3 py-2 font-semibold">Micro-operations</th>
                      {problem.requiresSignals && (
                        <th className="px-3 py-2 font-semibold">Active Signals</th>
                      )}
                      <th className="px-3 py-2 font-semibold hidden sm:table-cell">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EDE4]">
                    {problem.steps.map((step, idx) => {
                      const activeRow = highlightedModelStep === idx;
                      return (
                        <tr
                          key={idx}
                          onClick={() =>
                            problem.model === 'bus-ctrl'
                              ? setHighlightedModelStep(activeRow ? null : idx)
                              : undefined
                          }
                          className={`${
                            problem.model === 'bus-ctrl' ? 'cursor-pointer hover:bg-[#F0FDFA]' : ''
                          } ${activeRow ? 'bg-[#CCFBF1]/60' : ''}`}
                        >
                          <td className="px-3 py-2.5 font-mono font-bold text-[#0F766E]">
                            t{idx + 1}
                          </td>
                          <td className="px-3 py-2.5 font-mono font-semibold text-[#1E293B]">
                            {step.ops.join(', ')}
                          </td>
                          {problem.requiresSignals && (
                            <td className="px-3 py-2.5 font-mono font-semibold text-[#B45309]">
                              {(step.signals ?? []).join(', ')}
                            </td>
                          )}
                          <td className="px-3 py-2.5 text-[#475569] hidden sm:table-cell">
                            {step.note}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Desktop Prev / Next navigation footer */}
          <div className="hidden lg:flex items-center justify-between">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIdxInFilter <= 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#0F766E] hover:text-[#0F766E] disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous Problem</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={currentIdxInFilter >= filteredProblems.length - 1}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#0F766E] hover:text-[#0F766E] disabled:opacity-40"
            >
              <span>Next Problem</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
