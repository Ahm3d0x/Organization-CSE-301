import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { MICRO_OPS_PROBLEMS } from '../data/microOpsProblems';
import {
  checkStepRules,
  formatStepsToFreeText,
  gradeMicroOpsSequence,
  normalizeOp,
  parseFreeTextToSteps,
} from './microOpsEngine';
import type { UserStepInput } from '../types/microOps';

function toUserSteps(problemId: string): UserStepInput[] {
  const problem = MICRO_OPS_PROBLEMS.find((p) => p.id === problemId);
  assert.ok(problem, `Problem ${problemId} should exist`);
  return problem.steps.map((s, idx) => ({
    id: `s-${idx}`,
    ops: [...s.ops],
    signals: [...(s.signals ?? [])],
  }));
}

describe('microOpsEngine — canonical problem bank verification', () => {
  it('contains all 16 problems and every canonical answer passes rules with 100%', () => {
    assert.equal(MICRO_OPS_PROBLEMS.length, 16);

    for (const problem of MICRO_OPS_PROBLEMS) {
      const steps = toUserSteps(problem.id);
      const result = gradeMicroOpsSequence(problem, steps);
      assert.equal(
        result.hasAnyRuleViolation,
        false,
        `Problem ${problem.id} canonical answer has rule violation: ${JSON.stringify(
          result.stepResults.flatMap((r) => r.ruleViolations)
        )}`
      );
      assert.equal(
        result.scorePercent,
        100,
        `Problem ${problem.id} expected 100%, got ${result.scorePercent}%: ${result.summaryNote}`
      );
      assert.equal(result.isPerfect, true, `Problem ${problem.id} should be isPerfect`);
      assert.equal(result.missingSteps.length, 0);
    }
  });
});

describe('microOpsEngine — normalization & aliases', () => {
  it('treats ASCII arrows, aliases, outer LHS brackets, and commutative ALU ops as equal', () => {
    assert.equal(normalizeOp('MAR <- [PC]'), normalizeOp('MAR ← [PC]'));
    assert.equal(normalizeOp('[PC] ← [Z]'), normalizeOp('PC ← [Z]'));
    assert.equal(normalizeOp('MBR <- Memory'), normalizeOp('MBR ← Mem'));
    assert.equal(normalizeOp('MAR <- [IR-Address]'), normalizeOp('MAR ← [IR-Add]'));
    assert.equal(normalizeOp('Z <- [Y] + [MBR]'), normalizeOp('Z ← [MBR] + [Y]'));
    assert.equal(normalizeOp('Z <- [Y] XOR [MBR]'), normalizeOp('Z ← [MBR] xor [Y]'));
    assert.equal(normalizeOp('t1: ACC <- [Z]'), normalizeOp('AC ← [Z]'));
    assert.equal(normalizeOp('MAR <- SAVE ADDRESS'), normalizeOp('MAR ← SAVE-ADDRESS'));
    assert.equal(normalizeOp('Z <- [SP]-1'), normalizeOp('Z ← [SP] - 1'));
  });
});

describe('microOpsEngine — hardware rule detection', () => {
  it('detects single internal CPU bus conflicts', () => {
    const violations = checkStepRules(
      ['MAR ← [PC]', 'IR ← [MBR]'],
      [],
      new Set(['MAR']),
      'bus-gpr'
    );
    assert.ok(violations.some((v) => v.code === 'bus-conflict'));
  });

  it('allows single internal bus broadcast from the SAME source', () => {
    const violations = checkStepRules(
      ['MAR ← [PC]', 'Z ← [PC] + 1'],
      [],
      new Set(),
      'bus-gpr'
    );
    assert.equal(violations.length, 0);
  });

  it('detects read/write conflict in the same step', () => {
    const violations = checkStepRules(
      ['MBR ← Mem', 'IR ← [MBR]'],
      [],
      new Set(['MAR']),
      'bus-gpr'
    );
    assert.ok(violations.some((v) => v.code === 'rw-conflict'));
  });

  it('detects ALU resource conflict', () => {
    const violations = checkStepRules(
      ['Z ← [PC] + 1', 'AC ← [Y] + [PC]'],
      [],
      new Set(),
      'bus-gpr'
    );
    assert.ok(violations.some((v) => v.code === 'alu-conflict'));
  });

  it('detects multiple Memory transfers conflict', () => {
    const violations = checkStepRules(
      ['MBR ← Memory', 'Memory ← [MBR]'],
      [],
      new Set(['MAR']),
      'bus-gpr'
    );
    assert.ok(violations.some((v) => v.code === 'mem-conflict'));
  });

  it('detects control-signal output gate bus conflict', () => {
    const violations = checkStepRules(
      ['PC ← [Z]'],
      ['C4', 'C7', 'C3'],
      new Set(),
      'bus-ctrl'
    );
    assert.ok(violations.some((v) => v.code === 'signal-bus-conflict'));
  });

  it('detects Memory access before MAR is loaded', () => {
    const violations = checkStepRules(
      ['MBR ← Memory'],
      [],
      new Set(),
      'bus-gpr'
    );
    assert.ok(violations.some((v) => v.code === 'sequence-order'));
  });
});

describe('microOpsEngine — partial credit & split steps', () => {
  it('awards partial credit when 2 of 3 steps are correct and 1 is wrong', () => {
    const problem = MICRO_OPS_PROBLEMS.find((p) => p.id === 'tut9-q3-fetch')!;
    const steps: UserStepInput[] = [
      { id: '1', ops: ['MAR ← [PC]', 'Z ← [PC] + 1'], signals: [] },
      { id: '2', ops: ['MBR ← Memory', 'PC ← [Z]'], signals: [] },
      { id: '3', ops: ['AC ← [MBR]'], signals: [] }, // wrong dest
    ];
    const result = gradeMicroOpsSequence(problem, steps);
    assert.equal(result.correctSteps, 2);
    assert.equal(result.wrongSteps, 1);
    assert.ok(result.scorePercent >= 60 && result.scorePercent < 100);
    assert.equal(result.stepResults[2].status, 'wrong');
  });

  it('recognizes a valid split of a parallel reference step without cascading failure', () => {
    const problem = MICRO_OPS_PROBLEMS.find((p) => p.id === 'tut9-q3-fetch')!;
    const steps: UserStepInput[] = [
      { id: '1', ops: ['MAR ← [PC]'], signals: [] },
      { id: '2', ops: ['Z ← [PC] + 1'], signals: [] },
      { id: '3', ops: ['MBR ← Memory', 'PC ← [Z]'], signals: [] },
      { id: '4', ops: ['IR ← [MBR]'], signals: [] },
    ];
    const result = gradeMicroOpsSequence(problem, steps);
    assert.equal(result.hasAnyRuleViolation, false);
    assert.equal(result.wrongSteps, 0);
    assert.equal(result.correctSteps, 2);
    assert.equal(result.partialSteps, 2);
    assert.equal(result.stepResults[0].isSplitStep, true);
    assert.equal(result.stepResults[1].isSplitStep, true);
    assert.equal(result.missingSteps.length, 0);
  });

  it('gives partial credit when ops are right but one control signal is missing', () => {
    const problem = MICRO_OPS_PROBLEMS.find((p) => p.id === 'ext-indirect-ctrl')!;
    const steps: UserStepInput[] = [
      { id: '1', ops: ['MAR ← [IR-Add]'], signals: ['C1'] }, // missing C5
      { id: '2', ops: ['MBR ← Mem'], signals: ['CR'] },
      { id: '3', ops: ['IR-Add ← [MBR]'], signals: ['C7', 'C2'] },
    ];
    const result = gradeMicroOpsSequence(problem, steps);
    assert.equal(result.stepResults[0].status, 'partial');
    assert.deepEqual(result.stepResults[0].missingSignals, ['C5']);
    assert.equal(result.stepResults[1].status, 'correct');
    assert.equal(result.stepResults[2].status, 'correct');
  });
});

describe('microOpsEngine — free text round-trip', () => {
  it('formats and parses steps with control signals cleanly', () => {
    const original: UserStepInput[] = [
      { id: 'a', ops: ['MAR ← [PC]', 'Z ← [PC] + 1'], signals: ['C4', 'C5', 'C11', 'Cadd'] },
      { id: 'b', ops: ['MBR ← Mem'], signals: ['CR'] },
    ];
    const text = formatStepsToFreeText(original);
    const parsed = parseFreeTextToSteps(text);
    assert.equal(parsed.length, 2);
    assert.deepEqual(parsed[0].ops, ['MAR ← [PC]', 'Z ← [PC] + 1']);
    assert.deepEqual(parsed[0].signals, ['C4', 'C5', 'C11', 'Cadd']);
    assert.deepEqual(parsed[1].ops, ['MBR ← Mem']);
    assert.deepEqual(parsed[1].signals, ['CR']);
  });
});
