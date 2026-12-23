export type QuestionType = 'mcq' | 'tf' | 'match' | 'fill';

export interface BaseQuestion {
  id: string;
  lectureId: string;
  type: QuestionType;
  topic: string;
  explanation: string;
  slideRef?: string;
  diagramId?: string;
  diagramCaption?: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  prompt: string;
  codeBlock?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface TfQuestion extends BaseQuestion {
  type: 'tf';
  statement: string;
  answer: boolean;
  /** Exact substring inside `statement` that is wrong (required when answer === false) */
  wrongSegment?: string;
  /** Concise replacement text that makes `statement` 100% true (required when answer === false) */
  correction?: string;
  /** Two plausible distractor replacements for an interactive correction check */
  distractorCorrections?: [string, string];
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
  /** Optional source lecture id for cross-curriculum matching questions */
  sourceLectureId?: string;
}

export interface MatchQuestion extends BaseQuestion {
  type: 'match';
  prompt: string;
  pairs: MatchPair[];
}

export interface FillQuestion extends BaseQuestion {
  type: 'fill';
  /** Sentence containing the exact blank marker `_____` */
  sentence: string;
  options: string[];
  correctOption: string;
}

export type Question = McqQuestion | TfQuestion | MatchQuestion | FillQuestion;

export interface LectureMeta {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  chapters: string;
  questions: Question[];
}

export interface CheatSheetTable {
  id: string;
  title: string;
  headers: string[];
  rows: string[][];
}

export interface CheatSheetSection {
  lectureId: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  formulas: { label: string; expression: string; note: string }[];
  tables: CheatSheetTable[];
  traps: { trap: string; fact: string }[];
}

export interface AnswerRecord {
  selectedMcqIndex?: number;
  selectedTf?: boolean;
  /** Optional follow-up correction pick when a student answers False on a T/F item */
  selectedCorrection?: string;
  /** Maps left pair id -> selected right pair id */
  matchSelections?: Record<string, string>;
  selectedFill?: string;
  isCorrect: boolean;
  attempts: number;
  updatedAt: number;
}

export type ExamMode = 'final' | string; // 'final', 'model-1'..'model-5', or legacy lectureId

export interface ExamAttempt {
  id: string;
  mode: ExamMode;
  title: string;
  startedAt: number;
  submittedAt: number;
  durationSec: number;
  questionIds: string[];
  /** Snapshot of generated exam questions (preserves cross-curriculum matching & expanded fill banks) */
  customQuestions?: Question[];
  answers: Record<string, AnswerRecord>;
  score: number;
  total: number;
  accuracy: number;
}

export type ActiveTab = 'practice' | 'exams' | 'cheatsheet' | 'microops';
export type StatusFilter = 'all' | 'unanswered' | 'wrong' | 'bookmarked';
export type TypeFilter = 'all' | QuestionType;
