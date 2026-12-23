/**
 * Lecture 10: Ch. 20 Control Unit Operation
 * Strictly grounded in Lec10_CSE301_Fall2026.pdf (CSE 301).
 * Distribution (order: T/F -> Matching -> Fill -> MCQ): 26 questions = 12 T/F (8 FALSE = 66.7%, 4 TRUE = 33.3%) + 5 Matching + 5 Fill + 4 MCQ
 */

const lec10 = {
  "id": "lec10",
  "shortLabel": "L10",
  "title": "Lecture 10",
  "subtitle": "Control Unit Operation",
  "chapters": "Ch. 20",
  "questions": [
    {
      "id": "l10-tf-1",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Execution Hierarchy Levels",
      "slideRef": "Ch. 20, p. 7–8",
      "diagramId": "l10-hierarchy",
      "diagramCaption": "Constituent elements of program execution",
      "statement": "In the program execution hierarchy, each clock-cycle step is divided into subcycles, and each subcycle is executed as a sequence of atomic instruction cycles.",
      "answer": false,
      "wrongSegment": "each clock-cycle step is divided into subcycles, and each subcycle is executed as a sequence of atomic instruction cycles",
      "correction": "each instruction cycle is divided into subcycles, and each subcycle consists of clock-cycle steps containing atomic micro-operations",
      "distractorCorrections": [
        "each micro-operation is divided into subcycles, and each subcycle runs across several instruction cycles",
        "each program executes directly as one single step without Fetch, Indirect, Execute, or Interrupt subcycles"
      ],
      "explanation": "Top-down order: Program Execution → Instruction Cycles → Subcycles (Fetch, Indirect, Execute, Interrupt) → Steps (clock cycles) → Micro-operations (atomic CPU ops)."
    },
    {
      "id": "l10-tf-2",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Fetch Subcycle Parallelism",
      "slideRef": "Ch. 20, p. 10–11",
      "statement": "In the Fetch subcycle, reading the instruction from memory (MBR ← Memory) and incrementing the Program Counter (PC ← [PC] + I) can occur in the same clock cycle t₂.",
      "answer": true,
      "explanation": "Correct — once PC has been copied to MAR in t₁, memory read into MBR uses the memory bus while PC ← [PC] + I uses the ALU, so they have no register or resource conflict."
    },
    {
      "id": "l10-tf-3",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Clock Cycle Grouping — Read/Write Conflict",
      "slideRef": "Ch. 20, p. 12",
      "statement": "The two micro-operations MBR ← Memory and IR ← [MBR] can be safely scheduled in the same clock cycle t₂ because they access different destinations.",
      "answer": false,
      "wrongSegment": "can be safely scheduled in the same clock cycle t₂ because they access different destinations",
      "correction": "cannot share the same clock cycle because one writes to MBR while the other reads from MBR",
      "distractorCorrections": [
        "cannot share the same clock cycle because both require the ALU adder simultaneously",
        "must execute before MAR ← [PC] in order to follow the proper sequence rule"
      ],
      "explanation": "Rule 2 (Avoid Read/Write Conflicts): a micro-operation reading from register X (MBR) cannot share a clock cycle with another writing to register X (MBR)."
    },
    {
      "id": "l10-tf-4",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Resource Conflict Rule & PC Increment",
      "slideRef": "Ch. 20, p. 12",
      "statement": "The micro-operation PC ← [PC] + I never causes an ALU resource conflict because it uses a dedicated incrementer inside the Memory Address Register.",
      "answer": false,
      "wrongSegment": "never causes an ALU resource conflict because it uses a dedicated incrementer inside the Memory Address Register",
      "correction": "involves addition and uses the ALU, so it cannot share a step with another addition if the ALU has only one adder",
      "distractorCorrections": [
        "bypasses the ALU by writing directly to the external data bus inside the Instruction Register",
        "never conflicts with any operation because it executes strictly during the Interrupt subcycle"
      ],
      "explanation": "Slide p. 12 explicitly notes: 'PC ← [PC] + I involves addition, and hence uses ALU.' Two additions cannot share a step with only 1 adder."
    },
    {
      "id": "l10-tf-5",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Indirect Subcycle Effect",
      "slideRef": "Ch. 20, p. 13",
      "statement": "After the Indirect subcycle completes (ending with IR-address ← [MBR]), the IR is in the same state as if direct addressing had been used.",
      "answer": true,
      "explanation": "Correct — t₁: MAR ← [IR-address], t₂: MBR ← Memory, t₃: IR-address ← [MBR] replaces the indirect pointer with the effective direct address."
    },
    {
      "id": "l10-tf-6",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Interrupt Subcycle Context Saving",
      "slideRef": "Ch. 20, p. 14",
      "statement": "During the 3-step Interrupt subcycle, the CPU micro-operations automatically save the entire register context (all general-purpose registers and flags) to main memory.",
      "answer": false,
      "wrongSegment": "the CPU micro-operations automatically save the entire register context (all general-purpose registers and flags)",
      "correction": "micro-operations only save PC; saving the full context is done by the interrupt handler routine (ISR)",
      "distractorCorrections": [
        "micro-operations save IR and AC only, leaving PC unsaved in main memory",
        "micro-operations clear the PC and halt the CPU until software restarts it"
      ],
      "explanation": "Slide p. 14 emphasizes: 'N.B. saving context is done by interrupt handler routine, not micro-ops.' The 3 minimal steps only store PC at save-address and load routine-address into PC."
    },
    {
      "id": "l10-tf-7",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "ISZ Conditional Skip Micro-operation",
      "slideRef": "Ch. 20, p. 16",
      "statement": "In the Execute subcycle of ISZ X (Increment and Skip if Zero), the conditional check 'if [MBR] == 0 then PC ← [PC] + 1' requires two separate micro-operations across steps t₄ and t₅.",
      "answer": false,
      "wrongSegment": "requires two separate micro-operations across steps t₄ and t₅",
      "correction": "counts as a single micro-operation executed during step t₄ alongside Memory ← [MBR]",
      "distractorCorrections": [
        "counts as a separate Interrupt subcycle that saves PC to memory location X",
        "is executed during step t₁ before reading the value of location X from memory"
      ],
      "explanation": "ISZ X takes 4 steps (t₁–t₄). In t₄, Memory ← [MBR] and the single conditional μop 'if [MBR] == 0 then PC ← [PC] + 1' both run."
    },
    {
      "id": "l10-tf-8",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "BSA X (Branch and Save Address)",
      "slideRef": "Ch. 20, p. 17",
      "statement": "The BSA X instruction saves the address of the instruction following BSA into memory location X and continues execution from location X + 1.",
      "answer": true,
      "explanation": "Correct — t₁: MAR ← [IR-address], MBR ← [PC]; t₂: PC ← [IR-address], Memory ← [MBR]; t₃: PC ← [PC] + 1."
    },
    {
      "id": "l10-tf-9",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "ICC Encoding & Transitions",
      "slideRef": "Ch. 20, p. 18",
      "diagramId": "l10-icc-flowchart",
      "diagramCaption": "Instruction Cycle Code (ICC) flowchart",
      "statement": "In the Instruction Cycle flowchart, ICC = 01 represents Interrupt and ICC = 11 represents Indirect.",
      "answer": false,
      "wrongSegment": "ICC = 01 represents Interrupt and ICC = 11 represents Indirect",
      "correction": "ICC = 01 represents Indirect and ICC = 11 represents Interrupt",
      "distractorCorrections": [
        "ICC = 01 represents Execute and ICC = 11 represents Fetch",
        "ICC = 01 represents Fetch and ICC = 11 represents Execute"
      ],
      "explanation": "The exact 2-bit ICC encoding is: 00 = Fetch, 01 = Indirect, 10 = Execute, 11 = Interrupt."
    },
    {
      "id": "l10-tf-10",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Single Internal CPU Bus ALU Execution",
      "slideRef": "Ch. 20, p. 23",
      "diagramId": "l10-single-bus",
      "diagramCaption": "Single internal CPU bus with temporary registers Y and Z",
      "statement": "With a single internal CPU bus, ADD X completes in 2 clock cycles because both AC and MBR can drive the bus into the ALU simultaneously.",
      "answer": false,
      "wrongSegment": "completes in 2 clock cycles because both AC and MBR can drive the bus into the ALU simultaneously",
      "correction": "takes 4 clock cycles using temporary registers Y and Z around the ALU",
      "distractorCorrections": [
        "takes 3 clock cycles because MAR and MBR bypass the internal bus entirely",
        "takes 6 clock cycles because IR must be re-fetched after every addition"
      ],
      "explanation": "A single bus carries only one value per step, so temp registers Y and Z buffer ALU input/output: t₁: MAR ← [IR-address]; t₂: MBR ← Memory, Y ← [AC]; t₃: Z ← [MBR] + [Y]; t₄: AC ← [Z]."
    },
    {
      "id": "l10-tf-11",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Hardwired vs. Microprogrammed Control Unit",
      "slideRef": "Ch. 20, p. 24 & 27",
      "statement": "In a Hardwired control unit, control signals are generated by a state machine circuit, which makes the design complex, difficult to test, and inflexible when adding new instructions.",
      "answer": true,
      "explanation": "Correct — Hardwired CU relies on fixed Boolean logic circuits, whereas a Microprogrammed CU generates control signals from a program similar to machine language."
    },
    {
      "id": "l10-tf-12",
      "lectureId": "lec10",
      "type": "tf",
      "topic": "Active Control Signals — CR vs. CW",
      "slideRef": "Ch. 20, p. 22",
      "statement": "In the Active Control Signals table, the Interrupt subcycle step t₃ (Memory ← [MBR]) activates the read control signal CR to transfer data from memory to MBR.",
      "answer": false,
      "wrongSegment": "activates the read control signal CR to transfer data from memory to MBR",
      "correction": "activates the write control signal CW (along with C₀ and C₁₂) to write MBR to memory",
      "distractorCorrections": [
        "activates the read control signal CR (along with C₂ and C₄) to copy PC into IR",
        "activates only C₁₄ with no system bus read or write control signal"
      ],
      "explanation": "Fetch/Indirect step t₂ (MBR ← Memory) activates C₀, CR, C₅. Interrupt step t₃ (Memory ← [MBR]) writes to memory, so it activates C₀, CW, C₁₂."
    },
    {
      "id": "l10-match-1",
      "lectureId": "lec10",
      "type": "match",
      "topic": "Simple Machine Registers",
      "slideRef": "Ch. 20, p. 9",
      "prompt": "Match each register in the simple machine model to its role.",
      "pairs": [
        { "id": "l10-m1-1", "left": "MAR", "right": "Specifies read/write address; connected to address bus" },
        { "id": "l10-m1-2", "left": "MBR", "right": "Holds data to write or last read; connected to data bus" },
        { "id": "l10-m1-3", "left": "PC", "right": "Holds address of next instruction to be fetched" },
        { "id": "l10-m1-4", "left": "IR", "right": "Holds last instruction fetched (currently executing)" },
        { "id": "l10-m1-5", "left": "AC", "right": "Acts as implicit operand register" }
      ],
      "explanation": "All Fetch, Indirect, Interrupt, and Execute micro-operation sequences operate on these five core registers."
    },
    {
      "id": "l10-match-2",
      "lectureId": "lec10",
      "type": "match",
      "topic": "ICC Encoding States",
      "slideRef": "Ch. 20, p. 18 & 26",
      "diagramId": "l10-icc-flowchart",
      "diagramCaption": "2-bit Instruction Cycle Code (ICC = PQ)",
      "prompt": "Match each 2-bit ICC (PQ) value to its subcycle and next possible state.",
      "pairs": [
        { "id": "l10-m2-1", "left": "ICC = 00", "right": "Fetch → transitions to 01 (if indirect) or 10" },
        { "id": "l10-m2-2", "left": "ICC = 01", "right": "Indirect → always transitions to 10 (Execute)" },
        { "id": "l10-m2-3", "left": "ICC = 10", "right": "Execute → transitions to 11 (enabled int) or 00" },
        { "id": "l10-m2-4", "left": "ICC = 11", "right": "Interrupt → always transitions to 00 (Fetch)" }
      ],
      "explanation": "PQ encodes the current subcycle in both the flowchart and the hardwired Boolean expressions."
    },
    {
      "id": "l10-match-3",
      "lectureId": "lec10",
      "type": "match",
      "topic": "Control Unit Inputs & Outputs",
      "slideRef": "Ch. 20, p. 19–20",
      "diagramId": "l10-cu-model",
      "diagramCaption": "Model of the Control Unit showing inputs and outputs",
      "prompt": "Match each Control Unit interface signal to its exact category and role.",
      "pairs": [
        { "id": "l10-m3-1", "left": "Clock (Input)", "right": "Times one μop (or parallel set) per clock cycle" },
        { "id": "l10-m3-2", "left": "Instruction Register (Input)", "right": "Supplies opcode determining which μops run" },
        { "id": "l10-m3-3", "left": "Flags (Input)", "right": "Reports CPU state and previous operation results" },
        { "id": "l10-m3-4", "left": "Control Signals from Bus (Input)", "right": "Brings interrupts and bus acknowledgements" },
        { "id": "l10-m3-5", "left": "Outputs (Internal & Bus)", "right": "Drives CPU data movement and memory/I/O modules" }
      ],
      "explanation": "The CU observes Clock, IR, Flags, and incoming bus signals, then outputs internal CPU and external control-bus signals."
    },
    {
      "id": "l10-match-4",
      "lectureId": "lec10",
      "type": "match",
      "topic": "Subcycle Micro-Operation Purposes",
      "slideRef": "Ch. 20, p. 11–14",
      "prompt": "Match each subcycle micro-operation step on the left with the exact role it performs on the right.",
      "pairs": [
        { "id": "l10-m4-1", "left": "Fetch t₁: MAR ← [PC]", "right": "Places next instruction address onto address bus" },
        { "id": "l10-m4-2", "left": "Fetch t₂: MBR ← Memory, PC ← [PC] + 1", "right": "Reads instruction word while advancing PC" },
        { "id": "l10-m4-3", "left": "Fetch t₃: IR ← [MBR]", "right": "Moves fetched instruction into IR for decoding" },
        { "id": "l10-m4-4", "left": "Indirect t₃: IR-address ← [MBR]", "right": "Replaces indirect pointer with effective address" },
        { "id": "l10-m4-5", "left": "Interrupt t₁: MBR ← [PC]", "right": "Stages return address in MBR before saving to memory" }
      ],
      "explanation": "Every subcycle micro-operation moves data step-by-step while respecting bus/register read-write conflict rules (e.g., MBR ← Memory and IR ← [MBR] cannot share the same cycle)."
    },
    {
      "id": "l10-match-5",
      "lectureId": "lec10",
      "type": "match",
      "topic": "Execute Subcycle Instruction Steps",
      "slideRef": "Ch. 20, p. 15–17",
      "prompt": "Match each example instruction to its step count and defining behavior.",
      "pairs": [
        { "id": "l10-m5-1", "left": "ADD X (dedicated paths)", "right": "3 steps; no overlap; AC ← [AC] + [MBR]" },
        { "id": "l10-m5-2", "left": "ADD X (single internal bus)", "right": "4 steps; uses temp registers Y and Z" },
        { "id": "l10-m5-3", "left": "ISZ X", "right": "4 steps; increments mem[X], skips next if 0" },
        { "id": "l10-m5-4", "left": "BSA X", "right": "3 steps; saves return PC at X, jumps to X + 1" }
      ],
      "explanation": "Every instruction has a unique Execute subcycle micro-operation sequence depending on the CPU's internal bus structure."
    },
    {
      "id": "l10-fill-1",
      "lectureId": "lec10",
      "type": "fill",
      "topic": "Micro-operation Definition",
      "slideRef": "Ch. 20, p. 7",
      "sentence": "A micro-operation (μop) is an _____ operation of the CPU; any instruction is carried out as a sequence of micro-operations.",
      "options": ["atomic", "indirect", "external", "relocatable"],
      "correctOption": "atomic",
      "explanation": "Each micro-operation does very little and represents an atomic (indivisible) operation inside the CPU."
    },
    {
      "id": "l10-fill-2",
      "lectureId": "lec10",
      "type": "fill",
      "topic": "Clock Cycle Grouping Rules",
      "slideRef": "Ch. 20, p. 12",
      "sentence": "The three rules for grouping micro-operations into clock cycles are: follow proper sequence, avoid _____ conflicts on the same register, and avoid resource conflicts.",
      "options": ["read/write", "cache/tag", "opcode/mode", "endian/word"],
      "correctOption": "read/write",
      "explanation": "You cannot read and write the same register in the same clock cycle (e.g., MBR ← Memory and IR ← [MBR])."
    },
    {
      "id": "l10-fill-3",
      "lectureId": "lec10",
      "type": "fill",
      "topic": "Single Internal CPU Bus Temporary Registers",
      "slideRef": "Ch. 20, p. 23",
      "diagramId": "l10-single-bus-masked",
      "diagramCaption": "Single internal CPU bus with temporary registers around ALU",
      "sentence": "When a CPU uses a single internal bus, temporary registers _____ are placed around the ALU to hold an input operand and capture the ALU output.",
      "options": ["Y and Z", "MAR and MBR", "PC and IR", "P and Q"],
      "correctOption": "Y and Z",
      "explanation": "Y holds one ALU input (e.g., [AC]) while the bus delivers the other operand ([MBR]), and Z captures the ALU result before sending it back over the bus."
    },
    {
      "id": "l10-fill-4",
      "lectureId": "lec10",
      "type": "fill",
      "topic": "Microprogrammed CU Definition",
      "slideRef": "Ch. 20, p. 24",
      "sentence": "Unlike a Hardwired CU that uses a state machine circuit, a _____ CU generates control signals using a program similar to machine language programs.",
      "options": ["Microprogrammed", "Direct-mapped", "Nested-interrupt", "Register-indirect"],
      "correctOption": "Microprogrammed",
      "explanation": "Slide p. 24 contrasts Hardwired (state machine circuit) with Microprogrammed (control signals generated by a program)."
    },
    {
      "id": "l10-fill-5",
      "lectureId": "lec10",
      "type": "fill",
      "topic": "Hardwired Boolean Expression for C₅",
      "slideRef": "Ch. 20, p. 26",
      "diagramId": "l10-hardwired",
      "diagramCaption": "Hardwired Control Unit with ICC (P, Q), Decoder (I₀..Iₖ), Timing (T₁..Tₙ)",
      "sentence": "Given PQ = 00 (Fetch), 01 (Indirect), 10 (Execute), 11 (Interrupt), the Boolean term P·Q'·(I₅ + I₈)·T₃ activates control signal C₅ during step T₃ of the _____ subcycle for ADD (I₅) or AND (I₈).",
      "options": ["Execute", "Fetch", "Indirect", "Interrupt"],
      "correctOption": "Execute",
      "explanation": "Because P = 1 and Q = 0 (PQ = 10), P·Q' selects the Execute subcycle, gated with opcode signals (I₅ + I₈) and timing pulse T₃."
    },
    {
      "id": "l10-mcq-1",
      "lectureId": "lec10",
      "type": "mcq",
      "topic": "Hardwired C₅ Boolean Expression",
      "slideRef": "Ch. 20, p. 26",
      "diagramId": "l10-hardwired",
      "diagramCaption": "Hardwired Control Unit core logic inputs",
      "prompt": "Suppose PQ = 00 (Fetch), 01 (Indirect), 10 (Execute), 11 (Interrupt). Signal C₅ must be active in T₂ of Fetch and Indirect, and in T₃ of Execute for ADD (I₅) and AND (I₈). Which Boolean expression is correct?",
      "options": [
        "C₅ = P·Q·T₂ + P'·Q'·(I₅ + I₈)·T₃",
        "C₅ = P'·Q'·T₂ + P'·Q·T₂ + P·Q'·(I₅ + I₈)·T₃",
        "C₅ = P'·Q'·T₁ + P'·Q·T₃ + P·Q·(I₅ + I₈)·T₂",
        "C₅ = P'·Q·T₂ + P·Q·T₂ + P'·Q'·(I₅·I₈)·T₃"
      ],
      "correctIndex": 1,
      "explanation": "Fetch is P'·Q' (active at T₂), Indirect is P'·Q (active at T₂), and Execute is P·Q' (active at T₃ for either I₅ OR I₈)."
    },
    {
      "id": "l10-mcq-2",
      "lectureId": "lec10",
      "type": "mcq",
      "topic": "Single Internal CPU Bus Step Trace",
      "slideRef": "Ch. 20, p. 23",
      "diagramId": "l10-single-bus",
      "diagramCaption": "Ch. 20, p. 23 — Single internal CPU bus with Temp Y & Z",
      "prompt": "In the single internal CPU bus organization, which sequence executes ADD X in 4 steps?",
      "options": [
        "t₁: MBR ← Memory; t₂: MAR ← [IR-address]; t₃: AC ← [AC]+[MBR]; t₄: PC ← [PC]+1",
        "t₁: Y ← [AC]; t₂: Z ← [Y]+[MBR]; t₃: MAR ← [IR-address]; t₄: AC ← [Z]",
        "t₁: MAR ← [IR-address], Y ← [AC]; t₂: AC ← [MBR]; t₃: Z ← [AC]; t₄: MBR ← [Z]",
        "t₁: MAR ← [IR-address]; t₂: MBR ← Memory, Y ← [AC]; t₃: Z ← [MBR]+[Y]; t₄: AC ← [Z]"
      ],
      "correctIndex": 3,
      "explanation": "MAR is loaded first (t₁), then Memory fills MBR while AC moves over the internal bus into Y (t₂), ALU adds MBR + Y into Z (t₃), and Z writes back to AC (t₄)."
    },
    {
      "id": "l10-mcq-3",
      "lectureId": "lec10",
      "type": "mcq",
      "topic": "ICC Next-State Transition",
      "slideRef": "Ch. 20, p. 18",
      "diagramId": "l10-icc-flowchart",
      "diagramCaption": "Instruction Cycle Code (ICC) flowchart",
      "prompt": "An instruction completes its Execute subcycle (ICC = 10) and an enabled interrupt is pending. What value is loaded into ICC next, and which subcycle follows that interrupt?",
      "options": [
        "ICC = 11 (Interrupt), which then sets ICC = 00 (Fetch)",
        "ICC = 01 (Indirect), which then sets ICC = 10 (Execute)",
        "ICC = 11 (Interrupt), which then sets ICC = 10 (Execute)",
        "ICC = 00 (Fetch), which then sets ICC = 11 (Interrupt)"
      ],
      "correctIndex": 0,
      "explanation": "After Execute, an enabled interrupt sets ICC = 11 (Setup interrupt); after Interrupt completes, it always resets ICC = 00 to fetch the first instruction of the ISR."
    },
    {
      "id": "l10-mcq-4",
      "lectureId": "lec10",
      "type": "mcq",
      "topic": "Problems with Hardwired Design",
      "slideRef": "Ch. 20, p. 27",
      "prompt": "Which set accurately summarizes the three main problems with a Hardwired Control Unit?",
      "options": [
        "Requires cache tags, consumes extra RAM, and cannot handle interrupts",
        "Relies on an external disk, slows down clock cycles, and omits the ALU",
        "Complex sequencing/μop logic, difficult to design and test, and inflexible (hard to add new instructions)",
        "Cannot decode opcodes, only supports 1-address instructions, and disables nested interrupts"
      ],
      "correctIndex": 2,
      "explanation": "Slide p. 27 lists: (1) Complex sequencing & micro-operation logic, (2) Difficult to design and test, (3) Inflexible design (difficult to add new instructions)."
    }
  ]
};

export default lec10;
