export type CpuModelId = 'bus-gpr' | 'bus-ctrl';

export interface MicroOpStepSpec {
  /** e.g. "MAR ← [PC]" */
  ops: string[];
  /** Active control signals for bus-ctrl problems (e.g. ["C4", "C5"]) */
  signals?: string[];
  /** Concise note explaining why this step happens or why parallel ops are valid */
  note: string;
}

export interface MicroOpsProblem {
  id: string;
  model: CpuModelId;
  sourceLabel: string; // e.g. "Tutorial #9 · Q3(a)" | "External Problem" | "Extra Practice"
  category: 'Cycle' | 'Addressing' | 'Control' | 'Stack';
  title: string; // e.g. "ADD R0, (100)(R1)"
  subtitle: string; // e.g. "Post-indexed displacement addressing"
  prompt: string;
  requiresSignals: boolean;
  hint: string;
  steps: MicroOpStepSpec[];
  /** Extra quick-insert destination registers relevant to this problem */
  destChips: string[];
  /** Extra quick-insert source/expression options relevant to this problem */
  srcChips: string[];
  /** Control signals palette for bus-ctrl problems */
  signalChips?: string[];
}

export interface UserStepInput {
  id: string;
  ops: string[];
  signals: string[];
}

export interface RuleViolation {
  code: 'bus-conflict' | 'alu-conflict' | 'rw-conflict' | 'mem-conflict' | 'signal-bus-conflict' | 'sequence-order' | 'syntax';
  title: string;
  detail: string;
  fix: string;
}

export type StepGradeStatus = 'correct' | 'partial' | 'wrong';

export interface StepGradeResult {
  stepIndex: number;
  label: string;
  status: StepGradeStatus;
  userOps: string[];
  userSignals: string[];
  expectedOps: string[];
  expectedSignals: string[];
  expectedNote?: string;
  missingOps: string[];
  extraOps: string[];
  missingSignals: string[];
  extraSignals: string[];
  ruleViolations: RuleViolation[];
  message: string;
  /** True when user split a parallel reference step across adjacent legal steps */
  isSplitStep?: boolean;
}

export interface GradingResult {
  problemId: string;
  scorePercent: number;
  isPerfect: boolean;
  correctSteps: number;
  partialSteps: number;
  wrongSteps: number;
  totalExpectedSteps: number;
  stepResults: StepGradeResult[];
  missingSteps: { stepNumber: number; ops: string[]; signals?: string[]; note: string }[];
  summaryNote: string;
  hasAnyRuleViolation: boolean;
}

export interface MicroOpsProgressRecord {
  bestScore: number;
  isPerfect: boolean;
  attempts: number;
  updatedAt: number;
}
