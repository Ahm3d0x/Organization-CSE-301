import type {
  CpuModelId,
  GradingResult,
  MicroOpsProblem,
  RuleViolation,
  StepGradeResult,
  UserStepInput,
} from '../types/microOps';

export interface ParsedMicroOp {
  raw: string;
  valid: boolean;
  dest: string; // canonical LHS e.g. 'MAR', 'MEM', 'IR-ADD'
  srcRaw: string; // trimmed RHS
  srcCanonical: string; // canonical RHS for equality checks
  readRegs: string[]; // registers read on RHS
  busSources: string[]; // registers that drive the internal CPU bus
  isAluOp: boolean;
  aluOp?: '+' | '-' | 'NOT' | 'XOR' | 'AND' | 'OR';
  usesExternalMem: boolean;
  memDirection?: 'read' | 'write';
  canonicalKey: string; // e.g. "Z<=[MBR]+[Y]"
}

const OUTPUT_BUS_SIGNALS = new Set(['C1', 'C4', 'C7', 'C9', 'C12']);

const SIGNAL_CANONICAL_MAP: Record<string, string> = {
  C1: 'C1',
  C2: 'C2',
  C3: 'C3',
  C4: 'C4',
  C5: 'C5',
  C6: 'C6',
  C7: 'C7',
  C8: 'C8',
  C9: 'C9',
  C10: 'C10',
  C11: 'C11',
  C12: 'C12',
  CR: 'CR',
  CW: 'CW',
  CADD: 'Cadd',
  CXOR: 'Cxor',
  CNOT: 'Cnot',
  CSUB: 'Csub',
};

const KNOWN_REGS = new Set([
  'MAR',
  'MBR',
  'PC',
  'IR',
  'IR-ADD',
  'AC',
  'R0',
  'R1',
  'SP',
  'Y',
  'Z',
]);

export function canonicalizeSignal(sig: string): string {
  const cleaned = sig.trim().replace(/\s+/g, '');
  if (!cleaned) return '';
  const upper = cleaned.toUpperCase();
  return SIGNAL_CANONICAL_MAP[upper] ?? cleaned;
}

export function normalizeSignalList(signals: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const s of signals) {
    const canon = canonicalizeSignal(s);
    if (!canon) continue;
    const key = canon.toUpperCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(canon);
    }
  }
  return out;
}

export function canonicalizeToken(raw: string): string {
  let tok = raw.trim().replace(/\s+/g, ' ');
  const upper = tok.toUpperCase();

  if (
    upper === 'MEMORY' ||
    upper === 'MEM' ||
    upper === 'M' ||
    upper === 'MAIN MEMORY'
  ) {
    return 'MEM';
  }
  if (
    upper === 'IR-ADDRESS' ||
    upper === 'IR-ADD' ||
    upper === 'IR_ADDRESS' ||
    upper === 'IR_ADD' ||
    upper === 'IR.ADD' ||
    upper === 'IR.ADDRESS' ||
    upper === 'IRADDR' ||
    upper === 'IR ADD' ||
    upper === 'IR ADDRESS'
  ) {
    return 'IR-ADD';
  }
  if (upper === 'ACC' || upper === 'AC') {
    return 'AC';
  }
  if (
    upper === 'SAVE ADDRESS' ||
    upper === 'SAVE-ADDRESS' ||
    upper === 'SAVE_ADDRESS' ||
    upper === 'SAVEADDRESS' ||
    upper === 'SAVE ADDR' ||
    upper === 'SAVE-ADDR'
  ) {
    return 'SAVE-ADDRESS';
  }
  if (KNOWN_REGS.has(upper)) {
    return upper;
  }
  return upper;
}

function unwrapBrackets(tok: string): { name: string; bracketed: boolean } {
  const trimmed = tok.trim();
  const match = trimmed.match(/^\[(.+)\]$/);
  if (match) {
    return { name: canonicalizeToken(match[1]), bracketed: true };
  }
  return { name: canonicalizeToken(trimmed), bracketed: false };
}

function isNumericLiteral(tok: string): boolean {
  return /^#?-?\d+$/.test(tok.trim());
}

export function stripTimingPrefix(line: string): string {
  return line.replace(/^\s*[tT]\s*\d+\s*[:.)]\s*/, '').trim();
}

export function buildOpString(dest: string, src: string): string {
  return `${dest.trim()} ← ${src.trim()}`;
}

export function parseMicroOp(rawInput: string): ParsedMicroOp {
  const cleaned = stripTimingPrefix(rawInput).replace(/\s+/g, ' ').trim();
  const arrowMatch = cleaned.match(/^(.*?)\s*(?:←|<-|<=|:=|=)\s*(.+)$/);

  if (!arrowMatch) {
    return {
      raw: cleaned,
      valid: false,
      dest: '',
      srcRaw: '',
      srcCanonical: '',
      readRegs: [],
      busSources: [],
      isAluOp: false,
      usesExternalMem: false,
      canonicalKey: cleaned.toUpperCase(),
    };
  }

  const rawDest = arrowMatch[1].trim();
  const rawSrc = arrowMatch[2].trim();

  if (!rawDest || !rawSrc) {
    return {
      raw: cleaned,
      valid: false,
      dest: '',
      srcRaw: rawSrc,
      srcCanonical: '',
      readRegs: [],
      busSources: [],
      isAluOp: false,
      usesExternalMem: false,
      canonicalKey: cleaned.toUpperCase(),
    };
  }

  // Strip outer brackets on LHS (e.g. "[PC] ← [Z]" === "PC ← [Z]")
  const dest = unwrapBrackets(rawDest).name;

  // Normalize external memory write: "Mem ← [MBR]"
  const srcUnwrapped = unwrapBrackets(rawSrc);
  if (dest === 'MEM') {
    const readRegs = KNOWN_REGS.has(srcUnwrapped.name) ? [srcUnwrapped.name] : [];
    const srcCanon = `[${srcUnwrapped.name}]`;
    return {
      raw: cleaned,
      valid: true,
      dest: 'MEM',
      srcRaw: rawSrc,
      srcCanonical: srcCanon,
      readRegs,
      busSources: [], // External data bus, NOT internal CPU bus
      isAluOp: false,
      usesExternalMem: true,
      memDirection: 'write',
      canonicalKey: `MEM<=${srcCanon}`,
    };
  }

  // Normalize external memory read: "MBR ← Memory"
  if (srcUnwrapped.name === 'MEM') {
    return {
      raw: cleaned,
      valid: true,
      dest,
      srcRaw: rawSrc,
      srcCanonical: 'MEM',
      readRegs: [],
      busSources: [], // External data bus, NOT internal CPU bus
      isAluOp: false,
      usesExternalMem: true,
      memDirection: 'read',
      canonicalKey: `${dest}<=MEM`,
    };
  }

  // Check unary NOT / ~
  const notMatch = rawSrc.match(/^(?:NOT|~)\s+(.+)$/i);
  if (notMatch) {
    const opnd = unwrapBrackets(notMatch[1]).name;
    const isReg = KNOWN_REGS.has(opnd);
    const srcCanon = isReg ? `NOT [${opnd}]` : `NOT ${opnd}`;
    return {
      raw: cleaned,
      valid: true,
      dest,
      srcRaw: rawSrc,
      srcCanonical: srcCanon,
      readRegs: isReg ? [opnd] : [],
      busSources: isReg && opnd !== 'Y' ? [opnd] : [],
      isAluOp: true,
      aluOp: 'NOT',
      usesExternalMem: false,
      canonicalKey: `${dest}<=${srcCanon}`,
    };
  }

  // Check simple known register / SAVE-ADDRESS transfer BEFORE binary operator scan
  // so hyphens in "[IR-Address]", "[IR-Add]", or "SAVE-ADDRESS" never trigger subtraction.
  const isKnownSingleToken =
    KNOWN_REGS.has(srcUnwrapped.name) || srcUnwrapped.name === 'SAVE-ADDRESS';

  // Check binary ALU ops: XOR, AND, OR, +, -
  const binaryPatterns: { regex: RegExp; op: '+' | '-' | 'XOR' | 'AND' | 'OR'; commutative: boolean }[] = [
    { regex: /^(.+?)\s+(?:XOR|\^)\s+(.+)$/i, op: 'XOR', commutative: true },
    { regex: /^(.+?)\s*\^\s*(.+)$/, op: 'XOR', commutative: true },
    { regex: /^(.+?)\s+(?:AND|&)\s+(.+)$/i, op: 'AND', commutative: true },
    { regex: /^(.+?)\s+(?:OR|\|)\s+(.+)$/i, op: 'OR', commutative: true },
    { regex: /^(.+?)\s*\+\s*(.+)$/, op: '+', commutative: true },
    { regex: /^(\[[^\]]+\]|\S+)\s*-\s*(.+)$/, op: '-', commutative: false },
  ];

  if (!isKnownSingleToken) for (const pat of binaryPatterns) {
    const m = rawSrc.match(pat.regex);
    if (m) {
      const left = unwrapBrackets(m[1]).name;
      const right = unwrapBrackets(m[2]).name;
      const leftIsReg = KNOWN_REGS.has(left);
      const rightIsReg = KNOWN_REGS.has(right);

      const readRegs: string[] = [];
      if (leftIsReg) readRegs.push(left);
      if (rightIsReg && !readRegs.includes(right)) readRegs.push(right);

      // Y feeds the ALU directly (hardwired), not through the internal CPU bus.
      // Any other register operand must drive the internal CPU bus.
      const busSources: string[] = [];
      if (leftIsReg && left !== 'Y') busSources.push(left);
      if (rightIsReg && right !== 'Y' && !busSources.includes(right)) {
        busSources.push(right);
      }

      const fmtSide = (name: string, isReg: boolean) =>
        isReg ? `[${name}]` : isNumericLiteral(name) ? name.replace(/^#/, '') : name;

      let parts = [fmtSide(left, leftIsReg), fmtSide(right, rightIsReg)];
      if (pat.commutative) {
        parts = parts.sort();
      }
      const sep = pat.op === '+' || pat.op === '-' ? ` ${pat.op} ` : ` ${pat.op} `;
      const srcCanon = `${parts[0]}${sep}${parts[1]}`;

      return {
        raw: cleaned,
        valid: true,
        dest,
        srcRaw: rawSrc,
        srcCanonical: srcCanon,
        readRegs,
        busSources,
        isAluOp: true,
        aluOp: pat.op,
        usesExternalMem: false,
        canonicalKey: `${dest}<=${srcCanon}`,
      };
    }
  }

  // Simple register / constant transfer
  const name = srcUnwrapped.name;
  const isReg = KNOWN_REGS.has(name);
  const isSaveAddr = name === 'SAVE-ADDRESS';
  const readRegs = isReg ? [name] : [];
  // Control-unit constant SAVE-ADDRESS or immediate literal doesn't drive another register's bus slot
  const busSources = isReg && !isSaveAddr ? [name] : [];
  const srcCanon = isReg ? `[${name}]` : name;

  return {
    raw: cleaned,
    valid: true,
    dest,
    srcRaw: rawSrc,
    srcCanonical: srcCanon,
    readRegs,
    busSources,
    isAluOp: false,
    usesExternalMem: false,
    canonicalKey: `${dest}<=${srcCanon}`,
  };
}

export function normalizeOp(raw: string): string {
  return parseMicroOp(raw).canonicalKey;
}

export function formatStepsToFreeText(steps: UserStepInput[]): string {
  return steps
    .map((step, idx) => {
      const label = `t${idx + 1}:`;
      const opsStr = step.ops.map((o) => o.trim()).filter(Boolean).join(', ');
      const sigsStr = normalizeSignalList(step.signals).join(', ');
      if (sigsStr) {
        return `${label} ${opsStr} | ${sigsStr}`;
      }
      return opsStr ? `${label} ${opsStr}` : `${label} `;
    })
    .join('\n');
}

export function parseFreeTextToSteps(text: string): UserStepInput[] {
  const lines = text.split(/\r?\n/);
  const steps: UserStepInput[] = [];

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return;
    const withoutPrefix = stripTimingPrefix(trimmed);
    if (!withoutPrefix) return;

    // Split optional " | signals" section
    const pipeIdx = withoutPrefix.indexOf('|');
    const opsPart = pipeIdx >= 0 ? withoutPrefix.slice(0, pipeIdx).trim() : withoutPrefix;
    const sigsPart = pipeIdx >= 0 ? withoutPrefix.slice(pipeIdx + 1).trim() : '';

    const ops = opsPart
      .split(/[,;]+/)
      .map((o) => o.trim())
      .filter(Boolean);

    const signals = sigsPart
      ? normalizeSignalList(
          sigsPart
            .split(/[,;\s]+/)
            .map((s) => s.trim())
            .filter(Boolean)
        )
      : [];

    if (ops.length > 0 || signals.length > 0) {
      steps.push({
        id: `step-ft-${idx + 1}`,
        ops,
        signals,
      });
    }
  });

  return steps;
}

export function checkStepRules(
  ops: string[],
  signals: string[],
  prevWrittenRegs: Set<string>,
  model: CpuModelId
): RuleViolation[] {
  const violations: RuleViolation[] = [];
  const parsed = ops.map((o) => parseMicroOp(o));

  // 1. Syntax check
  const invalidOps = parsed.filter((p) => !p.valid);
  if (invalidOps.length > 0) {
    violations.push({
      code: 'syntax',
      title: 'Syntax error',
      detail: `Could not parse "${invalidOps[0].raw}". Expected format: Dest ← Source.`,
      fix: 'Use the arrow ← (or <-) between destination and source, e.g., MAR ← [PC].',
    });
  }

  const validOps = parsed.filter((p) => p.valid);

  // 2. Internal CPU bus conflict (multiple distinct register sources in the same cycle)
  const uniqueBusSources = new Set<string>();
  const opsByBusSource = new Map<string, string[]>();
  for (const op of validOps) {
    if (op.isAluOp && op.busSources.length > 1) {
      violations.push({
        code: 'bus-conflict',
        title: 'Single internal bus conflict',
        detail: `"${op.raw}" tries to drive both ${op.busSources.join(' and ')} onto the single internal bus at the same time.`,
        fix: 'Latch one operand into temporary register Y in an earlier step first (e.g., Y ← [R1], then Z ← [Y] + [MBR]).',
      });
    }
    for (const src of op.busSources) {
      uniqueBusSources.add(src);
      const list = opsByBusSource.get(src) ?? [];
      list.push(op.raw);
      opsByBusSource.set(src, list);
    }
  }

  if (uniqueBusSources.size > 1) {
    const drivers = Array.from(uniqueBusSources);
    violations.push({
      code: 'bus-conflict',
      title: 'Single internal bus conflict',
      detail: `Two different registers (${drivers.join(' and ')}) cannot drive the single internal CPU bus in the same clock cycle.`,
      fix: `Move one of these transfers into the next time slot, or broadcast from the same source.`,
    });
  }

  // 3. ALU resource conflict (>1 ALU operation in one cycle)
  const aluOps = validOps.filter((op) => op.isAluOp);
  if (aluOps.length > 1) {
    violations.push({
      code: 'alu-conflict',
      title: 'ALU resource conflict',
      detail: `Multiple ALU operations (${aluOps.map((o) => o.raw).join(', ')}) cannot execute together on a single ALU/adder.`,
      fix: 'Schedule each ALU operation in its own separate time slot.',
    });
  }

  // 4. External memory conflict (>1 memory transfer in one cycle)
  const memOps = validOps.filter((op) => op.usesExternalMem);
  if (memOps.length > 1) {
    violations.push({
      code: 'mem-conflict',
      title: 'Memory bus conflict',
      detail: `Only one external Memory transfer can occur per cycle (${memOps.map((o) => o.raw).join(', ')}).`,
      fix: 'Put each Memory read/write in its own clock cycle.',
    });
  }

  // 5. Read/Write conflict (across different ops in the same cycle)
  const seenRwConflict = new Set<string>();
  for (let i = 0; i < validOps.length; i++) {
    for (let j = 0; j < validOps.length; j++) {
      if (i === j) continue;
      const writer = validOps[i];
      const reader = validOps[j];
      if (
        KNOWN_REGS.has(writer.dest) &&
        reader.readRegs.includes(writer.dest) &&
        !seenRwConflict.has(writer.dest)
      ) {
        seenRwConflict.add(writer.dest);
        violations.push({
          code: 'rw-conflict',
          title: `Read/Write conflict on ${writer.dest}`,
          detail: `"${writer.raw}" writes ${writer.dest} in the same step that "${reader.raw}" reads [${writer.dest}].`,
          fix: `Move "${reader.raw}" to the following time slot after ${writer.dest} has been latched.`,
        });
      }
    }
  }

  // 6. Sequence ordering: Memory access requires MAR loaded in an earlier step
  if (memOps.length > 0 && !prevWrittenRegs.has('MAR')) {
    violations.push({
      code: 'sequence-order',
      title: 'Missing MAR setup',
      detail: `Memory transfer "${memOps[0].raw}" requires MAR to hold the target address from a previous step.`,
      fix: 'Insert MAR ← [address source] in an earlier time slot before accessing Memory.',
    });
  }

  // 7. Control-signal bus conflict on bus-ctrl (or whenever signals are given)
  if (model === 'bus-ctrl' || signals.length > 0) {
    const normSigs = normalizeSignalList(signals);
    const activeBusOutputs = normSigs.filter((s) => OUTPUT_BUS_SIGNALS.has(s));
    if (activeBusOutputs.length > 1) {
      violations.push({
        code: 'signal-bus-conflict',
        title: 'Control-signal bus conflict',
        detail: `Output-to-bus gates ${activeBusOutputs.join(' and ')} cannot be active simultaneously on the single internal bus.`,
        fix: `Keep at most one output gate from {C1, C4, C7, C9, C12} active per step.`,
      });
    }
    if (normSigs.includes('CR') && normSigs.includes('CW')) {
      violations.push({
        code: 'mem-conflict',
        title: 'CR/CW conflict',
        detail: 'Memory Read (CR) and Memory Write (CW) cannot be asserted in the same clock cycle.',
        fix: 'Assert only CR for a read or only CW for a write in this step.',
      });
    }
  }

  return violations;
}

function multisetDiff(expected: string[], actual: string[]): {
  matched: string[];
  missing: string[];
  extra: string[];
} {
  const pool = [...actual];
  const matched: string[] = [];
  const missing: string[] = [];

  for (const e of expected) {
    const idx = pool.indexOf(e);
    if (idx >= 0) {
      matched.push(e);
      pool.splice(idx, 1);
    } else {
      missing.push(e);
    }
  }
  return { matched, missing, extra: pool };
}

function signalsDiff(expected: string[], actual: string[]): {
  matched: string[];
  missing: string[];
  extra: string[];
} {
  const expNorm = normalizeSignalList(expected);
  const actNorm = normalizeSignalList(actual);
  const expUpper = new Set(expNorm.map((s) => s.toUpperCase()));
  const actUpper = new Set(actNorm.map((s) => s.toUpperCase()));

  const matched = expNorm.filter((s) => actUpper.has(s.toUpperCase()));
  const missing = expNorm.filter((s) => !actUpper.has(s.toUpperCase()));
  const extra = actNorm.filter((s) => !expUpper.has(s.toUpperCase()));
  return { matched, missing, extra };
}

export function gradeMicroOpsSequence(
  problem: MicroOpsProblem,
  rawUserSteps: UserStepInput[]
): GradingResult {
  // Filter completely empty trailing/blank steps so accidental empty rows don't tank score
  const userSteps = rawUserSteps.filter(
    (s) => s.ops.some((o) => o.trim().length > 0) || s.signals.length > 0
  );

  const expectedSteps = problem.steps;
  const stepResults: StepGradeResult[] = [];
  const prevWrittenRegs = new Set<string>();

  let expIdx = 0;
  let splitMatchedOps = new Set<string>(); // tracks ops consumed inside current split reference step
  let splitStepCount = 0;
  let earnedPoints = 0;
  let correctSteps = 0;
  let partialSteps = 0;
  let wrongSteps = 0;
  let hasAnyRuleViolation = false;

  for (let uIdx = 0; uIdx < userSteps.length; uIdx++) {
    const userStep = userSteps[uIdx];
    const cleanOps = userStep.ops.map((o) => o.trim()).filter(Boolean);
    const cleanSigs = normalizeSignalList(userStep.signals);

    const violations = checkStepRules(cleanOps, cleanSigs, prevWrittenRegs, problem.model);
    if (violations.length > 0) {
      hasAnyRuleViolation = true;
    }

    const parsedUserOps = cleanOps.map((o) => parseMicroOp(o));
    const userKeys = parsedUserOps.map((p) => p.canonicalKey);

    // Track written registers for next steps' sequence-order checks
    for (const p of parsedUserOps) {
      if (p.valid && p.dest) {
        prevWrittenRegs.add(p.dest);
      }
    }

    if (expIdx >= expectedSteps.length) {
      wrongSteps++;
      stepResults.push({
        stepIndex: uIdx,
        label: `t${uIdx + 1}`,
        status: 'wrong',
        userOps: cleanOps,
        userSignals: cleanSigs,
        expectedOps: [],
        expectedSignals: [],
        missingOps: [],
        extraOps: cleanOps,
        missingSignals: [],
        extraSignals: problem.requiresSignals ? cleanSigs : [],
        ruleViolations: violations,
        message: 'Extra step beyond the expected sequence.',
      });
      continue;
    }

    const expStep = expectedSteps[expIdx];
    const expKeys = expStep.ops.map((o) => normalizeOp(o));
    const expKeyToDisplay = new Map<string, string>();
    expStep.ops.forEach((o, i) => expKeyToDisplay.set(expKeys[i], o));
    const userKeyToDisplay = new Map<string, string>();
    cleanOps.forEach((o, i) => userKeyToDisplay.set(userKeys[i], o));

    // Check if we're in the middle of a split parallel step
    const remainingExpKeys =
      splitMatchedOps.size > 0
        ? expKeys.filter((k) => !splitMatchedOps.has(k))
        : expKeys;

    const opComparison = multisetDiff(remainingExpKeys, userKeys);
    const sigComparison = problem.requiresSignals
      ? signalsDiff(expStep.signals ?? [], cleanSigs)
      : { matched: [], missing: [], extra: [] };

    const isExactMatch =
      splitMatchedOps.size === 0 &&
      opComparison.missing.length === 0 &&
      opComparison.extra.length === 0 &&
      (!problem.requiresSignals ||
        (sigComparison.missing.length === 0 && sigComparison.extra.length === 0)) &&
      violations.length === 0;

    // Check if this step is a VALID subset split of a parallel expected step
    const isStrictSubsetSplit =
      violations.length === 0 &&
      remainingExpKeys.length > 1 &&
      opComparison.matched.length > 0 &&
      opComparison.extra.length === 0 &&
      opComparison.missing.length > 0;

    // Check if this completes a previously split parallel step
    const completesSplitStep =
      splitMatchedOps.size > 0 &&
      violations.length === 0 &&
      opComparison.matched.length > 0 &&
      opComparison.extra.length === 0 &&
      opComparison.missing.length === 0;

    const missingOpsDisplay = opComparison.missing.map(
      (k) => expKeyToDisplay.get(k) ?? k
    );
    const extraOpsDisplay = opComparison.extra.map(
      (k) => userKeyToDisplay.get(k) ?? k
    );

    if (isExactMatch) {
      correctSteps++;
      earnedPoints += 1;
      stepResults.push({
        stepIndex: uIdx,
        label: `t${uIdx + 1}`,
        status: 'correct',
        userOps: cleanOps,
        userSignals: cleanSigs,
        expectedOps: expStep.ops,
        expectedSignals: expStep.signals ?? [],
        expectedNote: expStep.note,
        missingOps: [],
        extraOps: [],
        missingSignals: [],
        extraSignals: [],
        ruleViolations: [],
        message: 'Correct micro-operation and valid clock-cycle grouping.',
      });
      expIdx++;
      splitMatchedOps = new Set();
    } else if (isStrictSubsetSplit) {
      partialSteps++;
      splitStepCount++;
      for (const m of opComparison.matched) splitMatchedOps.add(m);
      earnedPoints += opComparison.matched.length / expKeys.length;
      stepResults.push({
        stepIndex: uIdx,
        label: `t${uIdx + 1}`,
        status: 'partial',
        userOps: cleanOps,
        userSignals: cleanSigs,
        expectedOps: expStep.ops,
        expectedSignals: expStep.signals ?? [],
        expectedNote: expStep.note,
        missingOps: missingOpsDisplay,
        extraOps: [],
        missingSignals: sigComparison.missing,
        extraSignals: sigComparison.extra,
        ruleViolations: [],
        isSplitStep: true,
        message: `Valid step, split from a parallel cycle. You can run ${missingOpsDisplay.join(', ')} in the same slot to save a cycle.`,
      });
      // Do NOT advance expIdx — waiting for the rest of the split ops next!
    } else if (completesSplitStep) {
      partialSteps++;
      earnedPoints += opComparison.matched.length / expKeys.length;
      stepResults.push({
        stepIndex: uIdx,
        label: `t${uIdx + 1}`,
        status: 'partial',
        userOps: cleanOps,
        userSignals: cleanSigs,
        expectedOps: expStep.ops,
        expectedSignals: expStep.signals ?? [],
        expectedNote: expStep.note,
        missingOps: [],
        extraOps: [],
        missingSignals: sigComparison.missing,
        extraSignals: sigComparison.extra,
        ruleViolations: [],
        isSplitStep: true,
        message: 'Completes the split parallel step legally (uses one extra clock cycle).',
      });
      expIdx++;
      splitMatchedOps = new Set();
    } else {
      // Partial vs wrong scoring
      const opRatio =
        remainingExpKeys.length > 0
          ? opComparison.matched.length / remainingExpKeys.length
          : 0;
      const sigTotal = (expStep.signals ?? []).length;
      const sigRatio =
        problem.requiresSignals && sigTotal > 0
          ? sigComparison.matched.length / sigTotal
          : 1;

      const opsPerfect =
        opComparison.missing.length === 0 && opComparison.extra.length === 0;

      if (opsPerfect && violations.length === 0 && problem.requiresSignals) {
        // Ops exact, only control signals have mismatch
        partialSteps++;
        const pts = Math.max(0.4, 0.55 + 0.4 * sigRatio - 0.05 * sigComparison.extra.length);
        earnedPoints += Math.min(0.95, pts);
        stepResults.push({
          stepIndex: uIdx,
          label: `t${uIdx + 1}`,
          status: 'partial',
          userOps: cleanOps,
          userSignals: cleanSigs,
          expectedOps: expStep.ops,
          expectedSignals: expStep.signals ?? [],
          expectedNote: expStep.note,
          missingOps: [],
          extraOps: [],
          missingSignals: sigComparison.missing,
          extraSignals: sigComparison.extra,
          ruleViolations: [],
          message:
            sigComparison.missing.length > 0 && sigComparison.extra.length > 0
              ? `Micro-operation is right, but control signals are missing ${sigComparison.missing.join(', ')} and include extra ${sigComparison.extra.join(', ')}.`
              : sigComparison.missing.length > 0
              ? `Micro-operation is right, but missing control signal(s): ${sigComparison.missing.join(', ')}.`
              : `Micro-operation is right, but remove extra control signal(s): ${sigComparison.extra.join(', ')}.`,
        });
      } else if (opComparison.matched.length > 0) {
        partialSteps++;
        const base = problem.requiresSignals ? 0.65 * opRatio + 0.35 * sigRatio : opRatio;
        const penalty = violations.length > 0 ? 0.25 : 0;
        const pts = Math.max(0.2, Math.min(0.85, base - penalty));
        earnedPoints += pts;
        const reasons: string[] = [];
        if (violations.length > 0) reasons.push(violations[0].title);
        if (missingOpsDisplay.length > 0) reasons.push(`missing ${missingOpsDisplay.join(', ')}`);
        if (extraOpsDisplay.length > 0) reasons.push(`unexpected ${extraOpsDisplay.join(', ')}`);
        stepResults.push({
          stepIndex: uIdx,
          label: `t${uIdx + 1}`,
          status: 'partial',
          userOps: cleanOps,
          userSignals: cleanSigs,
          expectedOps: expStep.ops,
          expectedSignals: expStep.signals ?? [],
          expectedNote: expStep.note,
          missingOps: missingOpsDisplay,
          extraOps: extraOpsDisplay,
          missingSignals: sigComparison.missing,
          extraSignals: sigComparison.extra,
          ruleViolations: violations,
          message: `Partially correct (${reasons.join('; ')}).`,
        });
      } else {
        wrongSteps++;
        stepResults.push({
          stepIndex: uIdx,
          label: `t${uIdx + 1}`,
          status: 'wrong',
          userOps: cleanOps,
          userSignals: cleanSigs,
          expectedOps: expStep.ops,
          expectedSignals: expStep.signals ?? [],
          expectedNote: expStep.note,
          missingOps: missingOpsDisplay,
          extraOps: extraOpsDisplay,
          missingSignals: sigComparison.missing,
          extraSignals: sigComparison.extra,
          ruleViolations: violations,
          message:
            violations.length > 0
              ? `${violations[0].title}: ${violations[0].detail}`
              : `Expected ${expStep.ops.join(', ')} in this step.`,
        });
      }

      expIdx++;
      splitMatchedOps = new Set();
    }
  }

  const missingSteps: GradingResult['missingSteps'] = [];
  for (let i = expIdx; i < expectedSteps.length; i++) {
    missingSteps.push({
      stepNumber: i + 1,
      ops: expectedSteps[i].ops,
      signals: expectedSteps[i].signals,
      note: expectedSteps[i].note,
    });
  }

  const denominator = Math.max(
    expectedSteps.length,
    userSteps.length - splitStepCount,
    1
  );
  const rawPct = (earnedPoints / denominator) * 100;
  const scorePercent = Math.max(0, Math.min(100, Math.round(rawPct)));

  const isPerfect =
    scorePercent === 100 &&
    !hasAnyRuleViolation &&
    wrongSteps === 0 &&
    partialSteps === 0 &&
    missingSteps.length === 0;

  let summaryNote: string;
  if (userSteps.length === 0) {
    summaryNote = 'Add at least one time slot (t1) before checking your answer.';
  } else if (isPerfect) {
    summaryNote = 'Perfect sequence — every step and rule constraint is satisfied.';
  } else if (hasAnyRuleViolation) {
    summaryNote = 'Hardware rule violation detected — check the red/amber step cards below for exact fixes.';
  } else if (missingSteps.length > 0) {
    summaryNote = `Good progress! You are missing ${missingSteps.length} remaining step(s).`;
  } else if (partialSteps > 0 && wrongSteps === 0) {
    summaryNote = 'Close! Review the amber steps below for split cycles or missing control signals.';
  } else {
    summaryNote = 'Review the highlighted steps below and compare with the expected micro-operations.';
  }

  return {
    problemId: problem.id,
    scorePercent: userSteps.length === 0 ? 0 : scorePercent,
    isPerfect,
    correctSteps,
    partialSteps,
    wrongSteps,
    totalExpectedSteps: expectedSteps.length,
    stepResults,
    missingSteps,
    summaryNote,
    hasAnyRuleViolation,
  };
}
