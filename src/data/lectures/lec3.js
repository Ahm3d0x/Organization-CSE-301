/**
 * Lecture 3: Ch. 3 Part 2 (Multiple Interrupts & Buses) & Ch. 12 (Instruction Sets)
 * Strictly grounded in Lecture3.pdf (CSE 301).
 * Distribution (order: T/F -> Matching -> Fill -> MCQ): 50 questions = 24 T/F (16 FALSE = 66.7%, 8 TRUE = 33.3%) + 6 Matching + 8 Fill + 12 MCQ
 */

const lec3 = {
  "id": "lec3",
  "shortLabel": "L3",
  "title": "Lecture 3",
  "subtitle": "Buses & Instruction Sets",
  "chapters": "Ch. 3 (Pt. 2) & Ch. 12",
  "questions": [
    {
      "id": "l3-tf-1",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Sequential Multiple Interrupts",
      "slideRef": "Ch. 3, p. 6–7",
      "diagramId": "l3-seq-interrupts",
      "diagramCaption": "Ch. 3, p. 7 — Sequential interrupt handling",
      "statement": "In the sequential (disable interrupts) approach to multiple interrupts, a higher-priority interrupt immediately preempts the currently executing interrupt handler.",
      "answer": false,
      "wrongSegment": "a higher-priority interrupt immediately preempts the currently executing interrupt handler",
      "correction": "further interrupts are disabled and remain pending until the current interrupt finishes",
      "distractorCorrections": [
        "interrupts are prioritized and nested by urgency level",
        "each incoming interrupt preempts the active handler immediately"
      ],
      "explanation": "Disabling interrupts handles them strictly in sequence as they occur. Immediate preemption by higher priority describes the nested (priority) approach."
    },
    {
      "id": "l3-tf-2",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Data Lines at Bus Level",
      "slideRef": "Ch. 3, p. 17",
      "diagramId": "l3-bus-scheme",
      "diagramCaption": "Ch. 3, p. 18 — Shared system bus lines",
      "statement": "At the system bus level, data lines distinguish between data values and instruction words using a separate dedicated hardware wire per bit.",
      "answer": false,
      "wrongSegment": "distinguish between data values and instruction words using a separate dedicated hardware wire per bit",
      "correction": "carry both with no difference between \"data\" and \"instruction\" at the bus level",
      "distractorCorrections": [
        "carry instructions on separate wires from numeric data",
        "tag each transfer with a dedicated opcode/data control bit"
      ],
      "explanation": "At the bus level, there is no distinction between data and instructions; data line width (8, 16, 32, 64 bits) is a key determinant of performance."
    },
    {
      "id": "l3-tf-3",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Bus Broadcast Nature",
      "slideRef": "Ch. 3, p. 16",
      "statement": "A bus is a communication pathway connecting two or more devices, typically operating by broadcast.",
      "answer": true,
      "explanation": "Correct — because multiple devices share the pathway, a signal transmitted on a bus is generally broadcast to all attached devices."
    },
    {
      "id": "l3-tf-4",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Control Lines vs. Address Lines",
      "slideRef": "Ch. 3, p. 17",
      "diagramId": "l3-bus-scheme",
      "diagramCaption": "Ch. 3, p. 18 — Shared system bus lines",
      "statement": "The width of the control lines determines the maximum memory capacity of a computer system.",
      "answer": false,
      "wrongSegment": "control lines",
      "correction": "address lines",
      "distractorCorrections": [
        "data lines",
        "power lines"
      ],
      "explanation": "Address line width sets maximum memory capacity (e.g., 16-bit → 64K). Control lines carry read/write, interrupt request, and clock timing signals."
    },
    {
      "id": "l3-tf-5",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Address-Count Trade-Offs",
      "slideRef": "Ch. 12, p. 29",
      "statement": "Using more explicit addresses per instruction results in simpler CPU hardware and more instructions per program.",
      "answer": false,
      "wrongSegment": "simpler CPU hardware and more instructions per program",
      "correction": "a more complex CPU and fewer instructions per program",
      "distractorCorrections": [
        "a simpler CPU and fewer instructions per program",
        "a more complex CPU and more instructions per program"
      ],
      "explanation": "More addresses → longer, more complex instructions, more complex CPU, and fewer instructions per program. Fewer addresses → simpler CPU and more instructions per program."
    },
    {
      "id": "l3-tf-6",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Types of Operands",
      "slideRef": "Ch. 12, p. 32",
      "statement": "In machine instructions, addresses are interpreted as unsigned integers representing pointers to memory locations.",
      "answer": true,
      "explanation": "Correct — the four operand types are Addresses (unsigned integers), Numbers, Characters (IRA/ASCII, EBCDIC), and Logical Data."
    },
    {
      "id": "l3-tf-7",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Bit Masking (Reset vs. Set)",
      "slideRef": "Ch. 12, p. 39",
      "statement": "To reset a specific group of bits to 0 while keeping other bits intact, apply the OR operation with 0 in the target positions and 1 elsewhere.",
      "answer": false,
      "wrongSegment": "OR",
      "correction": "AND",
      "distractorCorrections": [
        "XOR",
        "NOT"
      ],
      "explanation": "Resetting bits to 0 uses AND with 0s in target positions and 1s elsewhere. OR sets bits to 1 using 1s in target positions and 0s elsewhere."
    },
    {
      "id": "l3-tf-8",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Shift vs. Rotate",
      "slideRef": "Ch. 12, p. 40",
      "diagramId": "l3-shift-rotate",
      "diagramCaption": "Ch. 12, p. 40 — Right bit-movement patterns",
      "statement": "A logical right shift wraps the least significant bit around into the sign bit position on the left.",
      "answer": false,
      "wrongSegment": "logical right shift",
      "correction": "right rotate",
      "distractorCorrections": [
        "arithmetic right shift",
        "logical left shift"
      ],
      "explanation": "Rotate instructions wrap the shifted-out bit around to the opposite end. Logical right shift fills the vacated MSB with 0; arithmetic right shift preserves the sign bit S."
    },
    {
      "id": "l3-tf-9",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Arithmetic Right Shift",
      "slideRef": "Ch. 12, p. 40",
      "diagramId": "l3-shift-rotate",
      "diagramCaption": "Ch. 12, p. 40 — Right bit-movement patterns",
      "statement": "An arithmetic right shift preserves the sign bit (S) in the leftmost position while shifting the remaining bits one place to the right.",
      "answer": true,
      "explanation": "Correct — replicating/preserving sign bit S keeps signed two’s-complement numbers negative after shifting right."
    },
    {
      "id": "l3-tf-10",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Data Transfer Operations",
      "slideRef": "Ch. 12, p. 36",
      "statement": "In the common data transfer operations table, the Clear (reset) operation transfers a word of 1s to the destination.",
      "answer": false,
      "wrongSegment": "Clear (reset)",
      "correction": "Set",
      "distractorCorrections": [
        "Exchange",
        "Pop"
      ],
      "explanation": "Set transfers a word of 1s to the destination, whereas Clear (reset) transfers a word of 0s to the destination."
    },
    {
      "id": "l3-tf-11",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Nested Interrupts Scenario",
      "slideRef": "Ch. 3, p. 9",
      "diagramId": "l3-nested-interrupts",
      "diagramCaption": "Ch. 3, p. 9 — Nested interrupt arrival timeline",
      "statement": "In the nested interrupt example (P=2 at t=10, C=5 at t=15, D=4 at t=20), Disk (D) immediately preempts Communication (C) when D arrives at t=20.",
      "answer": false,
      "wrongSegment": "immediately preempts Communication (C) when D arrives at t=20",
      "correction": "waits until Communication (C) finishes at t=25 before running",
      "distractorCorrections": [
        "preempts Printer (P) immediately at t=20 after saving C",
        "waits until both Communication (C) and Printer (P) finish at t=30"
      ],
      "explanation": "Disk priority (4) is lower than Communication priority (5), so D waits until C ends at t=25, then runs from t=25 to t=35 because 4 > P’s priority (2)."
    },
    {
      "id": "l3-tf-12",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "CPU Connection Interface",
      "slideRef": "Ch. 3, p. 11",
      "diagramId": "l3-module-cpu",
      "diagramCaption": "Ch. 3, p. 11 — CPU module interface signals",
      "statement": "From an interconnection standpoint, the CPU reads instructions and data, writes out processed data, sends control signals to other units, and receives interrupts.",
      "answer": true,
      "explanation": "Correct — those are the four CPU connection functions shown on slide p. 11."
    },
    {
      "id": "l3-tf-13",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Bus Standards Classification",
      "slideRef": "Ch. 3, p. 15",
      "statement": "In the Lecture 3 bus examples, USB is classified as an internal bus and SATA is classified as an external bus.",
      "answer": false,
      "wrongSegment": "USB is classified as an internal bus and SATA is classified as an external bus",
      "correction": "SATA is classified as an internal bus and USB is classified as an external bus",
      "distractorCorrections": [
        "both USB and SATA are classified as external buses only",
        "PCI is classified as an external bus and USB is internal/external"
      ],
      "explanation": "Internal buses: PCI, SATA. External bus: USB. Internal/external bus: SCSI."
    },
    {
      "id": "l3-tf-14",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Types of Instructions",
      "slideRef": "Ch. 12, p. 24",
      "statement": "In the four instruction categories, memory instructions are classified as Data movement and I/O instructions are classified as Data storage.",
      "answer": false,
      "wrongSegment": "memory instructions are classified as Data movement and I/O instructions are classified as Data storage",
      "correction": "memory instructions are classified as Data storage and I/O instructions are classified as Data movement",
      "distractorCorrections": [
        "both memory and I/O instructions belong to Data processing",
        "jump and branch instructions belong to Data storage"
      ],
      "explanation": "Data storage = memory instructions; Data movement = I/O instructions; Data processing = arithmetic/logic; Program flow control = jump/branch."
    },
    {
      "id": "l3-tf-15",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Fewer Addresses Trade-Off",
      "slideRef": "Ch. 12, p. 29",
      "statement": "Instructions with fewer explicit addresses are shorter and faster to fetch on a less complex CPU, but typically require more instructions per program.",
      "answer": true,
      "explanation": "Correct — shorter primitive instructions simplify the CPU and fetch faster, at the cost of needing more instructions per program."
    },
    {
      "id": "l3-tf-16",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Opcode vs. Operand Trade-Off",
      "slideRef": "Ch. 12, p. 34",
      "statement": "Specifying data movement type and data size inside the opcode (as in IBM EAS/390) produces a single general instruction and is therefore easiest to program.",
      "answer": false,
      "wrongSegment": "produces a single general instruction and is therefore easiest to program",
      "correction": "creates many distinct instructions for each movement/size, making it harder to program",
      "distractorCorrections": [
        "uses a single opcode for all data sizes, making instructions less compact",
        "encodes transfer widths inside control lines instead of opcode or operand fields"
      ],
      "explanation": "IBM EAS/390 encodes size/location inside the opcode (many opcodes → hard to program). VAX/x86 encode it in operands (1 instruction per size → less compact)."
    },
    {
      "id": "l3-tf-17",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Logical Operations Table",
      "slideRef": "Ch. 12, p. 38",
      "statement": "The Test logical operation checks a specified condition and sets status flag(s) based on the outcome.",
      "answer": true,
      "explanation": "Correct — Test checks a condition and sets flags; Compare compares two or more operands and sets flags."
    },
    {
      "id": "l3-tf-18",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Bit Masking with OR",
      "slideRef": "Ch. 12, p. 39",
      "statement": "To set a specific group of bits to 1 using the OR operation, the mask must contain 0 for each bit to be set and 1 otherwise.",
      "answer": false,
      "wrongSegment": "0 for each bit to be set and 1 otherwise",
      "correction": "1 for each bit to be set and 0 otherwise",
      "distractorCorrections": [
        "1 for each bit to be cleared and 0 otherwise",
        "0 for each bit to be set and 0 otherwise"
      ],
      "explanation": "x OR 1 = 1 (sets target bit); x OR 0 = x (preserves untouched bits). The 0-target/1-other pattern is used with AND to reset bits."
    },
    {
      "id": "l3-tf-19",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Single Bus Problems",
      "slideRef": "Ch. 3, p. 19",
      "statement": "Attaching many devices to a single bus degrades performance primarily because each extra device reduces the number of address lines.",
      "answer": false,
      "wrongSegment": "reduces the number of address lines",
      "correction": "increases bus length (propagation delay) and aggregate transfer demand (speed bottleneck)",
      "distractorCorrections": [
        "removes broadcast capability and disables memory reads",
        "forces all data transfers to use 8-bit character encoding"
      ],
      "explanation": "Slide p. 19 cites two single-bus problems: longer bus length → greater propagation delay, and high aggregate demand → bus speed bottleneck."
    },
    {
      "id": "l3-tf-20",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "IBM EAS/390 Mnemonics",
      "slideRef": "Ch. 12, p. 35",
      "statement": "In the IBM EAS/390 data transfer table, L transfers 32 bits from memory to a register, whereas LR transfers 32 bits from register to register.",
      "answer": true,
      "explanation": "Correct — L = Load (32-bit mem → reg) and LR = Load Register (32-bit reg → reg)."
    },
    {
      "id": "l3-tf-21",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Arithmetic Left vs. Right Shift",
      "slideRef": "Ch. 12, p. 40",
      "diagramId": "l3-shift-rotate",
      "diagramCaption": "Ch. 12, p. 40 — Right bit-movement patterns",
      "statement": "In the Shift and Rotate Operations diagram, Arithmetic right shift shifts a 0 into the rightmost bit position while preserving sign bit S on the left.",
      "answer": false,
      "wrongSegment": "Arithmetic right shift",
      "correction": "Arithmetic left shift",
      "distractorCorrections": [
        "Logical right shift",
        "Right rotate"
      ],
      "explanation": "Arithmetic left shift moves bits left (0 enters on the right) while keeping sign bit S untouched; Arithmetic right shift replicates S on the left."
    },
    {
      "id": "l3-tf-22",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "2-Address Temp Operand Reason",
      "slideRef": "Ch. 12, p. 26",
      "statement": "In the 2-address program for Y = (A − B)/(C + D × E), the instruction MOVE T, D is inserted solely to eliminate the need for a DIV instruction.",
      "answer": false,
      "wrongSegment": "eliminate the need for a DIV instruction",
      "correction": "avoid altering source operand D when executing MPY",
      "distractorCorrections": [
        "convert 2-address format into 0-address stack format",
        "reduce the total instruction count from 6 to 4"
      ],
      "explanation": "Executing \"MPY D, E\" directly would overwrite D; copying D into temporary T (MOVE T, D; MPY T, E) preserves D."
    },
    {
      "id": "l3-tf-23",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "Maximum Addresses per Instruction",
      "slideRef": "Ch. 12, p. 25",
      "statement": "A binary arithmetic or logic instruction needs at most four explicit references (two sources, one result, and one next instruction), which is why architectures make some implicit.",
      "answer": true,
      "explanation": "Correct — specifying all 4 addresses makes instructions too long, so most machines use 1-, 2-, or 3-address formats with PC holding the next instruction implicitly."
    },
    {
      "id": "l3-tf-24",
      "lectureId": "lec3",
      "type": "tf",
      "topic": "DMA Transfer Pair",
      "slideRef": "Ch. 3, p. 14",
      "statement": "Among the six interconnection transfer types, transfers between CPU and I/O are collectively handled by Direct Memory Access (DMA).",
      "answer": false,
      "wrongSegment": "CPU and I/O",
      "correction": "I/O and memory",
      "distractorCorrections": [
        "CPU and memory",
        "register and cache"
      ],
      "explanation": "Slide p. 14 brackets the last two transfers — I/O to memory and memory to I/O — as Direct Memory Access (DMA)."
    },
    {
      "id": "l3-match-1",
      "lectureId": "lec3",
      "type": "match",
      "topic": "Bus Standards & Transfer Types",
      "slideRef": "Ch. 3, p. 14–17",
      "prompt": "Match each bus or interconnection item on the left with its correct role or category on the right.",
      "pairs": [
        {
          "id": "l3m1-1",
          "left": "PCI and SATA",
          "right": "Internal buses"
        },
        {
          "id": "l3m1-2",
          "left": "USB",
          "right": "External bus"
        },
        {
          "id": "l3m1-3",
          "left": "SCSI",
          "right": "Internal and external bus"
        },
        {
          "id": "l3m1-4",
          "left": "I/O ↔ Memory transfer",
          "right": "Direct Memory Access (DMA)"
        },
        {
          "id": "l3m1-5",
          "left": "Data line width",
          "right": "Key determinant of bus performance"
        }
      ],
      "explanation": "Know the bus examples (PCI/SATA internal, USB external, SCSI both), DMA transfers (I/O↔Memory), and that data width affects performance while address width sets memory capacity."
    },
    {
      "id": "l3-match-2",
      "lectureId": "lec3",
      "type": "match",
      "topic": "Logical, Bit-Masking & Shift Rules",
      "slideRef": "Ch. 12, p. 36–40",
      "prompt": "Match each instruction operation on the left with its exact behavior on the right.",
      "pairs": [
        {
          "id": "l3m2-1",
          "left": "AND mask (0 targets, 1 rest)",
          "right": "Reset specific bits to 0"
        },
        {
          "id": "l3m2-2",
          "left": "OR mask (1 targets, 0 rest)",
          "right": "Set specific bits to 1"
        },
        {
          "id": "l3m2-3",
          "left": "XOR mask (1 targets, 0 rest)",
          "right": "Toggle (invert) specific bits"
        },
        {
          "id": "l3m2-4",
          "left": "Arithmetic right shift",
          "right": "Shifts right while preserving sign bit S"
        },
        {
          "id": "l3m2-5",
          "left": "Left / Right rotate",
          "right": "Shifts operand with wraparound end"
        }
      ],
      "explanation": "AND clears with 0, OR sets with 1, XOR toggles with 1; Arithmetic right shift preserves sign bit S, and Rotate wraps bits around."
    },
    {
      "id": "l3-match-3",
      "lectureId": "lec3",
      "type": "match",
      "topic": "Instruction Types & Design Issues",
      "slideRef": "Ch. 12, p. 24 & 30",
      "prompt": "Match each instruction category or design issue on the left with its correct definition on the right.",
      "pairs": [
        {
          "id": "l3m3-1",
          "left": "Data processing",
          "right": "Arithmetic and logic instructions"
        },
        {
          "id": "l3m3-2",
          "left": "Data storage",
          "right": "Memory instructions"
        },
        {
          "id": "l3m3-3",
          "left": "Data movement",
          "right": "I/O instructions"
        },
        {
          "id": "l3m3-4",
          "left": "Program flow control",
          "right": "Jump and branch instructions"
        },
        {
          "id": "l3m3-5",
          "left": "Operation repertoire",
          "right": "Number of operations and their complexity"
        }
      ],
      "explanation": "Pair all four instruction types accurately with the key ISA design issues on slide p. 30."
    },
    {
      "id": "l3-match-4",
      "lectureId": "lec3",
      "type": "match",
      "topic": "Data Transfer & Logical Ops",
      "slideRef": "Ch. 12, p. 36–38",
      "prompt": "Match each common operation on the left with its exact description from Lecture 3.",
      "pairs": [
        {
          "id": "l3m4-1",
          "left": "Exchange",
          "right": "Swap contents of source and destination"
        },
        {
          "id": "l3m4-2",
          "left": "Push",
          "right": "Transfer word from source to top of stack"
        },
        {
          "id": "l3m4-3",
          "left": "Pop",
          "right": "Transfer word from top of stack to destination"
        },
        {
          "id": "l3m4-4",
          "left": "Compare",
          "right": "Compare operands and set status flag(s)"
        },
        {
          "id": "l3m4-5",
          "left": "Set Control Variables",
          "right": "Protection, interrupt handling, and timer control"
        }
      ],
      "explanation": "All five definitions appear verbatim in the Data Transfer and Logical Common Operations tables of Ch. 12."
    },
    {
      "id": "l3-match-5",
      "lectureId": "lec3",
      "type": "match",
      "topic": "IBM EAS/390 Data Transfer Mnemonics",
      "slideRef": "Ch. 12, p. 35",
      "prompt": "Match each IBM EAS/390 mnemonic on the left with its exact transfer size and direction on the right.",
      "pairs": [
        {
          "id": "l3m5-1",
          "left": "L",
          "right": "32-bit load: memory → register"
        },
        {
          "id": "l3m5-2",
          "left": "LH",
          "right": "16-bit halfword load: memory → register"
        },
        {
          "id": "l3m5-3",
          "left": "LR",
          "right": "32-bit load: register → register"
        },
        {
          "id": "l3m5-4",
          "left": "STC",
          "right": "8-bit character store: register → memory"
        },
        {
          "id": "l3m5-5",
          "left": "STD",
          "right": "64-bit long FP store: FP reg → memory"
        }
      ],
      "explanation": "IBM EAS/390 encodes size and source/destination inside each mnemonic (harder to program than VAX/x86)."
    },
    {
      "id": "l3-match-6",
      "lectureId": "lec3",
      "type": "match",
      "topic": "Operands, Shifts & Unary Ops",
      "slideRef": "Ch. 12, p. 22, 32, 37, 40",
      "prompt": "Match each Lecture 3 term on the left with its exact definition or behavior on the right.",
      "pairs": [
        {
          "id": "l3m6-1",
          "left": "Next instruction ref",
          "right": "Usually implicit (from PC)"
        },
        {
          "id": "l3m6-2",
          "left": "Logical data",
          "right": "Bit-oriented array of true/false values"
        },
        {
          "id": "l3m6-3",
          "left": "Negate (−a)",
          "right": "Arithmetic unary sign inversion"
        },
        {
          "id": "l3m6-4",
          "left": "Logical right shift",
          "right": "Shifts right and inserts 0 at MSB"
        },
        {
          "id": "l3m6-5",
          "left": "Set operation",
          "right": "Transfers a word of 1s to destination"
        }
      ],
      "explanation": "Review these core Ch. 12 definitions alongside the 4 operand types and 6 shift/rotate diagrams."
    },
    {
      "id": "l3-fill-1",
      "lectureId": "lec3",
      "type": "fill",
      "topic": "Nested Interrupts Scenario",
      "slideRef": "Ch. 3, p. 9",
      "diagramId": "l3-nested-interrupts",
      "diagramCaption": "Ch. 3, p. 9 — Nested interrupt arrival timeline",
      "sentence": "In the nested interrupt example (P=2 at t=10, C=5 at t=15, D=4 at t=20; 10-unit ISRs), the Printer ISR finally finishes and returns to the user program at t = _____.",
      "options": [
        "40",
        "35",
        "30",
        "25"
      ],
      "correctOption": "40",
      "explanation": "Three ISRs of 10 time units each start after t=10, so the last remaining portion of P completes at 10 + 10 + 10 + 10 = t = 40."
    },
    {
      "id": "l3-fill-2",
      "lectureId": "lec3",
      "type": "fill",
      "topic": "Bus Lines",
      "slideRef": "Ch. 3, p. 17",
      "diagramId": "l3-bus-scheme",
      "diagramCaption": "Ch. 3, p. 18 — Shared system bus lines",
      "sentence": "In a system bus, memory read/write signals, interrupt requests, and clock signals travel over the _____ lines.",
      "options": [
        "control",
        "address",
        "data",
        "power"
      ],
      "correctOption": "control",
      "explanation": "Control lines carry control and timing information, address lines identify source/destination, and data lines carry the transferred word."
    },
    {
      "id": "l3-fill-3",
      "lectureId": "lec3",
      "type": "fill",
      "topic": "IRA / ASCII Width",
      "slideRef": "Ch. 12, p. 32",
      "sentence": "IRA (ASCII) represents characters using a _____-bit code, with an optional 8th bit available for parity.",
      "options": [
        "7",
        "8",
        "6",
        "16"
      ],
      "correctOption": "7",
      "explanation": "IRA (ASCII) is a 7-bit character code (+ optional 8th parity bit), while EBCDIC is an 8-bit code."
    },
    {
      "id": "l3-fill-4",
      "lectureId": "lec3",
      "type": "fill",
      "topic": "2-Address Instruction Template",
      "slideRef": "Ch. 12, p. 26–27",
      "sentence": "In a 2-address format, one address doubles as both operand and result (template: a = a + b), which requires _____ storage to avoid overwriting needed source values.",
      "options": [
        "temporary",
        "external I/O",
        "read-only",
        "parity"
      ],
      "correctOption": "temporary",
      "explanation": "For example, in Y = (A − B)/(C + D × E), executing MPY D, E directly would alter D, so a temporary location T is used (MOVE T, D; MPY T, E)."
    },
    {
      "id": "l3-fill-5",
      "lectureId": "lec3",
      "type": "fill",
      "topic": "Bit Masking Calculation",
      "slideRef": "Ch. 12, p. 39",
      "sentence": "Applying bitwise AND to the byte 10110110 with the mask 11110000 resets the lower 4 bits and produces _____.",
      "options": [
        "10110000",
        "11110110",
        "01000110",
        "10111111"
      ],
      "correctOption": "10110000",
      "explanation": "ANDing with 1 preserves the upper 4 bits (1011) and ANDing with 0 clears the lower 4 bits (0000) → 10110000."
    },
    {
      "id": "l3-fill-6",
      "lectureId": "lec3",
      "type": "fill",
      "topic": "Character Encoding",
      "slideRef": "Ch. 12, p. 32",
      "sentence": "The 8-bit character encoding traditionally used on IBM mainframes is known as _____.",
      "options": [
        "EBCDIC",
        "IRA (ASCII)",
        "BCD",
        "Unicode-32"
      ],
      "correctOption": "EBCDIC",
      "explanation": "EBCDIC is an 8-bit IBM mainframe character code; IRA (ASCII) is a 7-bit code with an optional 8th parity bit."
    },
    {
      "id": "l3-fill-7",
      "lectureId": "lec3",
      "type": "fill",
      "topic": "Arithmetic Operations",
      "slideRef": "Ch. 12, p. 37",
      "sentence": "Among unary arithmetic operations, the operation defined as \"if a < 0 then −a else a\" is called _____.",
      "options": [
        "Absolute",
        "Negate",
        "Decrement",
        "Complement"
      ],
      "correctOption": "Absolute",
      "explanation": "Slide p. 37 lists Increment (a++), Decrement (a--), Negate (−a), and Absolute (if a<0 then −a else a)."
    },
    {
      "id": "l3-fill-8",
      "lectureId": "lec3",
      "type": "fill",
      "topic": "Operand Reference Locations",
      "slideRef": "Ch. 12, p. 22",
      "sentence": "A source or result operand in a machine instruction may be located in Immediate value, Main memory, CPU register, or _____.",
      "options": [
        "I/O device",
        "Control memory",
        "Clock generator",
        "Parity checker"
      ],
      "correctOption": "I/O device",
      "explanation": "Slide p. 22 lists four operand reference types: Immediate, Main memory, CPU register, and I/O device (or MM address if memory-mapped I/O)."
    },
    {
      "id": "l3-mcq-1",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Nested Multiple Interrupts",
      "slideRef": "Ch. 3, p. 9",
      "diagramId": "l3-nested-interrupts",
      "diagramCaption": "Ch. 3, p. 9 — Nested interrupt arrival timeline",
      "codeBlock": "Priorities: Printer (P)=2, Disk (D)=4, Comm (C)=5  |  ISR = 10 units\nArrivals:   P @ t=10,  C @ t=15,  D @ t=20",
      "prompt": "In the nested interrupt scenario above, when does the Disk (D) ISR begin and finish executing?",
      "options": [
        "Starts at t=20 and finishes at t=30",
        "Starts at t=25 and finishes at t=35",
        "Starts at t=30 and finishes at t=40",
        "Starts at t=15 and finishes at t=25"
      ],
      "correctIndex": 1,
      "explanation": "P starts at t=10. At t=15, C (priority 5 > 2) preempts P and runs until t=25. D arrives at t=20 but waits because 4 < 5. At t=25, D (4 > 2) runs until t=35, then P resumes until t=40."
    },
    {
      "id": "l3-mcq-4",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Address Lines & Capacity",
      "slideRef": "Ch. 3, p. 17",
      "prompt": "The Intel 8080 uses a 16-bit address bus. What maximum memory address space does that width determine?",
      "options": [
        "16K locations",
        "32K locations",
        "64K locations",
        "128K locations"
      ],
      "correctIndex": 2,
      "explanation": "Address line width sets maximum addressable memory capacity: 2¹⁶ = 65,536 = 64K locations."
    },
    {
      "id": "l3-mcq-7",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Number of Addresses",
      "slideRef": "Ch. 12, p. 26",
      "prompt": "When evaluating Y = (A − B) / (C + D × E), how many instructions are required in 3-address, 2-address, and 1-address formats respectively?",
      "options": [
        "4, 6, and 8 instructions",
        "3, 5, and 7 instructions",
        "4, 5, and 9 instructions",
        "6, 4, and 8 instructions"
      ],
      "correctIndex": 0,
      "explanation": "On slide p. 26: 3-address uses 4 instructions, 2-address uses 6 instructions (needing MOVE T,D to avoid altering D), and 1-address uses 8 instructions (implicit AC)."
    },
    {
      "id": "l3-mcq-14",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Memory Module Connection",
      "slideRef": "Ch. 3, p. 12",
      "diagramId": "l3-module-memory",
      "diagramCaption": "Ch. 3, p. 12 — Memory module interface signals",
      "prompt": "Which combination accurately describes the signals entering and leaving a Main Memory module of N words?",
      "options": [
        "Receives interrupt signals; sends opcode mnemonics",
        "Receives clock ticks only; sends peripheral port numbers",
        "Receives external device commands; sends CPU control signals",
        "Receives Read/Write control signals, Address, and Data (on write); sends Data (on read)"
      ],
      "correctIndex": 3,
      "explanation": "Memory receives Read/Write signals, location addresses, and write data, and sends stored data outward during read operations."
    },
    {
      "id": "l3-mcq-12",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Sequential Multiple Interrupts",
      "slideRef": "Ch. 3, p. 6–7",
      "diagramId": "l3-seq-interrupts",
      "diagramCaption": "Ch. 3, p. 7 — Sequential interrupt handling",
      "prompt": "Under the sequential (disable interrupts) scheme, if interrupt X is running its handler when interrupt Y occurs, what happens next?",
      "options": [
        "Interrupt Y immediately preempts handler X.",
        "Interrupt Y is permanently discarded by the CPU.",
        "Interrupt Y stays pending until handler X finishes and re-enables interrupts; then control returns to the user program before entering handler Y.",
        "Both handlers execute simultaneously on the same single-core bus."
      ],
      "correctIndex": 2,
      "explanation": "In sequential handling, further interrupts are disabled during handler X. Once X finishes and re-enables interrupts, the pending interrupt Y is checked and handled in sequence."
    },
    {
      "id": "l3-mcq-11",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Bit Masking",
      "slideRef": "Ch. 12, p. 39",
      "prompt": "Which logical operation and mask bit pattern should be used to TOGGLE (invert) a specific group of bits while leaving all other bits unchanged?",
      "options": [
        "XOR with 1 for each bit to invert and 0 otherwise",
        "AND with 0 for each bit to invert and 1 otherwise",
        "OR with 1 for each bit to invert and 0 otherwise",
        "AND with 1 for each bit to invert and 0 otherwise"
      ],
      "correctIndex": 0,
      "explanation": "Bit masking rules: AND resets with 0 (1 keeps); OR sets with 1 (0 keeps); XOR toggles/inverts with 1 (0 keeps)."
    },
    {
      "id": "l3-mcq-17",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Instruction Representation",
      "slideRef": "Ch. 12, p. 23",
      "diagramId": "l3-inst-16bit-format",
      "diagramCaption": "Ch. 12, p. 23 — 16-bit instruction fields",
      "prompt": "In a symbolic representation of a machine instruction such as ADD R1, Y, what are \"ADD\" and \"Y\" called respectively?",
      "options": [
        "Parity bit and control line",
        "Mnemonic (opcode) and symbolic name (operand)",
        "Register file and stack frame",
        "Immediate constant and bus width"
      ],
      "correctIndex": 1,
      "explanation": "Programmers write opcodes symbolically as mnemonics (e.g., ADD, SUB, LOAD) and operands as symbolic names (e.g., Y = 514). During execution, the binary instruction is read from IR."
    },
    {
      "id": "l3-mcq-10",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Opcode vs. Operand Specification",
      "slideRef": "Ch. 12, p. 34",
      "prompt": "What is the main disadvantage of specifying data movement type and data size inside the operand fields (as in VAX and x86) rather than inside distinct opcodes (as in IBM EAS/390)?",
      "options": [
        "It makes the processor unable to access main memory.",
        "It prevents using registers for arithmetic operations.",
        "It requires rewiring the hardware to change programs.",
        "Instructions become less compact (longer encoding)."
      ],
      "correctIndex": 3,
      "explanation": "Encoding movement details inside the opcode (IBM EAS/390) creates many instructions (hard to program). Encoding them in the operand (VAX/x86) uses 1 instruction per size, making instructions less compact."
    },
    {
      "id": "l3-mcq-19",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Sequential Interrupt Handling",
      "slideRef": "Ch. 3 Sheet, Q1",
      "codeBlock": "8 lines (0–7), lower # = higher priority  |  Handler = 10 time units\nArrivals: INT 2 @ t=3 | INT 5 @ t=7 | INT 1 @ t=11 | INT 4 @ t=13 | INT 0 @ t=25",
      "prompt": "In Case #1 (interrupts are disabled during handler execution, and the highest-priority pending interrupt is picked next), in which order does the processor finish executing the handlers?",
      "options": [
        "None of the above (actual order: 2, 1, 4, 0, 5)",
        "0, 1, 2, 4, 5",
        "2, 5, 1, 4, 0",
        "5, 4, 2, 1, 0"
      ],
      "correctIndex": 0,
      "explanation": "INT 2 runs [3, 13] while 5, 1, and 4 arrive. At t=13, pending = {1, 4, 5} → INT 1 runs [13, 23]. At t=23, pending = {4, 5} → INT 4 runs [23, 33] while 0 arrives at t=25. At t=33, pending = {0, 5} → INT 0 runs [33, 43], then INT 5 runs [43, 53]. Finish order: 2, 1, 4, 0, 5."
    },
    {
      "id": "l3-mcq-20",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Nested Interrupt Finish Order",
      "slideRef": "Ch. 3 Sheet, Q2",
      "codeBlock": "8 lines (0–7), lower # = higher priority  |  Handler = 10 time units\nArrivals: INT 2 @ t=3 | INT 5 @ t=7 | INT 1 @ t=11 | INT 4 @ t=13 | INT 0 @ t=25",
      "prompt": "In Case #2 (interrupts stay enabled during handler execution — nested/preemptive), in which order does the processor finish executing the handlers?",
      "options": [
        "0, 1, 2, 4, 5",
        "5, 4, 2, 1, 0",
        "1, 2, 0, 4, 5",
        "2, 1, 4, 0, 5"
      ],
      "correctIndex": 2,
      "explanation": "INT 2 starts t=3 (8 done by t=11, 2 left); INT 1 preempts [11, 21] (1st); INT 2 resumes [21, 23] (2nd); INT 4 starts t=23 (2 done by t=25, 8 left); INT 0 preempts [25, 35] (3rd); INT 4 resumes [35, 43] (4th); INT 5 runs [43, 53] (5th). Finish order: 1, 2, 0, 4, 5."
    },
    {
      "id": "l3-mcq-21",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Nested Interrupt Timing",
      "slideRef": "Ch. 3 Sheet, Q3",
      "codeBlock": "8 lines (0–7), lower # = higher priority  |  Handler = 10 time units\nArrivals: INT 2 @ t=3 | INT 5 @ t=7 | INT 1 @ t=11 | INT 4 @ t=13 | INT 0 @ t=25",
      "prompt": "In Case #2 (interrupts stay enabled during handler execution), which points in time mark the start and end of handling Interrupt 2?",
      "options": [
        "3 and 13",
        "3 and 23",
        "3 and 53",
        "3 and 21"
      ],
      "correctIndex": 1,
      "explanation": "INT 2 starts at t=3, runs 8 units until INT 1 preempts it at t=11, waits while INT 1 executes [11, 21], then resumes for its remaining 2 units from t=21 to t=23."
    },
    {
      "id": "l3-mcq-22",
      "lectureId": "lec3",
      "type": "mcq",
      "topic": "Nested Interrupt Depth",
      "slideRef": "Ch. 3 Sheet, Q4",
      "codeBlock": "8 lines (0–7), lower # = higher priority  |  Handler = 10 time units\nArrivals: INT 2 @ t=3 | INT 5 @ t=7 | INT 1 @ t=11 | INT 4 @ t=13 | INT 0 @ t=25",
      "prompt": "In Case #2 (interrupts stay enabled during handler execution), what is the maximum number of nested interrupts active at any point in the timeline?",
      "options": [
        "1",
        "3",
        "4",
        "2"
      ],
      "correctIndex": 3,
      "explanation": "The nesting depth reaches 2 twice: during [11, 21] when INT 1 nests inside suspended INT 2, and during [25, 35] when INT 0 nests inside suspended INT 4."
    }
  ]
};

export default lec3;
