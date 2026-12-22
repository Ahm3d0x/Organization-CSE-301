import type { MicroOpsProblem } from '../types/microOps';

export const BUS_GPR_DEST_CHIPS = [
  'MAR',
  'MBR',
  'PC',
  'IR',
  'IR-Address',
  'R0',
  'R1',
  'SP',
  'Y',
  'Z',
  'Memory',
];

export const BUS_CTRL_DEST_CHIPS = [
  'MAR',
  'MBR',
  'PC',
  'IR',
  'IR-Add',
  'AC',
  'Y',
  'Z',
  'Mem',
];

export const BUS_CTRL_SIGNAL_CHIPS = [
  'C1',
  'C2',
  'C3',
  'C4',
  'C5',
  'C6',
  'C7',
  'C8',
  'C9',
  'C10',
  'C11',
  'C12',
  'CR',
  'CW',
  'Cadd',
  'Cxor',
  'Cnot',
  'Csub',
];

export const MICRO_OPS_PROBLEMS: MicroOpsProblem[] = [
  // ================= SCREENSHOT 1: TUTORIAL #9 — Q3 (Final Exam F2014) =================
  {
    id: 'tut9-q3-fetch',
    model: 'bus-gpr',
    sourceLabel: 'Tutorial #9 · Q3(a)',
    category: 'Cycle',
    title: 'Fetch Cycle',
    subtitle: 'Single internal bus CPU (R0, R1, SP)',
    prompt:
      'Write the sequence of micro-operations (showing clock steps t1, t2, …) required to fetch the next instruction from memory and increment PC.',
    requiresSignals: false,
    hint: 'PC can drive the internal bus to feed BOTH MAR and the ALU (Z ← [PC] + 1) in t1. Then external memory read runs in parallel with PC ← [Z].',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: ['[PC]', '[PC] + 1', '[Z]', '[MBR]', 'Memory'],
    steps: [
      {
        ops: ['MAR ← [PC]', 'Z ← [PC] + 1'],
        note: 'Broadcast: PC is the single source on the internal bus, feeding both MAR and the ALU increment.',
      },
      {
        ops: ['MBR ← Memory', 'PC ← [Z]'],
        note: 'External data bus reads Memory→MBR while the internal CPU bus copies Z→PC in parallel.',
      },
      {
        ops: ['IR ← [MBR]'],
        note: 'Cannot overlap with t2 because MBR is written in t2 (read/write conflict).',
      },
    ],
  },
  {
    id: 'tut9-q3-postindex',
    model: 'bus-gpr',
    sourceLabel: 'Tutorial #9 · Q3(b)',
    category: 'Addressing',
    title: 'ADD R0, (100)(R1)',
    subtitle: 'Post-indexed displacement: EA = [100] + [R1]',
    prompt:
      'Write the micro-operations for executing ADD R0, (100)(R1), where IR-Address holds 100. Indirection is performed first, then [R1] is added to form EA, and the result is stored in R0.',
    requiresSignals: false,
    hint: 'Step 1–3: read [100] from memory and add [R1] via Y and Z. Step 4–7: fetch operand from EA, add [R0] via Y and Z, and store into R0.',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: [
      '[IR-Address]',
      'Memory',
      '[R1]',
      '[R0]',
      '[Y] + [MBR]',
      '[Z]',
      '[MBR]',
    ],
    steps: [
      {
        ops: ['MAR ← [IR-Address]'],
        note: 'Send base pointer address 100 to MAR.',
      },
      {
        ops: ['MBR ← Memory', 'Y ← [R1]'],
        note: 'External bus fetches [100] into MBR while internal bus loads [R1] into Y.',
      },
      {
        ops: ['Z ← [Y] + [MBR]'],
        note: 'Compute EA = [100] + [R1] through the ALU into Z.',
      },
      {
        ops: ['MAR ← [Z]'],
        note: 'Move the computed effective address EA to MAR.',
      },
      {
        ops: ['MBR ← Memory', 'Y ← [R0]'],
        note: 'External bus fetches operand [EA] while internal bus loads [R0] into Y.',
      },
      {
        ops: ['Z ← [Y] + [MBR]'],
        note: 'Add [R0] and operand [EA] in the ALU.',
      },
      {
        ops: ['R0 ← [Z]'],
        note: 'Write the final sum back to register R0.',
      },
    ],
  },
  {
    id: 'tut9-q3-preindex-not',
    model: 'bus-gpr',
    sourceLabel: 'Tutorial #9 · Q3(c)',
    category: 'Addressing',
    title: 'NOT (100(R1))',
    subtitle: 'Pre-indexed displacement: EA = [100 + [R1]]',
    prompt:
      'Write the micro-operations to invert (bitwise NOT) the memory operand addressed by (100(R1)) and write the result back to the same memory location. IR-Address holds 100.',
    requiresSignals: false,
    hint: 'Compute 100 + [R1] first, fetch the indirect pointer from memory, copy that pointer from MBR to MAR, fetch the operand, invert with NOT, and store it back.',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: [
      '[IR-Address]',
      '[Y] + [R1]',
      '[Z]',
      'Memory',
      '[MBR]',
      'NOT [MBR]',
    ],
    steps: [
      {
        ops: ['Y ← [IR-Address]'],
        note: 'Load displacement 100 into temporary register Y.',
      },
      {
        ops: ['Z ← [Y] + [R1]'],
        note: 'Compute table address 100 + [R1].',
      },
      {
        ops: ['MAR ← [Z]'],
        note: 'Place table address into MAR.',
      },
      {
        ops: ['MBR ← Memory'],
        note: 'Fetch indirect pointer [100 + [R1]] from memory.',
      },
      {
        ops: ['MAR ← [MBR]'],
        note: 'Dereference pointer: copy effective address into MAR.',
      },
      {
        ops: ['MBR ← Memory'],
        note: 'Fetch the target operand from EA into MBR.',
      },
      {
        ops: ['Z ← NOT [MBR]'],
        note: 'Apply bitwise NOT in the ALU and latch result into Z.',
      },
      {
        ops: ['MBR ← [Z]'],
        note: 'Move inverted result back to MBR (MAR still holds EA!).',
      },
      {
        ops: ['Memory ← [MBR]'],
        note: 'Write inverted operand back to memory at EA.',
      },
    ],
  },

  // ================= SCREENSHOT 3: TUTORIAL #9 — Q5 (Final Exam F2013) =================
  {
    id: 'tut9-q5-indirect',
    model: 'bus-gpr',
    sourceLabel: 'Tutorial #9 · Q5(a)',
    category: 'Cycle',
    title: 'Indirect Cycle',
    subtitle: 'Single internal bus CPU (R0, R1, SP)',
    prompt:
      'Write the sequence of micro-operations required for the Indirect subcycle so that IR-Address holds the effective address of the operand.',
    requiresSignals: false,
    hint: 'Use 3 steps: load MAR from IR-Address, read Memory into MBR, then replace IR-Address with [MBR].',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: ['[IR-Address]', 'Memory', '[MBR]'],
    steps: [
      {
        ops: ['MAR ← [IR-Address]'],
        note: 'Place the indirect address from IR into MAR.',
      },
      {
        ops: ['MBR ← Memory'],
        note: 'Read the actual effective address from memory into MBR.',
      },
      {
        ops: ['IR-Address ← [MBR]'],
        note: 'Overwrite IR-Address so execution proceeds as if direct addressing was used.',
      },
    ],
  },
  {
    id: 'tut9-q5-add-regind-imm',
    model: 'bus-gpr',
    sourceLabel: 'Tutorial #9 · Q5(b)',
    category: 'Addressing',
    title: 'ADD (R1), #5',
    subtitle: 'Register indirect destination + immediate source',
    prompt:
      'Write the micro-operations to add the immediate constant (#5, stored in IR-Address) to the memory location pointed to by R1, storing the result back in that same memory location.',
    requiresSignals: false,
    hint: 'Notice MAR stays equal to [R1] for the whole instruction — no need to reload MAR before writing Memory ← [MBR]!',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: ['[R1]', 'Memory', '[IR-Address]', '[Y] + [MBR]', '[Z]'],
    steps: [
      {
        ops: ['MAR ← [R1]'],
        note: 'Load effective address [R1] into MAR once for both read and write.',
      },
      {
        ops: ['MBR ← Memory', 'Y ← [IR-Address]'],
        note: 'Fetch memory operand via external bus while moving immediate #5 into Y via internal bus.',
      },
      {
        ops: ['Z ← [Y] + [MBR]'],
        note: 'Compute #5 + [[R1]] in the ALU.',
      },
      {
        ops: ['MBR ← [Z]'],
        note: 'Copy the updated result into MBR (MAR still points to [R1]).',
      },
      {
        ops: ['Memory ← [MBR]'],
        note: 'Store the updated value back to memory at [R1].',
      },
    ],
  },
  {
    id: 'tut9-q5-call-rel',
    model: 'bus-gpr',
    sourceLabel: 'Tutorial #9 · Q5(c)',
    category: 'Stack',
    title: 'CALL @(300)',
    subtitle: 'Push return address (PC) to stack & PC-relative branch',
    prompt:
      'Write the micro-operations for CALL @(300): decrement SP, push the current PC onto the stack in memory, then jump to PC + offset (where offset 300 is in IR-Address).',
    requiresSignals: false,
    hint: 'While Memory ← [MBR] writes the return address on the external data bus in t5, you can load Y ← [IR-Address] on the internal bus in parallel!',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: ['[SP] - 1', '[Z]', '[SP]', '[PC]', 'Memory', '[IR-Address]', '[PC] + [Y]'],
    steps: [
      {
        ops: ['Z ← [SP] - 1'],
        note: 'Decrement stack pointer through ALU (stack grows downward).',
      },
      {
        ops: ['SP ← [Z]'],
        note: 'Update SP with the decremented top-of-stack address.',
      },
      {
        ops: ['MAR ← [SP]'],
        note: 'Address the new top-of-stack slot in memory.',
      },
      {
        ops: ['MBR ← [PC]'],
        note: 'Prepare return address (next instruction PC) in MBR.',
      },
      {
        ops: ['Memory ← [MBR]', 'Y ← [IR-Address]'],
        note: 'External bus writes PC to stack while internal bus loads offset 300 into Y.',
      },
      {
        ops: ['Z ← [PC] + [Y]'],
        note: 'Compute branch target address PC + 300.',
      },
      {
        ops: ['PC ← [Z]'],
        note: 'Transfer control to the called subroutine target address.',
      },
    ],
  },

  // ================= SCREENSHOT 2: EXTERNAL PROBLEM (With Control Signals C1..C12) =================
  {
    id: 'ext-fetch-ctrl',
    model: 'bus-ctrl',
    sourceLabel: 'External Problem · 1',
    category: 'Control',
    title: 'Fetch Cycle (Signals)',
    subtitle: 'Single bus with gates C1–C12, CR, CW, Cadd',
    prompt:
      'Using the control-signal CPU diagram (IR: C1/C2, PC: C3/C4, MAR: C5, MBR: C6/C7 & CR/CW, AC: C8/C9, Y: C10, ALU: C11 & Cadd/Cxor, Z: C12), write each micro-operation and its active control signals for the Fetch cycle.',
    requiresSignals: true,
    hint: 'In T2, PC outputs to bus (C4), ALU takes input from bus (C11) and adds 1 (Cadd), while CR reads Memory into MBR. Remember PC ← [Z] and IR ← [MBR] must be in separate steps because both use the internal bus.',
    destChips: BUS_CTRL_DEST_CHIPS,
    srcChips: ['[PC]', '[PC] + 1', 'Mem', '[Z]', '[MBR]'],
    signalChips: BUS_CTRL_SIGNAL_CHIPS,
    steps: [
      {
        ops: ['MAR ← [PC]'],
        signals: ['C4', 'C5'],
        note: 'C4 puts [PC] on internal bus; C5 latches it into MAR.',
      },
      {
        ops: ['MBR ← Mem', 'Z ← [PC] + 1'],
        signals: ['CR', 'C4', 'Cadd', 'C11'],
        note: 'CR reads external memory into MBR while C4, C11, Cadd increment PC through the ALU into Z.',
      },
      {
        ops: ['PC ← [Z]'],
        signals: ['C3', 'C12'],
        note: 'C12 drives [Z] onto bus; C3 loads PC.',
      },
      {
        ops: ['IR ← [MBR]'],
        signals: ['C7', 'C2'],
        note: 'C7 drives [MBR] onto bus; C2 loads IR. Cannot share T3 with PC ← [Z] (internal bus conflict).',
      },
    ],
  },
  {
    id: 'ext-indirect-ctrl',
    model: 'bus-ctrl',
    sourceLabel: 'External Problem · 2',
    category: 'Control',
    title: 'Indirect Cycle (Signals)',
    subtitle: 'Single bus with gates C1–C12, CR, CW',
    prompt:
      'Write the micro-operations and active control signals (C1–C12, CR, CW) for the Indirect cycle using the single-bus diagram.',
    requiresSignals: true,
    hint: 'IR outputs via C1 and accepts bus input via C2. Memory read uses CR.',
    destChips: BUS_CTRL_DEST_CHIPS,
    srcChips: ['[IR-Add]', 'Mem', '[MBR]'],
    signalChips: BUS_CTRL_SIGNAL_CHIPS,
    steps: [
      {
        ops: ['MAR ← [IR-Add]'],
        signals: ['C1', 'C5'],
        note: 'C1 outputs IR-Add onto the bus; C5 loads MAR.',
      },
      {
        ops: ['MBR ← Mem'],
        signals: ['CR'],
        note: 'CR activates external memory read into MBR.',
      },
      {
        ops: ['IR-Add ← [MBR]'],
        signals: ['C7', 'C2'],
        note: 'C7 puts [MBR] on the bus; C2 writes the effective address into IR-Add.',
      },
    ],
  },
  {
    id: 'ext-add-rel-ctrl',
    model: 'bus-ctrl',
    sourceLabel: 'External Problem · 3',
    category: 'Control',
    title: 'ADD @(5) (Signals)',
    subtitle: 'PC-relative addressing with control signals',
    prompt:
      'Write the micro-operations and active control signals to execute ADD @(5), where the signed offset (5) is stored in IR-Add and the result is stored in AC.',
    requiresSignals: true,
    hint: 'Compute EA = [PC] + [IR-Add] first using Y (C10), PC (C4), ALU (C11, Cadd), and Z (C12). Then fetch Mem (CR) in parallel with Y ← [AC] (C9, C10)!',
    destChips: BUS_CTRL_DEST_CHIPS,
    srcChips: ['[IR-Add]', '[PC] + [Y]', '[Z]', 'Mem', '[AC]', '[MBR] + [Y]'],
    signalChips: BUS_CTRL_SIGNAL_CHIPS,
    steps: [
      {
        ops: ['Y ← [IR-Add]'],
        signals: ['C1', 'C10'],
        note: 'C1 outputs offset 5 from IR-Add; C10 loads temporary register Y.',
      },
      {
        ops: ['Z ← [PC] + [Y]'],
        signals: ['C4', 'Cadd', 'C11'],
        note: 'C4 puts [PC] on bus; C11 feeds ALU; Cadd adds [PC] and [Y] into Z.',
      },
      {
        ops: ['MAR ← [Z]'],
        signals: ['C5', 'C12'],
        note: 'C12 outputs EA from Z; C5 loads MAR.',
      },
      {
        ops: ['MBR ← Mem', 'Y ← [AC]'],
        signals: ['CR', 'C9', 'C10'],
        note: 'CR reads operand from Mem (external bus) while C9, C10 copy [AC] to Y (internal bus).',
      },
      {
        ops: ['Z ← [MBR] + [Y]'],
        signals: ['C7', 'C11', 'Cadd'],
        note: 'C7 drives [MBR]; C11 sends it to ALU; Cadd adds [MBR] + [Y] into Z.',
      },
      {
        ops: ['AC ← [Z]'],
        signals: ['C12', 'C8'],
        note: 'C12 outputs sum from Z; C8 writes AC.',
      },
    ],
  },
  {
    id: 'ext-interrupt-ctrl',
    model: 'bus-ctrl',
    sourceLabel: 'External Problem · 4',
    category: 'Control',
    title: 'Interrupt Cycle (Signals)',
    subtitle: 'Save PC & jump to ISR routine address',
    prompt:
      'Write the micro-operations and active control signals for the Interrupt cycle: copy PC into MBR, load SAVE ADDRESS into MAR, then write MBR to memory while loading PC with the handler routine address (from IR-Add).',
    requiresSignals: true,
    hint: 'In T3, CW writes MBR to Memory on the external bus while C1 & C3 load PC from IR-Add on the internal bus in parallel!',
    destChips: BUS_CTRL_DEST_CHIPS,
    srcChips: ['[PC]', 'SAVE ADDRESS', '[MBR]', '[IR-Add]'],
    signalChips: BUS_CTRL_SIGNAL_CHIPS,
    steps: [
      {
        ops: ['MBR ← [PC]'],
        signals: ['C4', 'C6'],
        note: 'C4 puts return address [PC] on bus; C6 latches it into MBR.',
      },
      {
        ops: ['MAR ← SAVE ADDRESS'],
        signals: ['C5'],
        note: 'C5 latches the fixed save-address into MAR.',
      },
      {
        ops: ['Mem ← [MBR]', 'PC ← [IR-Add]'],
        signals: ['CW', 'C3', 'C1'],
        note: 'CW writes saved PC to Memory (external bus) while C1→C3 updates PC with routine address (internal bus).',
      },
    ],
  },

  // ================= EXTRA COURSE-GROUNDED PRACTICE (L6 & L10 ONLY) =================
  {
    id: 'extra-add-direct-ctrl',
    model: 'bus-ctrl',
    sourceLabel: 'Extra · L10 p. 23',
    category: 'Control',
    title: 'ADD X (Signals)',
    subtitle: 'Direct addressing (exact Lecture 10 slide example)',
    prompt:
      'Write the micro-operations and active control signals for executing ADD X (AC ← [AC] + [X]) using the single-bus CPU diagram.',
    requiresSignals: true,
    hint: 'Exact 4-step sequence from Lecture 10 slide 23! Overlap Mem read (CR) with Y ← [AC] (C9, C10) in T2.',
    destChips: BUS_CTRL_DEST_CHIPS,
    srcChips: ['[IR-Add]', 'Mem', '[AC]', '[MBR] + [Y]', '[Z]'],
    signalChips: BUS_CTRL_SIGNAL_CHIPS,
    steps: [
      {
        ops: ['MAR ← [IR-Add]'],
        signals: ['C1', 'C5'],
        note: 'C1 outputs direct address X from IR; C5 loads MAR.',
      },
      {
        ops: ['MBR ← Mem', 'Y ← [AC]'],
        signals: ['CR', 'C9', 'C10'],
        note: 'CR reads [X] from Mem while C9 & C10 load [AC] into Y in parallel.',
      },
      {
        ops: ['Z ← [MBR] + [Y]'],
        signals: ['C7', 'C11', 'Cadd'],
        note: 'C7 drives [MBR]; C11 feeds ALU; Cadd adds [MBR] and [Y] into Z.',
      },
      {
        ops: ['AC ← [Z]'],
        signals: ['C12', 'C8'],
        note: 'C12 drives sum from Z; C8 writes it into AC.',
      },
    ],
  },
  {
    id: 'extra-xor-direct-ctrl',
    model: 'bus-ctrl',
    sourceLabel: 'Extra · L10 & L3',
    category: 'Control',
    title: 'XOR X (Signals)',
    subtitle: 'Direct addressing using the Cxor ALU control signal',
    prompt:
      'Write the micro-operations and active control signals for executing XOR X (AC ← [AC] XOR [X]) using the single-bus diagram with the Cxor gate.',
    requiresSignals: true,
    hint: 'Identical structure to ADD X — just switch the ALU function signal from Cadd to Cxor!',
    destChips: BUS_CTRL_DEST_CHIPS,
    srcChips: ['[IR-Add]', 'Mem', '[AC]', '[MBR] XOR [Y]', '[Z]'],
    signalChips: BUS_CTRL_SIGNAL_CHIPS,
    steps: [
      {
        ops: ['MAR ← [IR-Add]'],
        signals: ['C1', 'C5'],
        note: 'C1 outputs direct address X from IR; C5 loads MAR.',
      },
      {
        ops: ['MBR ← Mem', 'Y ← [AC]'],
        signals: ['CR', 'C9', 'C10'],
        note: 'External bus fetches [X] into MBR while internal bus copies [AC] into Y.',
      },
      {
        ops: ['Z ← [MBR] XOR [Y]'],
        signals: ['C7', 'C11', 'Cxor'],
        note: 'C7 puts [MBR] on bus; C11 feeds ALU; Cxor computes bitwise XOR into Z.',
      },
      {
        ops: ['AC ← [Z]'],
        signals: ['C12', 'C8'],
        note: 'C12 outputs result from Z; C8 stores it into AC.',
      },
    ],
  },
  {
    id: 'extra-bsa-ctrl',
    model: 'bus-ctrl',
    sourceLabel: 'Extra · L10 p. 17',
    category: 'Control',
    title: 'BSA X (Signals)',
    subtitle: 'Branch and Save Address (subroutine call)',
    prompt:
      'Write the micro-operations and active control signals for BSA X on the single-bus CPU: save current PC into memory location X, then set PC to X + 1.',
    requiresSignals: true,
    hint: 'Note that PC must be saved to MBR BEFORE PC is overwritten! In T3, Mem ← [MBR] (CW) can run in parallel with Z ← [IR-Add] + 1 (C1, C11, Cadd).',
    destChips: BUS_CTRL_DEST_CHIPS,
    srcChips: ['[IR-Add]', '[PC]', 'Mem', '[MBR]', '[IR-Add] + 1', '[Z]'],
    signalChips: BUS_CTRL_SIGNAL_CHIPS,
    steps: [
      {
        ops: ['MAR ← [IR-Add]'],
        signals: ['C1', 'C5'],
        note: 'Place target address X into MAR.',
      },
      {
        ops: ['MBR ← [PC]'],
        signals: ['C4', 'C6'],
        note: 'Save return address [PC] into MBR before modifying PC.',
      },
      {
        ops: ['Mem ← [MBR]', 'Z ← [IR-Add] + 1'],
        signals: ['CW', 'C1', 'C11', 'Cadd'],
        note: 'CW writes saved PC to X (external bus) while internal bus + ALU compute X + 1 into Z.',
      },
      {
        ops: ['PC ← [Z]'],
        signals: ['C12', 'C3'],
        note: 'Jump to X + 1 (first instruction of subroutine).',
      },
    ],
  },
  {
    id: 'extra-add-indexed',
    model: 'bus-gpr',
    sourceLabel: 'Extra · L6 p. 12',
    category: 'Addressing',
    title: 'ADD R0, 40(R1)',
    subtitle: 'Indexed addressing: EA = 40 + [R1]',
    prompt:
      'Write the micro-operations for executing ADD R0, 40(R1), where base address 40 is in IR-Address and index is in R1. Store the sum in R0.',
    requiresSignals: false,
    hint: 'Unlike post-indexed (100)(R1), there is NO extra memory read before adding [R1] — just load 40 into Y and add [R1] directly!',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: [
      '[IR-Address]',
      '[Y] + [R1]',
      '[Z]',
      'Memory',
      '[R0]',
      '[Y] + [MBR]',
    ],
    steps: [
      {
        ops: ['Y ← [IR-Address]'],
        note: 'Load array base address 40 into Y.',
      },
      {
        ops: ['Z ← [Y] + [R1]'],
        note: 'Add index [R1] to base 40 to get EA.',
      },
      {
        ops: ['MAR ← [Z]'],
        note: 'Place effective address EA into MAR.',
      },
      {
        ops: ['MBR ← Memory', 'Y ← [R0]'],
        note: 'Read operand [EA] from memory while copying [R0] to Y.',
      },
      {
        ops: ['Z ← [Y] + [MBR]'],
        note: 'Compute [R0] + [EA] in the ALU.',
      },
      {
        ops: ['R0 ← [Z]'],
        note: 'Save final result into R0.',
      },
    ],
  },
  {
    id: 'extra-add-indirect',
    model: 'bus-gpr',
    sourceLabel: 'Extra · L6 p. 6',
    category: 'Addressing',
    title: 'ADD R0, (100)',
    subtitle: 'Memory indirect addressing: EA = [100]',
    prompt:
      'Write the micro-operations for executing ADD R0, (100) directly (without a separate indirect subcycle), where IR-Address holds 100 and the result goes into R0.',
    requiresSignals: false,
    hint: 'Two memory reads: first read pointer [100] and move MBR→MAR, then read operand [[100]] in parallel with Y ← [R0].',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: ['[IR-Address]', 'Memory', '[MBR]', '[R0]', '[Y] + [MBR]', '[Z]'],
    steps: [
      {
        ops: ['MAR ← [IR-Address]'],
        note: 'Address pointer location 100.',
      },
      {
        ops: ['MBR ← Memory'],
        note: 'Fetch indirect pointer [100] into MBR.',
      },
      {
        ops: ['MAR ← [MBR]'],
        note: 'Place effective address EA = [100] into MAR.',
      },
      {
        ops: ['MBR ← Memory', 'Y ← [R0]'],
        note: 'Fetch operand [EA] via external bus while copying [R0] to Y via internal bus.',
      },
      {
        ops: ['Z ← [Y] + [MBR]'],
        note: 'Add [R0] and operand in the ALU.',
      },
      {
        ops: ['R0 ← [Z]'],
        note: 'Store final sum into R0.',
      },
    ],
  },
  {
    id: 'extra-ret-stack',
    model: 'bus-gpr',
    sourceLabel: 'Extra · Stack Ops',
    category: 'Stack',
    title: 'RET (Pop PC from Stack)',
    subtitle: 'Inverse of CALL: restore PC & increment SP',
    prompt:
      'Write the micro-operations for RET on a stack growing downward (SP points to the saved return PC): read [SP] into PC and increment SP by 1.',
    requiresSignals: false,
    hint: 'Load MAR ← [SP], then read Memory into MBR while computing Z ← [SP] + 1 in parallel! Finish by moving PC ← [MBR] and SP ← [Z] in separate steps (internal bus conflict otherwise!).',
    destChips: BUS_GPR_DEST_CHIPS,
    srcChips: ['[SP]', 'Memory', '[SP] + 1', '[MBR]', '[Z]'],
    steps: [
      {
        ops: ['MAR ← [SP]'],
        note: 'Point MAR to the saved return address at top of stack.',
      },
      {
        ops: ['MBR ← Memory', 'Z ← [SP] + 1'],
        note: 'External bus reads saved PC into MBR while ALU computes [SP] + 1 in parallel.',
      },
      {
        ops: ['PC ← [MBR]'],
        note: 'Restore return address into PC.',
      },
      {
        ops: ['SP ← [Z]'],
        note: 'Pop stack by updating SP. Must be separate from t3 because both use the internal bus.',
      },
    ],
  },
];
