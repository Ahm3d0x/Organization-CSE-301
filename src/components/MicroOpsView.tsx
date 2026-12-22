import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Network,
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

const FILTER_OPTIONS: { id: FilterId; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All (16)', shortLabel: 'All' },
  { id: 'tut9', label: 'Tut #9 (6)', shortLabel: 'Tut #9' },
  { id: 'ext', label: 'External (4)', shortLabel: 'Ext' },
  { id: 'extra', label: 'Extra (6)', shortLabel: 'Extra' },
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

function shortChipLabel(tok: string): string {
  return tok
    .replace('IR-Address', 'IR-Add')
    .replace('Memory', 'Mem');
}

export function MicroOpsView({ progress, onRecordResult }: MicroOpsViewProps) {
  const [filter, setFilter] = useState<FilterId>('all');
  const [selectedId, setSelectedId] = useState<string>(MICRO_OPS_PROBLEMS[0].id);
  const [mode, setMode] = useState<EditorMode>('builder');
  const [drafts, setDrafts] = useState<Record<string, UserStepInput[]>>({});
  const [freeTextDrafts, setFreeTextDrafts] = useState<Record<string, string>>({});
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Source FIRST -> Destination SECOND, both start UNSELECTED and auto-reset after adding
  const [pickedSrc, setPickedSrc] = useState<string>('');
  const [pickedDest, setPickedDest] = useState<string>('');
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
    () => MICRO_OPS_PROBLEMS.filter((p) => progress[p.id]?.isPerfect).length,
    [progress]
  );

  // Split signals neatly into Bus Gates (C1..C12) and Mem/ALU (CR, CW, Cadd...)
  const busSignals = useMemo(
    () => (problem.signalChips ?? []).filter((s) => /^C\d+$/.test(s)),
    [problem.signalChips]
  );
  const fnSignals = useMemo(
    () => (problem.signalChips ?? []).filter((s) => !/^C\d+$/.test(s)),
    [problem.signalChips]
  );

  const diagramSignals = useMemo(() => {
    if (problem.model !== 'bus-ctrl') return [];
    if (showModel && highlightedModelStep !== null) {
      return problem.steps[highlightedModelStep]?.signals ?? [];
    }
    return activeStep?.signals ?? [];
  }, [problem, showModel, highlightedModelStep, activeStep]);

  const setStepsForCurrent = (nextSteps: UserStepInput[]) => {
    const normalized = nextSteps.length > 0 ? nextSteps : [makeBlankStep('empty')];
    setDrafts((prev) => ({ ...prev, [problem.id]: normalized }));
    setFreeTextDrafts((prev) => ({
      ...prev,
      [problem.id]: formatStepsToFreeText(normalized),
    }));
  };

  const resetBuilderSelection = () => {
    setPickedSrc('');
    setPickedDest('');
    setCustomSrc('');
  };

  const selectProblem = (nextProblem: MicroOpsProblem) => {
    setSelectedId(nextProblem.id);
    setActiveStepIdx(0);
    resetBuilderSelection();
    setShowHint(false);
    setShowModel(false);
    setHighlightedModelStep(null);
    setShowDiagramMobile(false);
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

  const commitOp = (destVal: string, srcVal: string) => {
    const cleanDest = destVal.trim();
    const cleanSrc = srcVal.trim();
    if (!cleanDest || !cleanSrc) return;
    const newOp = buildOpString(cleanDest, cleanSrc);
    const next = steps.map((s, i) =>
      i === safeActiveIdx ? { ...s, ops: [...s.ops, newOp] } : s
    );
    setStepsForCurrent(next);
    // Clear BOTH source and destination after every add
    resetBuilderSelection();
    setHighlightedModelStep(null);
  };

  const effectiveSrc = customSrc.trim() || pickedSrc;

  const handlePickSource = (src: string) => {
    if (pickedSrc === src && !customSrc.trim()) {
      setPickedSrc('');
      return;
    }
    setCustomSrc('');
    if (pickedDest) {
      commitOp(pickedDest, src);
    } else {
      setPickedSrc(src);
    }
  };

  const handlePickDest = (dest: string) => {
    if (effectiveSrc) {
      commitOp(dest, effectiveSrc);
      return;
    }
    setPickedDest((prev) => (prev === dest ? '' : dest));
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
    resetBuilderSelection();
  };

  const handleDeleteStep = (stepIdx: number) => {
    if (steps.length <= 1) {
      setStepsForCurrent([makeBlankStep('reset')]);
      setActiveStepIdx(0);
      resetBuilderSelection();
      return;
    }
    const next = steps.filter((_, i) => i !== stepIdx);
    setStepsForCurrent(next);
    setActiveStepIdx((prev) => Math.max(0, Math.min(prev, next.length - 1)));
    resetBuilderSelection();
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
      handleFreeTextChange(
        `${current}${current.endsWith(' ') || !current ? '' : ' '}${token}`
      );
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
    const stepsToGrade = mode === 'text' ? parseFreeTextToSteps(freeText) : steps;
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
    resetBuilderSelection();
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
    <div className="mx-auto max-w-6xl px-2.5 py-2.5 sm:px-6 sm:py-5">
      {/* Compact single-row filter bar + solved counter (no bloated intro banner) */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto no-scrollbar">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleFilterChange(opt.id)}
                className={`min-h-[30px] rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 sm:px-3 sm:text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                  active
                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                    : 'border-[#E6E2D8] bg-white text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E]'
                }`}
              >
                <span className="sm:hidden">{opt.shortLabel}</span>
                <span className="hidden sm:inline">{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="shrink-0 rounded-md border border-[#E6E2D8] bg-white px-2 py-1 text-[11px] font-semibold text-[#1E293B] tabular-nums sm:px-2.5 sm:text-xs">
          <span className="text-[#0F766E]">{solvedCount}</span>/{MICRO_OPS_PROBLEMS.length}
        </div>
      </div>

      {/* Compact mobile problem selector */}
      <div className="mb-2.5 flex items-center gap-1.5 lg:hidden">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIdxInFilter <= 0}
          aria-label="Previous problem"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6E2D8] bg-white text-[#1E293B] disabled:opacity-35"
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
          className="h-9 min-w-0 flex-1 rounded-lg border border-[#E6E2D8] bg-white px-2.5 text-xs font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none"
        >
          {filteredProblems.map((p) => {
            const rec = progress[p.id];
            const mark = rec?.isPerfect ? '✓ ' : rec ? `${rec.bestScore}% · ` : '';
            return (
              <option key={p.id} value={p.id}>
                {mark}
                {p.title}
              </option>
            );
          })}
        </select>
        <button
          type="button"
          onClick={goNext}
          disabled={currentIdxInFilter >= filteredProblems.length - 1}
          aria-label="Next problem"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6E2D8] bg-white text-[#1E293B] disabled:opacity-35"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Main layout: sidebar on lg+, full workspace */}
      <div className="grid gap-3 lg:grid-cols-[250px_1fr] lg:items-start lg:gap-4">
        {/* Desktop problem sidebar */}
        <aside className="hidden lg:block sticky top-18 rounded-xl border border-[#E6E2D8] bg-white overflow-hidden">
          <div className="border-b border-[#E6E2D8] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#475569]">
            Problems ({filteredProblems.length})
          </div>
          <div className="max-h-[calc(100vh-140px)] overflow-y-auto divide-y divide-[#F1EDE4]">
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
        <section className="min-w-0 space-y-3">
          <div className="rounded-xl border border-[#E6E2D8] bg-white p-3 sm:p-4">
            {/* Compact problem header */}
            <div className="flex items-start justify-between gap-2 border-b border-[#F1EDE4] pb-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-1.5 text-[10.5px] font-semibold text-[#64748B] sm:text-[11px]">
                  <span className="text-[#0F766E]">{problem.sourceLabel}</span>
                  <span>· {problem.steps.length} steps</span>
                  {problem.requiresSignals && (
                    <span className="text-[#B45309]">· + Signals</span>
                  )}
                </div>
                <h2 className="mt-0.5 font-mono text-sm font-bold text-[#1E293B] sm:text-base">
                  {problem.title}
                </h2>
              </div>

              {problemProgress && (
                <span
                  className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                    problemProgress.isPerfect
                      ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]'
                      : 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]'
                  }`}
                >
                  {problemProgress.bestScore}%
                </span>
              )}
            </div>

            <p className="mt-2 text-xs leading-snug text-[#475569] sm:text-[13px] sm:leading-relaxed">
              {problem.prompt}
            </p>

            {/* Editor + side-by-side diagram on xl */}
            <div className="mt-3 grid gap-3 xl:grid-cols-[1fr_245px] xl:items-start xl:gap-4">
              <div className="min-w-0 space-y-2.5">
                {/* Mode toggle + compact Diagram toggle on < xl */}
                <div className="flex items-center justify-between gap-2">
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
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors sm:px-3 ${
                        mode === 'builder'
                          ? 'bg-white text-[#0F766E] shadow-xs'
                          : 'text-[#475569] hover:text-[#1E293B]'
                      }`}
                    >
                      Builder
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'text'}
                      onClick={() => handleModeSwitch('text')}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors sm:px-3 ${
                        mode === 'text'
                          ? 'bg-white text-[#0F766E] shadow-xs'
                          : 'text-[#475569] hover:text-[#1E293B]'
                      }`}
                    >
                      Free Text
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowDiagramMobile((v) => !v)}
                    className={`inline-flex xl:hidden items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      showDiagramMobile
                        ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                        : 'border-[#E6E2D8] bg-white text-[#475569]'
                    }`}
                  >
                    <Network className="h-3.5 w-3.5" />
                    <span>{showDiagramMobile ? 'Hide Diagram' : 'Diagram'}</span>
                  </button>
                </div>

                {/* Collapsible mobile diagram */}
                {showDiagramMobile && (
                  <div className="xl:hidden">
                    <MicroOpsDiagram
                      model={problem.model}
                      activeSignals={diagramSignals}
                      compact
                    />
                  </div>
                )}

                {mode === 'builder' ? (
                  <div className="space-y-2.5">
                    {/* Time-slot selector row */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                      {steps.map((s, idx) => {
                        const isActive = idx === safeActiveIdx;
                        const filled = s.ops.length > 0 || s.signals.length > 0;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setActiveStepIdx(idx);
                              resetBuilderSelection();
                            }}
                            className={`min-h-[32px] shrink-0 rounded-md border px-2.5 font-mono text-xs font-semibold transition-colors ${
                              isActive
                                ? 'border-[#0F766E] bg-[#0F766E] text-white'
                                : filled
                                ? 'border-[#CBD5E1] bg-white text-[#1E293B]'
                                : 'border-dashed border-[#CBD5E1] bg-[#FAF8F5] text-[#64748B]'
                            }`}
                          >
                            t{idx + 1}
                            {s.ops.length > 0 && (
                              <span className="ml-1 opacity-75">·{s.ops.length}</span>
                            )}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={handleAddStep}
                        className="inline-flex min-h-[32px] shrink-0 items-center gap-0.5 rounded-md border border-dashed border-[#0F766E] bg-[#F0FDFA] px-2.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Step</span>
                      </button>
                    </div>

                    {/* Active step composer: SOURCE FIRST -> DESTINATION SECOND -> AUTO RESET */}
                    <div className="rounded-xl border border-[#E6E2D8] bg-[#FAF8F5] p-2.5 sm:p-3 space-y-2.5">
                      {/* Composer header + live pending selection preview */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="shrink-0 font-mono text-xs font-bold text-[#0F766E]">
                            t{safeActiveIdx + 1}:
                          </span>
                          <span className="truncate font-mono text-xs font-semibold text-[#334155]">
                            {pickedDest || effectiveSrc ? (
                              <>
                                <span
                                  className={
                                    pickedDest ? 'text-[#0F766E]' : 'text-[#94A3B8]'
                                  }
                                >
                                  {pickedDest ? shortChipLabel(pickedDest) : 'Dest?'}
                                </span>
                                <span className="mx-1 text-[#64748B]">←</span>
                                <span
                                  className={
                                    effectiveSrc ? 'text-[#0F766E]' : 'text-[#94A3B8]'
                                  }
                                >
                                  {effectiveSrc ? shortChipLabel(effectiveSrc) : 'Source?'}
                                </span>
                              </>
                            ) : (
                              <span className="font-sans font-normal text-[#64748B]">
                                Pick source, then destination
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveStep(safeActiveIdx, -1)}
                            disabled={safeActiveIdx === 0}
                            aria-label="Move step up"
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#E6E2D8] bg-white text-[#475569] disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveStep(safeActiveIdx, 1)}
                            disabled={safeActiveIdx >= steps.length - 1}
                            aria-label="Move step down"
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#E6E2D8] bg-white text-[#475569] disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStep(safeActiveIdx)}
                            aria-label="Remove step"
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#E6E2D8] bg-white text-[#E11D48] hover:bg-[#FFF1F2]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* 1. SOURCE grid */}
                      <div>
                        <div className="mb-1 flex items-center justify-between">
                          <p className="text-[11px] font-semibold text-[#475569]">
                            1. Source
                          </p>
                          {(pickedSrc || pickedDest || customSrc) && (
                            <button
                              type="button"
                              onClick={resetBuilderSelection}
                              className="text-[10.5px] font-semibold text-[#64748B] hover:text-[#0F766E]"
                            >
                              Clear pick
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                          {problem.srcChips.map((src) => {
                            const selected = pickedSrc === src && !customSrc.trim();
                            return (
                              <button
                                key={src}
                                type="button"
                                onClick={() => handlePickSource(src)}
                                className={`min-h-[34px] rounded-lg border px-2 font-mono text-xs font-semibold transition-colors truncate ${
                                  selected
                                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                                    : 'border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#0F766E]'
                                }`}
                              >
                                {shortChipLabel(src)}
                              </button>
                            );
                          })}
                        </div>

                        {/* Compact custom source row */}
                        <div className="mt-1.5 flex items-center gap-1.5">
                          <input
                            type="text"
                            value={customSrc}
                            onChange={(e) => {
                              setCustomSrc(e.target.value);
                              if (e.target.value.trim()) setPickedSrc('');
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && pickedDest && customSrc.trim()) {
                                e.preventDefault();
                                commitOp(pickedDest, customSrc);
                              }
                            }}
                            placeholder="Custom source (e.g. [Y] + [MBR])"
                            className="h-8 min-w-0 flex-1 rounded-lg border border-[#E6E2D8] bg-white px-2.5 font-mono text-[11.5px] text-[#1E293B] placeholder:font-sans placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:outline-none"
                          />
                          {pickedDest && effectiveSrc && (
                            <button
                              type="button"
                              onClick={() => commitOp(pickedDest, effectiveSrc)}
                              className="h-8 shrink-0 rounded-lg bg-[#0F766E] px-2.5 text-xs font-semibold text-white"
                            >
                              Add
                            </button>
                          )}
                        </div>
                      </div>

                      {/* 2. DESTINATION uniform grid */}
                      <div>
                        <p className="mb-1 text-[11px] font-semibold text-[#475569]">
                          2. Destination
                        </p>
                        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                          {problem.destChips.map((dest) => {
                            const selected = pickedDest === dest;
                            return (
                              <button
                                key={dest}
                                type="button"
                                onClick={() => handlePickDest(dest)}
                                className={`min-h-[34px] rounded-lg border px-1 font-mono text-[11.5px] font-semibold transition-colors truncate ${
                                  selected
                                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                                    : effectiveSrc
                                    ? 'border-[#0F766E]/45 bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]'
                                    : 'border-[#E6E2D8] bg-white text-[#1E293B] hover:border-[#0F766E]'
                                }`}
                              >
                                {shortChipLabel(dest)}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 3. Control Signals grouped neatly for bus-ctrl problems */}
                      {problem.requiresSignals && (
                        <div className="border-t border-[#E6E2D8] pt-2.5 space-y-1.5">
                          <p className="text-[11px] font-semibold text-[#475569]">
                            3. Control Signals (t{safeActiveIdx + 1})
                          </p>
                          <div className="grid grid-cols-6 gap-1">
                            {busSignals.map((sig) => {
                              const active = activeStep.signals.includes(sig);
                              return (
                                <button
                                  key={sig}
                                  type="button"
                                  onClick={() => handleToggleSignal(sig)}
                                  className={`min-h-[32px] rounded-md border font-mono text-[11.5px] font-semibold transition-colors ${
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
                          <div className="grid grid-cols-6 gap-1">
                            {fnSignals.map((sig) => {
                              const active = activeStep.signals.includes(sig);
                              return (
                                <button
                                  key={sig}
                                  type="button"
                                  onClick={() => handleToggleSignal(sig)}
                                  className={`min-h-[32px] rounded-md border font-mono text-[11px] font-semibold transition-colors ${
                                    active
                                      ? 'border-[#B45309] bg-[#B45309] text-white'
                                      : 'border-[#E6E2D8] bg-white text-[#334155] hover:border-[#B45309]'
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
                      {steps.map((s, idx) => {
                        const isSelected = idx === safeActiveIdx;
                        return (
                          <div
                            key={s.id}
                            onClick={() => {
                              setActiveStepIdx(idx);
                              resetBuilderSelection();
                            }}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setActiveStepIdx(idx);
                                resetBuilderSelection();
                              }
                            }}
                            className={`flex flex-wrap items-start gap-2 px-2.5 py-2 cursor-pointer transition-colors ${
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
                                <span className="text-[11.5px] italic text-[#94A3B8]">
                                  Empty
                                </span>
                              ) : (
                                <div className="flex flex-wrap gap-1.5">
                                  {s.ops.map((op, opIdx) => (
                                    <span
                                      key={`${op}-${opIdx}`}
                                      className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-2 py-0.5 font-mono text-[11.5px] font-medium text-[#1E293B]"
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
                                <p className="font-mono text-[10.5px] font-semibold text-[#0F766E]">
                                  {s.signals.join(', ')}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1">
                      {[' ← ', ', ', ' | ', '[PC]', '[MBR]', '[MAR]', '[Y]', '[Z]', 'Mem'].map(
                        (tok) => (
                          <button
                            key={tok}
                            type="button"
                            onClick={() => insertIntoFreeText(tok)}
                            className="rounded border border-[#E6E2D8] bg-[#FAF8F5] px-2 py-1 font-mono text-[11px] font-medium text-[#1E293B] hover:border-[#0F766E]"
                          >
                            {tok.trim()}
                          </button>
                        )
                      )}
                      {problem.requiresSignals &&
                        problem.signalChips?.slice(0, 14).map((sig) => (
                          <button
                            key={sig}
                            type="button"
                            onClick={() => insertIntoFreeText(sig)}
                            className="rounded border border-[#CBD5E1] bg-white px-1.5 py-1 font-mono text-[10.5px] font-semibold text-[#0F766E]"
                          >
                            {sig}
                          </button>
                        ))}
                    </div>

                    <textarea
                      ref={textareaRef}
                      rows={Math.max(5, problem.steps.length + 1)}
                      value={freeText}
                      onChange={(e) => handleFreeTextChange(e.target.value)}
                      spellCheck={false}
                      placeholder={
                        problem.requiresSignals
                          ? 't1: MAR ← [PC] | C4, C5\nt2: MBR ← Mem, Z ← [PC] + 1 | CR, C4, Cadd, C11'
                          : 't1: MAR ← [PC], Z ← [PC] + 1\nt2: MBR ← Memory, PC ← [Z]\nt3: IR ← [MBR]'
                      }
                      className="w-full rounded-xl border border-[#E6E2D8] bg-[#FAF8F5] p-2.5 font-mono text-xs leading-relaxed text-[#1E293B] focus:border-[#0F766E] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>
                )}

                {/* Action buttons — crisp 2x2 grid on mobile, inline row on sm+ */}
                <div className="grid grid-cols-2 gap-1.5 pt-0.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
                  <button
                    type="button"
                    onClick={handleCheckAnswer}
                    className="col-span-2 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#115E59] sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Check Answer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E]"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowModel((v) => !v);
                      setHighlightedModelStep(null);
                    }}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E]"
                  >
                    {showModel ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                    <span>{showModel ? 'Hide Solution' : 'Solution'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="col-span-2 inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-lg border border-[#E6E2D8] bg-white px-2.5 py-1 text-xs font-semibold text-[#475569] hover:border-[#E11D48] hover:text-[#E11D48] sm:col-span-1 sm:min-h-[36px]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Hint box */}
                {showHint && (
                  <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-xs leading-relaxed text-[#78350F]">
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
              className="rounded-xl border border-[#E6E2D8] bg-white p-3 sm:p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#F1EDE4] pb-2.5">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#1E293B]">
                    Grading Breakdown
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-[#475569]">
                    {gradingResult.summaryNote}
                  </p>
                </div>
                <div
                  className={`shrink-0 rounded-lg px-2.5 py-1 font-mono text-sm font-bold tabular-nums ${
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

              <div className="space-y-2">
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
                      className={`rounded-lg border p-2.5 ${borderBg}`}
                    >
                      <div className="flex items-start gap-2">
                        {isOk ? (
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                        ) : isPartial ? (
                          <AlertTriangle className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                        ) : (
                          <XCircle className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                        )}

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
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

                          <p className="text-[11.5px] text-[#334155] leading-snug">
                            {res.message}
                          </p>

                          {res.ruleViolations.length > 0 && (
                            <div className="space-y-1 pt-0.5">
                              {res.ruleViolations.map((v, vIdx) => (
                                <div
                                  key={`${v.code}-${vIdx}`}
                                  className="rounded border border-[#FECDD3] bg-white/85 px-2 py-1.5 text-[11px] text-[#881337]"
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

                          {!isOk &&
                            (res.expectedOps.length > 0 ||
                              res.missingSignals.length > 0 ||
                              res.extraSignals.length > 0) && (
                              <div className="space-y-0.5 text-[11px] text-[#334155]">
                                {res.expectedOps.length > 0 && (
                                  <p>
                                    <span className="font-semibold">Expected: </span>
                                    <span className="font-mono font-semibold text-[#0F766E]">
                                      {res.expectedOps.join(', ')}
                                    </span>
                                    {problem.requiresSignals &&
                                      res.expectedSignals.length > 0 && (
                                        <span className="font-mono text-[#475569]">
                                          {' '}
                                          | {res.expectedSignals.join(', ')}
                                        </span>
                                      )}
                                  </p>
                                )}
                                {res.missingSignals.length > 0 && (
                                  <p className="text-[#B45309]">
                                    Missing:{' '}
                                    <span className="font-mono font-semibold">
                                      {res.missingSignals.join(', ')}
                                    </span>
                                  </p>
                                )}
                                {res.extraSignals.length > 0 && (
                                  <p className="text-[#E11D48]">
                                    Extra:{' '}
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

              {gradingResult.missingSteps.length > 0 && (
                <div className="rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] p-2.5">
                  <p className="mb-1 text-xs font-bold text-[#1E293B]">
                    Missing Step(s)
                  </p>
                  <div className="space-y-0.5">
                    {gradingResult.missingSteps.map((m) => (
                      <p key={m.stepNumber} className="font-mono text-[11.5px] text-[#475569]">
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
            <div className="rounded-xl border border-[#0F766E]/30 bg-[#F0FDFA] p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0F766E]">
                  Model Answer
                </h3>
                {problem.model === 'bus-ctrl' && (
                  <span className="text-[11px] font-medium text-[#115E59]">
                    Tap a row to highlight gates
                  </span>
                )}
              </div>

              <div className="overflow-x-auto rounded-lg border border-[#99F6E4] bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#CCFBF1] bg-[#F0FDFA] text-[#115E59]">
                    <tr>
                      <th className="px-2.5 py-2 font-semibold w-10">Step</th>
                      <th className="px-2.5 py-2 font-semibold">Micro-operations</th>
                      {problem.requiresSignals && (
                        <th className="px-2.5 py-2 font-semibold">Signals</th>
                      )}
                      <th className="px-2.5 py-2 font-semibold hidden sm:table-cell">Note</th>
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
                            problem.model === 'bus-ctrl'
                              ? 'cursor-pointer hover:bg-[#F0FDFA]'
                              : ''
                          } ${activeRow ? 'bg-[#CCFBF1]/60' : ''}`}
                        >
                          <td className="px-2.5 py-2 font-mono font-bold text-[#0F766E]">
                            t{idx + 1}
                          </td>
                          <td className="px-2.5 py-2 font-mono font-semibold text-[#1E293B]">
                            {step.ops.join(', ')}
                          </td>
                          {problem.requiresSignals && (
                            <td className="px-2.5 py-2 font-mono font-semibold text-[#B45309]">
                              {(step.signals ?? []).join(', ')}
                            </td>
                          )}
                          <td className="px-2.5 py-2 text-[#475569] hidden sm:table-cell">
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
