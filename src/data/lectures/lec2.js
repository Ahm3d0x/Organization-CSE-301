/**
 * Lecture 2: Ch. 3 A Top-Level View of Computer Function and Interconnection
 * Strictly grounded in Lecture2.pdf (CSE 301).
 * Distribution (order: T/F -> Matching -> Fill -> MCQ): 47 questions = 22 T/F (15 FALSE = 68.2%, 7 TRUE = 31.8%) + 6 Matching + 8 Fill + 11 MCQ
 */

const lec2 = {
  "id": "lec2",
  "shortLabel": "L2",
  "title": "Lecture 2",
  "subtitle": "Computer Function & Interrupts",
  "chapters": "Ch. 3",
  "questions": [
    {
      "id": "l2-tf-1",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Von Neumann Concept",
      "slideRef": "Ch. 3, p. 6",
      "statement": "In the Von Neumann architecture, data and instructions are stored in separate read-only and data memories.",
      "answer": false,
      "wrongSegment": "separate read-only and data memories",
      "correction": "a single read-write memory",
      "distractorCorrections": [
        "separate instruction and data memories (Harvard)",
        "a single read-only instruction memory"
      ],
      "explanation": "The first concept of the Von Neumann (Princeton) architecture is that data and instructions share a single read-write memory."
    },
    {
      "id": "l2-tf-2",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Von Neumann Addressing",
      "slideRef": "Ch. 3, p. 6",
      "statement": "In the Von Neumann design, memory contents are addressable by location without regard to the type of data contained there.",
      "answer": true,
      "explanation": "Correct — the same memory location can be interpreted as an instruction or data depending on the cycle accessing it."
    },
    {
      "id": "l2-tf-3",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "CPU Registers",
      "slideRef": "Ch. 3, p. 11",
      "diagramId": "l2-cpu-registers",
      "diagramCaption": "Ch. 3, p. 11 — CPU registers & System Bus",
      "statement": "The MBR specifies the address in memory for the next read or write operation performed by the CPU.",
      "answer": false,
      "wrongSegment": "MBR",
      "correction": "MAR",
      "distractorCorrections": [
        "IR",
        "I/O BR"
      ],
      "explanation": "MAR (Memory Address Register) holds the target memory address; MBR (Memory Buffer Register) holds the data being written to or read from memory."
    },
    {
      "id": "l2-tf-4",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Hypothetical Machine Format",
      "slideRef": "Ch. 3, p. 16",
      "diagramId": "l2-hypo-formats",
      "diagramCaption": "Ch. 3, p. 16 — Hypothetical 16-bit instruction & integer formats",
      "statement": "With the 16-bit instruction format shown below (4-bit opcode in bits 0–3 and 12-bit address in bits 4–15), the address field can reference up to 2,048 distinct memory words.",
      "answer": false,
      "wrongSegment": "2,048 distinct memory words",
      "correction": "4,096 distinct memory words",
      "distractorCorrections": [
        "1,024 distinct memory words",
        "65,536 distinct memory words"
      ],
      "explanation": "A 12-bit address field (bits 4–15) can address 2¹² = 4,096 distinct memory words (000₁₆–FFF₁₆), not 2,048 (which is 2¹¹). The 4-bit opcode encodes 2⁴ = 16 distinct operations."
    },
    {
      "id": "l2-tf-5",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Hypothetical Integer Format",
      "slideRef": "Ch. 3, p. 16",
      "diagramId": "l2-hypo-formats",
      "diagramCaption": "Ch. 3, p. 16 — Hypothetical 16-bit instruction & integer formats",
      "statement": "With the sign-magnitude integer format shown below (1 sign bit at position 0 and 15 magnitude bits at positions 1–15), the largest positive integer it can represent is 2¹⁵ − 1 (32,767).",
      "answer": true,
      "explanation": "Correct — bit 0 holds the sign (S), leaving 15 magnitude bits (bits 1–15), so positive integers range from 0 up to 2¹⁵ − 1 = 32,767 (full range −32,767 to +32,767)."
    },
    {
      "id": "l2-tf-6",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Hypothetical Opcodes",
      "slideRef": "Ch. 3, p. 16",
      "diagramId": "l2-hypo-formats",
      "diagramCaption": "Ch. 3, p. 16 — Hypothetical 16-bit instruction & integer formats",
      "statement": "Using the opcode mapping (0001 = Load AC, 0010 = Store AC, 0101 = Add to AC) with a 4-bit leading opcode, hexadecimal instruction 1940 represents Store AC to memory address 940.",
      "answer": false,
      "wrongSegment": "Store AC to memory",
      "correction": "Load AC from memory",
      "distractorCorrections": [
        "Add to AC from memory",
        "Subtract from AC"
      ],
      "explanation": "The first hex digit of 1940 is 1 (binary 0001), which means Load AC from memory address 940. Store AC is 0010 (hex 2) and Add to AC is 0101 (hex 5)."
    },
    {
      "id": "l2-tf-7",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Interrupt Classes",
      "slideRef": "Ch. 3, p. 21",
      "statement": "A memory parity error is classified as a Program interrupt in the standard four-class interrupt taxonomy.",
      "answer": false,
      "wrongSegment": "Program",
      "correction": "Hardware failure",
      "distractorCorrections": [
        "Timer",
        "I/O"
      ],
      "explanation": "Memory parity errors are Hardware failure interrupts. Program interrupts stem from arithmetic/code conditions such as overflow or division by zero."
    },
    {
      "id": "l2-tf-8",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Interrupt Cycle Completion",
      "slideRef": "Ch. 3, p. 25",
      "statement": "After processing an interrupt handler routine, the processor restores the saved context and continues executing the interrupted program.",
      "answer": true,
      "explanation": "Correct — saving and restoring context (PC and relevant data) allows seamless resumption at instruction i + 1."
    },
    {
      "id": "l2-tf-9",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Program Timing with Long I/O Wait",
      "slideRef": "Ch. 3, p. 23–24",
      "diagramId": "l2-program-timing",
      "diagramCaption": "Ch. 3, p. 24 — Short vs. Long I/O wait timing",
      "statement": "When an I/O wait is longer than the user program execution segment, enabling interrupts completely eliminates processor wait time.",
      "answer": false,
      "wrongSegment": "completely eliminates processor wait time",
      "correction": "reduces wait time but the processor still waits if the user segment finishes before I/O completes",
      "distractorCorrections": [
        "eliminates wait time regardless of I/O duration",
        "increases wait time by adding interrupt overhead only"
      ],
      "explanation": "Interrupts eliminate idle wait during short I/O operations, but with long I/O waits the CPU still waits once the concurrent program segment ends before the next WRITE can proceed."
    },
    {
      "id": "l2-tf-10",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Program Concept",
      "slideRef": "Ch. 3, p. 7",
      "statement": "In general-purpose (software) programming, changing the computation performed by the hardware requires physically rewiring the logic components.",
      "answer": false,
      "wrongSegment": "general-purpose (software)",
      "correction": "special-purpose (hardwired)",
      "distractorCorrections": [
        "general-purpose (interpreter-based)",
        "stored-program (sequential)"
      ],
      "explanation": "Special-purpose (hardwired) hardware must be rewired to change computations; general-purpose hardware only needs a different sequence of instruction codes."
    },
    {
      "id": "l2-tf-11",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "CPU Component Roles",
      "slideRef": "Ch. 3, p. 10",
      "statement": "The Control Unit (CU) and Arithmetic and Logic Unit (ALU) together constitute most of the Central Processing Unit (CPU).",
      "answer": true,
      "explanation": "Correct — the CU acts as the instruction interpreter while the ALU implements general-purpose arithmetic and logic functions; together they form most of the CPU."
    },
    {
      "id": "l2-tf-12",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Fetch Cycle Destination",
      "slideRef": "Ch. 3, p. 14",
      "statement": "During the Fetch Cycle, the fetched instruction word is loaded into the Accumulator (AC) before the CPU interprets it.",
      "answer": false,
      "wrongSegment": "Accumulator (AC)",
      "correction": "Instruction Register (IR)",
      "distractorCorrections": [
        "Memory Address Register (MAR)",
        "I/O Buffer Register (I/O BR)"
      ],
      "explanation": "The fetched instruction is placed in the Instruction Register (IR), where the CU decodes and executes it."
    },
    {
      "id": "l2-tf-13",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Execute Cycle Categories",
      "slideRef": "Ch. 3, p. 15",
      "statement": "Performing an arithmetic or logical operation on data during the Execute Cycle belongs to the Processor-memory action category.",
      "answer": false,
      "wrongSegment": "Processor-memory",
      "correction": "Data processing",
      "distractorCorrections": [
        "Processor-I/O",
        "Control"
      ],
      "explanation": "Arithmetic and logical operations fall under Data processing; Processor-memory only covers data transfer between the CPU and main memory."
    },
    {
      "id": "l2-tf-14",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "6-Step Trace Memory Result",
      "slideRef": "Ch. 3, p. 18",
      "diagramId": "l2-hypo-memory-init",
      "diagramCaption": "Ch. 3, p. 18 — Initial memory & opcode state",
      "statement": "Given Mem[940] = 0003 and Mem[941] = 0002, after executing Load 940, Add 941, and Store 941, memory location 941 holds 0005 while location 940 still holds 0003.",
      "answer": true,
      "explanation": "Correct — Load and Add read [940] and [941] without modifying them; only Store 941 writes the sum 0005 into location 941."
    },
    {
      "id": "l2-tf-15",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "State Diagram Groups",
      "slideRef": "Ch. 3, p. 19",
      "diagramId": "l2-inst-cycle-state-neutral",
      "diagramCaption": "Ch. 3, p. 19 — Instruction Cycle State Diagram",
      "statement": "In the Instruction Cycle State Diagram, Operand address calculation and Data Operation belong to the CPU-memory or CPU-I/O operations group.",
      "answer": false,
      "wrongSegment": "CPU-memory or CPU-I/O",
      "correction": "Internal CPU",
      "distractorCorrections": [
        "CPU-memory fetch",
        "System bus transfer"
      ],
      "explanation": "The bottom row (Internal CPU operations) covers instruction address calc, decoding, operand address calc, and data operation."
    },
    {
      "id": "l2-tf-16",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Interrupt Cycle Return Path",
      "slideRef": "Ch. 3, p. 26",
      "diagramId": "l2-inst-cycle-flow-int",
      "diagramCaption": "Ch. 3, p. 26 — Instruction Cycle with Interrupts",
      "statement": "In the Instruction Cycle flowchart with interrupts, once the Interrupt Cycle completes, control jumps directly back to Execute Instruction.",
      "answer": false,
      "wrongSegment": "Execute Instruction",
      "correction": "Fetch Next Instruction",
      "distractorCorrections": [
        "Operand address calculation",
        "Interrupt check"
      ],
      "explanation": "After servicing the interrupt and restoring context, the cycle loops back to Fetch Next Instruction to continue the program."
    },
    {
      "id": "l2-tf-17",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Von Neumann Sequential Flow",
      "slideRef": "Ch. 3, p. 6",
      "statement": "Under the Von Neumann architecture, execution proceeds sequentially from one instruction to the next unless explicitly modified by a control transfer.",
      "answer": true,
      "explanation": "Correct — sequential execution (unless modified) is the third foundational concept introduced by John von Neumann in 1945."
    },
    {
      "id": "l2-tf-18",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Transfer of Control via Interrupts",
      "slideRef": "Ch. 3, p. 22",
      "statement": "When an interrupt occurs during instruction i of a user program, the interrupt handler returns control to instruction i − 1 after completing.",
      "answer": false,
      "wrongSegment": "instruction i − 1",
      "correction": "instruction i + 1",
      "distractorCorrections": [
        "instruction 1",
        "instruction M"
      ],
      "explanation": "The CPU finishes the current instruction i, saves context, executes the handler, and resumes at the next sequential instruction i + 1."
    },
    {
      "id": "l2-tf-19",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "6-Step Trace — Step 3",
      "slideRef": "Ch. 3, p. 18",
      "diagramId": "l2-hypo-memory-init",
      "diagramCaption": "Ch. 3, p. 18 — Initial memory & opcode state",
      "statement": "In Step 3 (Fetch of Add 941) of the hypothetical machine trace, the Accumulator (AC) is cleared to 0000 while IR loads 5941.",
      "answer": false,
      "wrongSegment": "cleared to 0000",
      "correction": "unchanged at 0003",
      "distractorCorrections": [
        "updated to 0005",
        "overwritten with 0002"
      ],
      "explanation": "Fetching an instruction updates PC (301 → 302) and IR (5941), leaving AC untouched at 0003 until Step 4 executes the addition."
    },
    {
      "id": "l2-tf-20",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Program Flow Segment 4",
      "slideRef": "Ch. 3, p. 23–24",
      "diagramId": "l2-program-timing",
      "diagramCaption": "Ch. 3, p. 24 — Short vs. Long I/O wait timing",
      "statement": "In the Program Flow Control timing diagrams (with and without interrupts), segment 4 corresponds to the I/O program issuing the I/O command.",
      "answer": true,
      "explanation": "Correct — segment 4 issues the I/O command, user segments 2a/3a overlap during short waits, and segment 5 is the Interrupt Handler END routine."
    },
    {
      "id": "l2-tf-21",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "State Diagram Inner Loops",
      "slideRef": "Ch. 3, p. 19",
      "diagramId": "l2-inst-cycle-state-neutral",
      "diagramCaption": "Ch. 3, p. 19 — Instruction Cycle State Diagram",
      "statement": "In the Instruction Cycle State Diagram, the \"Multiple operands\" loop returns from Operand store back to Operand address calculation.",
      "answer": false,
      "wrongSegment": "Operand store",
      "correction": "Operand fetch",
      "distractorCorrections": [
        "Data Operation",
        "Instruction fetch"
      ],
      "explanation": "The loop from Operand fetch is labeled \"Multiple operands\", whereas the loop from Operand store is labeled \"Multiple results\"."
    },
    {
      "id": "l2-tf-22",
      "lectureId": "lec2",
      "type": "tf",
      "topic": "Hypothetical Opcode Encoding",
      "slideRef": "Ch. 3, p. 16–18",
      "diagramId": "l2-hypo-formats",
      "diagramCaption": "Ch. 3, p. 16 — Hypothetical 16-bit instruction & integer formats",
      "statement": "Given the opcode mapping (hex 1 = Load AC, hex 2 = Store AC, hex 5 = Add to AC) and a 4-bit leading opcode, hexadecimal instruction 5941 uses binary opcode 0010 to store AC into memory location 941.",
      "answer": false,
      "wrongSegment": "0010 to store AC into",
      "correction": "0101 to add to AC from",
      "distractorCorrections": [
        "0001 to load AC from",
        "0010 to add to AC from"
      ],
      "explanation": "Hex 5 equals binary 0101 (Add to AC from memory). Store AC is hex 2 (0010), and Load AC is hex 1 (0001)."
    },
    {
      "id": "l2-match-1",
      "lectureId": "lec2",
      "type": "match",
      "topic": "CPU Register Roles",
      "slideRef": "Ch. 3, p. 11",
      "prompt": "Match each CPU register acronym on the left with its full name or role on the right.",
      "pairs": [
        {
          "id": "l2m1-1",
          "left": "PC",
          "right": "Program counter (next instruction address)"
        },
        {
          "id": "l2m1-2",
          "left": "IR",
          "right": "Instruction register (current instruction)"
        },
        {
          "id": "l2m1-3",
          "left": "MAR",
          "right": "Memory address register"
        },
        {
          "id": "l2m1-4",
          "left": "MBR",
          "right": "Memory buffer register"
        },
        {
          "id": "l2m1-5",
          "left": "I/O AR",
          "right": "Input/output address register"
        }
      ],
      "explanation": "Address registers (PC, MAR, I/O AR) specify locations; buffer/holding registers (IR, MBR, I/O BR) hold instructions or data being transferred."
    },
    {
      "id": "l2-match-2",
      "lectureId": "lec2",
      "type": "match",
      "topic": "Interrupts & Opcodes",
      "slideRef": "Ch. 3, p. 16 & 21",
      "diagramId": "l2-hypo-formats",
      "diagramCaption": "Ch. 3, p. 16 — 4-bit opcode + 12-bit address layout",
      "prompt": "Using the hypothetical opcode mapping (hex 1 = Load AC, hex 2 = Store AC, hex 5 = Add to AC) and the 4-bit opcode format below, match each item on the left with its exact description or example on the right.",
      "pairs": [
        {
          "id": "l2m2-1",
          "left": "Program interrupt",
          "right": "Overflow or division by zero"
        },
        {
          "id": "l2m2-2",
          "left": "Timer interrupt",
          "right": "Pre-emptive multi-tasking / time sharing"
        },
        {
          "id": "l2m2-3",
          "left": "Hardware failure interrupt",
          "right": "Memory parity error"
        },
        {
          "id": "l2m2-4",
          "left": "Opcode 0010",
          "right": "Store AC to memory"
        },
        {
          "id": "l2m2-5",
          "left": "Opcode 0101",
          "right": "Add to AC from memory"
        }
      ],
      "explanation": "Master all four interrupt classes (Program, Timer, I/O, Hardware failure) and the three hypothetical machine opcodes (0001 Load, 0010 Store, 0101 Add)."
    },
    {
      "id": "l2-match-3",
      "lectureId": "lec2",
      "type": "match",
      "topic": "Execute Cycle & Instruction Trace",
      "slideRef": "Ch. 3, p. 15–18",
      "diagramId": "l2-hypo-formats",
      "diagramCaption": "Ch. 3, p. 16 — 4-bit opcode + 12-bit address layout",
      "prompt": "Using the hypothetical opcode mapping (0001 = Load AC, 0010 = Store AC, 0101 = Add to AC) and the 4-bit opcode format below, match each Execute Cycle category or instruction on the left with its exact meaning on the right.",
      "pairs": [
        {
          "id": "l2m3-1",
          "left": "Processor-memory",
          "right": "Data transfer between CPU and main memory"
        },
        {
          "id": "l2m3-2",
          "left": "Processor-I/O",
          "right": "Data transfer between CPU and I/O module"
        },
        {
          "id": "l2m3-3",
          "left": "Data processing",
          "right": "Arithmetic or logical operation on data"
        },
        {
          "id": "l2m3-4",
          "left": "Control",
          "right": "Alteration of execution sequence (e.g., jump)"
        },
        {
          "id": "l2m3-5",
          "left": "Hex 1940",
          "right": "Load AC from memory address 940"
        }
      ],
      "explanation": "An instruction may perform one of these four categories or a combination of them."
    },
    {
      "id": "l2-match-4",
      "lectureId": "lec2",
      "type": "match",
      "topic": "Interrupt Cycle Sequence",
      "slideRef": "Ch. 3, p. 25",
      "prompt": "Match each numbered Interrupt Cycle step on the left with its exact CPU action on the right.",
      "pairs": [
        {
          "id": "l2m4-1",
          "left": "Step 1: Suspend",
          "right": "Pause execution of current program"
        },
        {
          "id": "l2m4-2",
          "left": "Step 2: Save context",
          "right": "Store PC and relevant data"
        },
        {
          "id": "l2m4-3",
          "left": "Step 3: Redirect PC",
          "right": "Set PC to handler routine start address"
        },
        {
          "id": "l2m4-4",
          "left": "Step 4: Process",
          "right": "Execute the interrupt handler routine"
        },
        {
          "id": "l2m4-5",
          "left": "Step 5: Restore context",
          "right": "Continue the interrupted program"
        }
      ],
      "explanation": "Memorize the exact 5-step sequence executed whenever an interrupt is pending and enabled."
    },
    {
      "id": "l2-match-5",
      "lectureId": "lec2",
      "type": "match",
      "topic": "6-Step Hypothetical Machine Trace",
      "slideRef": "Ch. 3, p. 18",
      "diagramId": "l2-hypo-memory-init",
      "diagramCaption": "Ch. 3, p. 18 — Initial memory & opcode state",
      "prompt": "Match each execution step of Load 940 / Add 941 / Store 941 with its exact register/memory result.",
      "pairs": [
        {
          "id": "l2m5-1",
          "left": "Step 1 (Fetch 1)",
          "right": "PC = 301, IR = 1940"
        },
        {
          "id": "l2m5-2",
          "left": "Step 2 (Execute 1)",
          "right": "AC = 0003 (from Mem[940])"
        },
        {
          "id": "l2m5-3",
          "left": "Step 3 (Fetch 2)",
          "right": "PC = 302, IR = 5941"
        },
        {
          "id": "l2m5-4",
          "left": "Step 4 (Execute 2)",
          "right": "AC = 0005 (3 + 2)"
        },
        {
          "id": "l2m5-5",
          "left": "Step 6 (Execute 3)",
          "right": "Mem[941] = 0005, PC = 303"
        }
      ],
      "explanation": "Track PC incrementing during each Fetch step and AC/Mem updating during each Execute step."
    },
    {
      "id": "l2-match-6",
      "lectureId": "lec2",
      "type": "match",
      "topic": "Program Flow & State Diagram Loops",
      "slideRef": "Ch. 3, p. 19 & 23–24",
      "diagramId": "l2-program-timing",
      "diagramCaption": "Ch. 3, p. 24 — Program Flow Control timing (Segments 1–5)",
      "prompt": "Using the timing diagram below (and the Instruction Cycle state diagram), match each segment or loop label with its exact meaning.",
      "pairs": [
        {
          "id": "l2m6-1",
          "left": "Segment 4",
          "right": "I/O program issuing the I/O command"
        },
        {
          "id": "l2m6-2",
          "left": "Segment 5",
          "right": "Interrupt handler END routine"
        },
        {
          "id": "l2m6-3",
          "left": "Segments 2a / 3a",
          "right": "User code overlapping with short I/O wait"
        },
        {
          "id": "l2m6-4",
          "left": "Multiple operands loop",
          "right": "Operand fetch → Operand address calc."
        },
        {
          "id": "l2m6-5",
          "left": "Multiple results loop",
          "right": "Operand store → Operand address calc."
        }
      ],
      "explanation": "Pair the overlapping user/I/O segments cleanly with the repeated-fetch and repeated-store loops on slide p. 19."
    },
    {
      "id": "l2-fill-1",
      "lectureId": "lec2",
      "type": "fill",
      "topic": "Hardwired vs. Software Programming",
      "slideRef": "Ch. 3, p. 7",
      "sentence": "In special-purpose hardware (_____ programming), changing the computation requires physically rewiring the logic components.",
      "options": [
        "hardwired",
        "software",
        "sequential",
        "interrupt-driven"
      ],
      "correctOption": "hardwired",
      "explanation": "Hardwired programming wires logic components specifically for one computation (inflexible). Software programming feeds control codes to an instruction interpreter (flexible)."
    },
    {
      "id": "l2-fill-2",
      "lectureId": "lec2",
      "type": "fill",
      "topic": "Instruction Cycle State Diagram",
      "slideRef": "Ch. 3, p. 19",
      "diagramId": "l2-inst-cycle-state-neutral",
      "diagramCaption": "Ch. 3, p. 19 — Instruction Cycle State Diagram",
      "sentence": "In the Instruction Cycle State Diagram, Instruction fetch, Operand fetch, and Operand store belong to the _____ operations group.",
      "options": [
        "CPU-memory or CPU-I/O",
        "Internal CPU",
        "Hardwired logic",
        "Interrupt handler"
      ],
      "correctOption": "CPU-memory or CPU-I/O",
      "explanation": "The top row (CPU-memory/I/O) covers Instruction fetch, Operand fetch, and Operand store; the bottom row covers internal CPU ops (decoding, address calculation, data operation)."
    },
    {
      "id": "l2-fill-3",
      "lectureId": "lec2",
      "type": "fill",
      "topic": "Purpose of Interrupts",
      "slideRef": "Ch. 3, p. 21",
      "sentence": "Interrupts are provided primarily to improve _____ by allowing the CPU to perform useful work while waiting on slower modules like I/O.",
      "options": [
        "processing efficiency",
        "memory capacity",
        "opcode bit width",
        "clock cycle duration"
      ],
      "correctOption": "processing efficiency",
      "explanation": "Slide p. 21 states directly: \"Interrupts are provided to improve processing efficiency.\""
    },
    {
      "id": "l2-fill-4",
      "lectureId": "lec2",
      "type": "fill",
      "topic": "State Diagram Loop",
      "slideRef": "Ch. 3, p. 19 & 27",
      "diagramId": "l2-inst-cycle-state-neutral",
      "diagramCaption": "Ch. 3, p. 19 — Instruction Cycle State Diagram",
      "sentence": "After Operand store completes, the state diagram arrow returning to Operand address calculation handles _____ data.",
      "options": [
        "string or vector",
        "interrupt parity",
        "sign-magnitude",
        "hardwired"
      ],
      "correctOption": "string or vector",
      "explanation": "The inner loop returns to Operand address calculation for \"Return for string or vector data\", whereas the outer loop fetches the next instruction."
    },
    {
      "id": "l2-fill-5",
      "lectureId": "lec2",
      "type": "fill",
      "topic": "I/O Buffer Register",
      "slideRef": "Ch. 3, p. 11",
      "diagramId": "l2-cpu-registers",
      "diagramCaption": "Ch. 3, p. 11 — CPU registers & I/O module",
      "sentence": "In the CPU register organization, I/O AR specifies a particular I/O device, while _____ exchanges data between the I/O module and the CPU.",
      "options": [
        "I/O BR",
        "MBR",
        "MAR",
        "IR"
      ],
      "correctOption": "I/O BR",
      "explanation": "I/O BR (Input/Output Buffer Register) buffers data transferred between an I/O module and the CPU."
    },
    {
      "id": "l2-fill-6",
      "lectureId": "lec2",
      "type": "fill",
      "topic": "Hypothetical Opcode Table",
      "slideRef": "Ch. 3, p. 16",
      "diagramId": "l2-hypo-formats",
      "diagramCaption": "Ch. 3, p. 16 — Hypothetical 16-bit instruction & integer formats",
      "sentence": "Given opcodes (0001 = Load AC, 0010 = Store AC, 0101 = Add to AC) and a 4-bit leading opcode, hexadecimal instruction 2941 means _____ memory address 941.",
      "options": [
        "Store AC to",
        "Load AC from",
        "Add to AC from",
        "Subtract AC from"
      ],
      "correctOption": "Store AC to",
      "explanation": "The first hex digit of 2941 is 2 (binary 0010), which corresponds to Store AC to memory address 941."
    },
    {
      "id": "l2-fill-7",
      "lectureId": "lec2",
      "type": "fill",
      "topic": "Program Flow & Timing",
      "slideRef": "Ch. 3, p. 23–24",
      "diagramId": "l2-program-timing",
      "diagramCaption": "Ch. 3, p. 24 — Short vs. Long I/O wait timing",
      "sentence": "In the Program Flow Control timing diagram with interrupts and short I/O wait, the Interrupt Handler executes segment _____ after the I/O operation completes.",
      "options": [
        "5",
        "4",
        "2a",
        "3b"
      ],
      "correctOption": "5",
      "explanation": "Segment 4 issues the I/O command, user code 2a/3a overlaps with the I/O wait, and segment 5 is the Interrupt Handler END routine."
    },
    {
      "id": "l2-fill-8",
      "lectureId": "lec2",
      "type": "fill",
      "topic": "State Diagram with Interrupts",
      "slideRef": "Ch. 3, p. 27",
      "diagramId": "l2-inst-cycle-state-int",
      "diagramCaption": "Ch. 3, p. 27 — State Diagram with Interrupts",
      "sentence": "Adding interrupt handling to the Instruction Cycle State Diagram introduces two new states: Interrupt check and _____.",
      "options": [
        "Interrupt",
        "Context reset",
        "DMA transfer",
        "Bus arbitration"
      ],
      "correctOption": "Interrupt",
      "explanation": "Slide p. 27 adds an \"Interrupt check\" state leading either to \"No interrupt\" or to the \"Interrupt\" state."
    },
    {
      "id": "l2-mcq-1",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "Von Neumann Architecture",
      "slideRef": "Ch. 3, p. 6",
      "prompt": "Which of the following is NOT one of the three basic concepts of the Von Neumann (Princeton) architecture introduced in 1945?",
      "options": [
        "Data and instructions are stored in a single read-write memory.",
        "Memory contents are addressable by location, without regard to data type.",
        "Multiple instructions are decoded in parallel by default without a sequential flow.",
        "Execution occurs in a sequential fashion (unless modified) from one instruction to the next."
      ],
      "correctIndex": 2,
      "explanation": "The three Von Neumann concepts are: single read-write memory, addressable by location regardless of data type, and sequential execution (unless modified)."
    },
    {
      "id": "l2-mcq-3",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "CPU Registers",
      "slideRef": "Ch. 3, p. 11",
      "diagramId": "l2-cpu-registers",
      "diagramCaption": "Ch. 3, p. 11 — CPU registers & System Bus",
      "prompt": "Which register specifies the memory address for the next read or write transfer between the CPU and main memory?",
      "options": [
        "IR",
        "MBR",
        "I/O AR",
        "MAR"
      ],
      "correctIndex": 3,
      "explanation": "MAR (Memory Address Register) specifies the address in memory for the next read/write; MBR holds the data; I/O AR specifies a particular I/O device."
    },
    {
      "id": "l2-mcq-6",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "Hypothetical 16-bit Machine",
      "slideRef": "Ch. 3, p. 16",
      "diagramId": "l2-hypo-formats",
      "diagramCaption": "Ch. 3, p. 16 — Hypothetical 16-bit formats",
      "prompt": "The hypothetical 16-bit machine allocates bits 0–3 to the Opcode and bits 4–15 to the Address. How many distinct opcodes and memory words can it represent?",
      "options": [
        "16 opcodes and 4,096 memory words (2¹²)",
        "4 opcodes and 1,024 memory words (2¹⁰)",
        "32 opcodes and 2,048 memory words (2¹¹)",
        "8 opcodes and 65,536 memory words (2¹⁶)"
      ],
      "correctIndex": 0,
      "explanation": "4 opcode bits support 2⁴ = 16 operations; 12 address bits can address 2¹² = 4,096 memory locations."
    },
    {
      "id": "l2-mcq-8",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "6-Step Execution Trace",
      "slideRef": "Ch. 3, p. 18",
      "diagramId": "l2-hypo-memory-init",
      "diagramCaption": "Ch. 3, p. 18 — Initial memory & opcode state",
      "codeBlock": "Mem[300]=1940  Mem[301]=5941  Mem[302]=2941  Mem[940]=0003  Mem[941]=0002",
      "prompt": "In the 6-step Fetch/Execute trace of Load 940 / Add 941 / Store 941, what are the values of PC, AC, and IR at the end of Step 4 (Execute 2)?",
      "options": [
        "PC = 301, AC = 0003, IR = 1940",
        "PC = 302, AC = 0005, IR = 5941",
        "PC = 303, AC = 0005, IR = 2941",
        "PC = 302, AC = 0002, IR = 5941"
      ],
      "correctIndex": 1,
      "explanation": "Step 3 fetched 5941 into IR and incremented PC to 302. Step 4 added [941]=0002 to AC=0003, producing AC = 0005."
    },
    {
      "id": "l2-mcq-10",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "Interrupt Cycle Sequence",
      "slideRef": "Ch. 3, p. 25",
      "prompt": "When an interrupt is pending at the end of the execute cycle, what step immediately follows saving context (PC and relevant data)?",
      "options": [
        "Set PC to the start address of the interrupt handler routine.",
        "Restore context and resume the interrupted program.",
        "Increment PC to fetch the next user instruction.",
        "Clear all I/O buffers before acknowledging the signal."
      ],
      "correctIndex": 0,
      "explanation": "Interrupt Cycle order: suspend current program → save context (PC & relevant data) → set PC to handler start address → process interrupt → restore context and continue."
    },
    {
      "id": "l2-mcq-11",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "Hardwired vs. Software Approach",
      "slideRef": "Ch. 3, p. 7–8",
      "diagramId": "l2-hw-sw-programming",
      "diagramCaption": "Ch. 3, p. 8 — Hardwired vs. Software programming",
      "prompt": "How does general-purpose (software programming) hardware differ from special-purpose (hardwired programming) hardware when a new computation is required?",
      "options": [
        "Both require physically rewiring every arithmetic gate.",
        "General-purpose hardware permanently fixes control signals at manufacturing time.",
        "Special-purpose hardware uses an instruction interpreter to read new binary codes.",
        "General-purpose hardware changes its behavior by changing the sequence of input instruction codes instead of rewiring components."
      ],
      "correctIndex": 3,
      "explanation": "Special-purpose (hardwired) hardware must be rewired to change computations (inflexible), whereas general-purpose hardware accepts new instruction codes (flexible)."
    },
    {
      "id": "l2-mcq-12",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "Program & Opcode Concept",
      "slideRef": "Ch. 3, p. 9",
      "prompt": "When each step of a program is assigned a unique code (e.g., ADD → 9D, MOVE → E3), what does the hardware segment that accepts that code directly generate?",
      "options": [
        "A new high-level source file",
        "A distinct set of control signals for that operation",
        "A memory parity interrupt",
        "An external peripheral port number"
      ],
      "correctIndex": 1,
      "explanation": "Each operation is assigned a unique instruction code; the control unit hardware accepts that code and issues the corresponding control signals."
    },
    {
      "id": "l2-mcq-17",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "Interrupt Cycle Flowchart",
      "slideRef": "Ch. 3, p. 26",
      "diagramId": "l2-inst-cycle-flow-int",
      "diagramCaption": "Ch. 3, p. 26 — Instruction Cycle with Interrupts",
      "prompt": "In the \"Instruction Cycle (with interrupts)\" flowchart, where does control transition immediately after Execute Instruction if interrupts are DISABLED?",
      "options": [
        "Directly to the Interrupt Cycle",
        "To a HALT state permanently",
        "Back to Fetch Next Instruction, bypassing the Interrupt Cycle",
        "To Operand address calculation inside the current instruction"
      ],
      "correctIndex": 2,
      "explanation": "Only when interrupts are enabled does the CPU enter the Interrupt Cycle; when disabled, it loops straight back to Fetch Next Instruction."
    },
    {
      "id": "l2-mcq-19",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "Effective CPI Calculation (Prob. 2.10)",
      "slideRef": "Ch. 2 Sheet, Prob. 2.10",
      "codeBlock": "f = 40 MHz  |  I_c = 100,000 instructions\nInteger arithmetic: 45,000 (CPI = 1)  |  Data transfer: 32,000 (CPI = 2)\nFloating point:     15,000 (CPI = 2)  |  Control transfer: 8,000 (CPI = 2)",
      "prompt": "A benchmark program runs on a 40-MHz processor with the instruction mix above. What is the effective CPI for this program?",
      "options": [
        "1.55",
        "1.45",
        "1.75",
        "2.00"
      ],
      "correctIndex": 0,
      "explanation": "CPI_eff = (45,000×1 + 32,000×2 + 15,000×2 + 8,000×2) / 100,000 = (45,000 + 64,000 + 30,000 + 16,000) / 100,000 = 155,000 / 100,000 = 1.55."
    },
    {
      "id": "l2-mcq-20",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "MIPS Rate Calculation (Prob. 2.10)",
      "slideRef": "Ch. 2 Sheet, Prob. 2.10",
      "codeBlock": "f = 40 MHz  |  I_c = 100,000 instructions\nInteger arithmetic: 45,000 (CPI = 1)  |  Data transfer: 32,000 (CPI = 2)\nFloating point:     15,000 (CPI = 2)  |  Control transfer: 8,000 (CPI = 2)",
      "prompt": "For the 40-MHz processor benchmark above (CPI_eff = 1.55), what is the MIPS rate?",
      "options": [
        "15.5 MIPS",
        "40.0 MIPS",
        "62.0 MIPS",
        "25.8 MIPS"
      ],
      "correctIndex": 3,
      "explanation": "MIPS = f / (CPI_eff × 10⁶) = (40 × 10⁶) / (1.55 × 10⁶) = 40 / 1.55 ≈ 25.8 MIPS."
    },
    {
      "id": "l2-mcq-21",
      "lectureId": "lec2",
      "type": "mcq",
      "topic": "Execution Time Calculation (Prob. 2.10)",
      "slideRef": "Ch. 2 Sheet, Prob. 2.10",
      "codeBlock": "f = 40 MHz  |  I_c = 100,000 instructions\nInteger arithmetic: 45,000 (CPI = 1)  |  Data transfer: 32,000 (CPI = 2)\nFloating point:     15,000 (CPI = 2)  |  Control transfer: 8,000 (CPI = 2)",
      "prompt": "For the 40-MHz processor benchmark above (100,000 instructions, CPI_eff = 1.55), what is the total execution time Tₚ?",
      "options": [
        "3.875 s",
        "3.875 ms",
        "0.3875 ms",
        "38.75 ms"
      ],
      "correctIndex": 1,
      "explanation": "Tₚ = (I_c × CPI_eff) / f = (100,000 × 1.55) / (40 × 10⁶) = 155,000 / 40,000,000 = 0.003875 s = 3.875 ms. (Be careful with units: 0.003875 s converts to 3.875 ms, not 3.875 s.)"
    }
  ]
};

export default lec2;
