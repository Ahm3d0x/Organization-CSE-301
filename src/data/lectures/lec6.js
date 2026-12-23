/**
 * Lecture 6: Ch. 13 Instruction Sets — Addressing Modes & Instruction Formats
 * Strictly grounded in Lecture6.pdf (CSE 301). Skips red-ribbon "Reading" x86-specific slides.
 * Distribution (order: T/F -> Matching -> Fill -> MCQ): 44 questions = 22 T/F (15 FALSE = 68.2%, 7 TRUE = 31.8%) + 8 Matching + 6 Fill + 8 MCQ
 */

const lec6 = {
  "id": "lec6",
  "shortLabel": "L6",
  "title": "Lecture 6",
  "subtitle": "Addressing Modes & Formats",
  "chapters": "Ch. 13",
  "questions": [
    {
      "id": "l6-tf-1",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Immediate Addressing",
      "slideRef": "Ch. 13, p. 4",
      "diagramId": "l6-addr-immediate",
      "diagramCaption": "Ch. 13, p. 4 — Immediate addressing",
      "statement": "In Immediate addressing (#A), the CPU performs one memory reference to retrieve the operand value from address A.",
      "answer": false,
      "wrongSegment": "one memory reference to retrieve the operand value from address A",
      "correction": "zero memory references because the operand is stored directly inside the address field A",
      "distractorCorrections": [
        "two memory references via an intermediate pointer",
        "one stack pop using the stack pointer SP"
      ],
      "explanation": "Immediate addressing holds the operand itself (Operand = A) inside the instruction, so no memory reference is needed to fetch data."
    },
    {
      "id": "l6-tf-2",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Direct vs. Indirect Addressing",
      "slideRef": "Ch. 13, p. 5–6",
      "diagramId": "l6-addr-direct",
      "diagramCaption": "Ch. 13, p. 5 — Direct addressing",
      "statement": "In Direct addressing (A), the address field contains the memory address of a pointer that holds the effective address of the operand.",
      "answer": false,
      "wrongSegment": "Direct",
      "correction": "Indirect",
      "distractorCorrections": [
        "Register",
        "Immediate"
      ],
      "explanation": "Indirect addressing (EA = [A]) treats Mem[A] as a pointer to the operand. Direct addressing (EA = A) accesses the operand directly at address A."
    },
    {
      "id": "l6-tf-3",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Register Addressing Bit Width",
      "slideRef": "Ch. 13, p. 7",
      "diagramId": "l6-addr-register",
      "diagramCaption": "Ch. 13, p. 7 — Register addressing",
      "statement": "In Register addressing (EA = R), the address field is typically only 3–5 bits wide, resulting in shorter instructions, fast fetch, and no memory reference.",
      "answer": true,
      "explanation": "Correct — a small number of CPU registers requires only 3–5 bits in the instruction, giving fast fetch/execution at the cost of very limited space."
    },
    {
      "id": "l6-tf-4",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Register Indirect Addressing",
      "slideRef": "Ch. 13, p. 8",
      "diagramId": "l6-addr-reg-indirect",
      "diagramCaption": "Ch. 13, p. 8 — Register indirect addressing",
      "statement": "Compared with memory Indirect addressing, Register Indirect addressing requires one additional memory reference to locate the operand.",
      "answer": false,
      "wrongSegment": "one additional memory reference",
      "correction": "one fewer memory reference",
      "distractorCorrections": [
        "the exact same number of memory references",
        "zero memory references"
      ],
      "explanation": "Because the pointer address is already stored in register R (EA = [R]), Register Indirect saves one memory access compared with Indirect addressing (EA = [A])."
    },
    {
      "id": "l6-tf-5",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Relative Addressing Sign Representation",
      "slideRef": "Ch. 13, p. 10",
      "statement": "In PC-relative addressing @(A), the displacement A is an unsigned integer by default, allowing branches only in the forward direction.",
      "answer": false,
      "wrongSegment": "an unsigned integer by default, allowing branches only in the forward direction",
      "correction": "a signed number (in 2's complement by default), supporting both forward and backward branches",
      "distractorCorrections": [
        "an unsigned offset supporting only forward branches",
        "a sign-magnitude flag checked after execution"
      ],
      "explanation": "Slide p. 10 states A is a signed number in 2’s complement by default (e.g., ADD @(-100) and BRZ @(+30))."
    },
    {
      "id": "l6-tf-6",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Base-Register vs. Indexed Roles",
      "slideRef": "Ch. 13, p. 11–12",
      "statement": "Base-register addressing is most commonly used for implementing segmentation, whereas indexed addressing is most commonly used for referencing arrays.",
      "answer": true,
      "explanation": "Correct — Base-register holds a segment base in R plus displacement A; Indexed holds a memory address in A plus an index register R."
    },
    {
      "id": "l6-tf-7",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Indexed vs. Base-Register Field Size",
      "slideRef": "Ch. 13, p. 12",
      "statement": "In Indexed addressing A(R), the field A typically has fewer bits than it does in Base-Register addressing R(A).",
      "answer": false,
      "wrongSegment": "fewer bits",
      "correction": "more bits",
      "distractorCorrections": [
        "the same number of bits",
        "half as many bits"
      ],
      "explanation": "In Indexed addressing, A holds a full memory address (base of the array), so A typically requires more bits than the small offset used in Base-Register addressing."
    },
    {
      "id": "l6-tf-8",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Autoindexing Addressing",
      "slideRef": "Ch. 13, p. 13",
      "statement": "In Autoindexing addressing A(R)±, the processor automatically increments or decrements the index register R after each reference to it.",
      "answer": true,
      "explanation": "Correct — EA = A + [R]; R ← [R] ± 1 (e.g., ADD R5, 40(R3)− decrements R3 automatically)."
    },
    {
      "id": "l6-tf-9",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Preindexing vs. Postindexing Formula",
      "slideRef": "Ch. 13, p. 14",
      "diagramId": "l6-addr-pre-post",
      "diagramCaption": "Ch. 13, p. 14 — Index/dereference ordering",
      "statement": "In Preindexing (A(R)), indirection is performed before indexing, giving EA = [A] + [R].",
      "answer": false,
      "wrongSegment": "indirection is performed before indexing, giving EA = [A] + [R]",
      "correction": "indexing is performed before indirection, giving EA = [A + [R]]",
      "distractorCorrections": [
        "no indirection is performed, giving EA = A + [R]",
        "two indirections are performed, giving EA = [[A] + [R]]"
      ],
      "explanation": "Preindexing: indexing BEFORE indirection → EA = [A + [R]] (notation (A(R))). Postindexing: indexing AFTER indirection → EA = [A] + [R] (notation (A)(R))."
    },
    {
      "id": "l6-tf-10",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Preindexing vs. Postindexing Usage",
      "slideRef": "Ch. 13, p. 14",
      "statement": "Preindexing is primarily used to access fixed-format data blocks, whereas Postindexing is used to implement multiway branch tables.",
      "answer": false,
      "wrongSegment": "fixed-format data blocks, whereas Postindexing is used to implement multiway branch tables",
      "correction": "multiway branch tables, whereas Postindexing is used to access fixed-format data blocks",
      "distractorCorrections": [
        "position-independent branches, whereas Postindexing is used for array bounds checking",
        "register-indirect pointers, whereas Postindexing is used for immediate operands"
      ],
      "explanation": "Preindexing indexes a table at A to pick a branch target address. Postindexing dereferences [A] to reach a fixed-format data block and indexes an element by [R]."
    },
    {
      "id": "l6-tf-11",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Stack Addressing Summary",
      "slideRef": "Ch. 13, p. 15–16",
      "diagramId": "l6-addr-stack",
      "diagramCaption": "Ch. 13, p. 15 — Stack addressing",
      "statement": "In the addressing modes summary table, Stack addressing implicitly targets the top of stack (EA = [SP]), requires no memory reference, and has limited applicability.",
      "answer": true,
      "explanation": "Correct — Stack addressing uses an implicit Top-of-Stack register (SP), giving no explicit memory reference field but limited general-purpose applicability."
    },
    {
      "id": "l6-tf-12",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Instruction Length Requirements",
      "slideRef": "Ch. 13, p. 21",
      "statement": "Instruction length is primarily designed to trade off cache tag size against interrupt latency.",
      "answer": false,
      "wrongSegment": "cache tag size against interrupt latency",
      "correction": "instruction capabilities against storage requirements",
      "distractorCorrections": [
        "address granularity against opcode alignment",
        "fetch bus width against register file size"
      ],
      "explanation": "Longer instructions give programmers more opcodes, operands, and addressing modes (capabilities) at the cost of bigger storage requirements."
    },
    {
      "id": "l6-tf-13",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Bit Allocation: Register vs. Memory",
      "slideRef": "Ch. 13, p. 22",
      "statement": "Replacing memory references with CPU registers requires more address bits per operand inside the instruction format.",
      "answer": false,
      "wrongSegment": "more address bits",
      "correction": "fewer address bits",
      "distractorCorrections": [
        "the same number of address bits",
        "variable-length opcode bits"
      ],
      "explanation": "Register selectors are tiny (e.g., 3–5 bits) compared with full memory addresses, so using more registers reduces address bits per operand."
    },
    {
      "id": "l6-tf-14",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Address Granularity",
      "slideRef": "Ch. 13, p. 23",
      "statement": "Byte addressing is convenient for manipulating characters, but requires a larger number of address bits than word addressing for the same memory capacity.",
      "answer": true,
      "explanation": "Correct — indexing every individual byte creates more addressable locations than indexing multi-byte words, demanding more bits in the address field."
    },
    {
      "id": "l6-tf-15",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Variable-Length Instructions Trade-Off",
      "slideRef": "Ch. 13, p. 24",
      "statement": "Variable-length instructions simplify processor hardware design at the expense of a smaller opcode repertoire.",
      "answer": false,
      "wrongSegment": "simplify processor hardware design at the expense of a smaller opcode repertoire",
      "correction": "increase processor complexity while providing a larger opcode repertoire and more flexible addressing",
      "distractorCorrections": [
        "reduce instruction decoding complexity while restricting addressing flexibility",
        "keep fixed fetch widths while reducing the available opcode space"
      ],
      "explanation": "Variable-length formats deliver a larger opcode repertoire and flexible addressing, but their main con is increased processor complexity."
    },
    {
      "id": "l6-tf-16",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Indirect Addressing Space & Speed",
      "slideRef": "Ch. 13, p. 6 & 16",
      "statement": "The principal advantage of Indirect addressing (EA = [A]) is that it requires no memory references, while its principal disadvantage is a limited address space.",
      "answer": false,
      "wrongSegment": "requires no memory references, while its principal disadvantage is a limited address space",
      "correction": "provides a large 2ⁿ address space, while its principal disadvantage is multiple memory references",
      "distractorCorrections": [
        "requires only one memory reference, while its principal disadvantage is a limited address space",
        "uses implicit top-of-stack access, while its principal disadvantage is limited applicability"
      ],
      "explanation": "From the summary table (p. 16): Indirect addressing gives a large address space (2ⁿ where n = word length) but suffers from multiple memory references."
    },
    {
      "id": "l6-tf-17",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Immediate Addressing Example",
      "slideRef": "Ch. 13, p. 4",
      "diagramId": "l6-addr-immediate",
      "diagramCaption": "Ch. 13, p. 4 — Immediate addressing",
      "statement": "In the immediate addressing example ADD #5, the processor performs AC ← [AC] + 5 without referencing memory for data, though sign extension is required if the constant is loaded into a wider register.",
      "answer": true,
      "explanation": "Correct — the operand 5 lives directly inside the instruction field A, saving a data memory reference while limiting operand magnitude."
    },
    {
      "id": "l6-tf-18",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Indirect Example Notation",
      "slideRef": "Ch. 13, p. 6",
      "diagramId": "l6-addr-indirect",
      "diagramCaption": "Ch. 13, p. 6 — Indirect addressing",
      "statement": "In the indirect example ADD (1000), the processor executes AC ← [AC] + [1000] using EA = 1000.",
      "answer": false,
      "wrongSegment": "AC ← [AC] + [1000] using EA = 1000",
      "correction": "AC ← [AC] + [[1000]] using EA = [1000]",
      "distractorCorrections": [
        "AC ← [AC] + 1000 using Operand = 1000",
        "AC ← [AC] + [[[1000]]] using EA = [[1000]]"
      ],
      "explanation": "Parentheses around 1000 denote indirect addressing: location 1000 stores the pointer (EA = [1000]), so the operand is [[1000]]. ADD 1000 (no parentheses) is direct."
    },
    {
      "id": "l6-tf-19",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Multilevel Indirect Chain",
      "slideRef": "Ch. 13, p. 6",
      "diagramId": "l6-addr-multilevel",
      "diagramCaption": "Ch. 13, p. 6 — Multilevel indirect chain",
      "statement": "Given Mem[100] = 200, Mem[200] = 300, and Mem[300] = 400, the multilevel indirect instruction SUB (((100))) yields an effective address (EA) of 300.",
      "answer": false,
      "wrongSegment": "300",
      "correction": "400",
      "distractorCorrections": [
        "200",
        "100"
      ],
      "explanation": "Three levels of parentheses dereference three times to compute EA: [[[100]]] = [[200]] = [300] = 400."
    },
    {
      "id": "l6-tf-20",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Stack ADD Operation",
      "slideRef": "Ch. 13, p. 15",
      "diagramId": "l6-addr-stack",
      "diagramCaption": "Ch. 13, p. 15 — Stack addressing",
      "statement": "In Stack addressing, an implicit ADD instruction pops the top two items from the stack, adds them, and pushes the result back using [SP] + 1 ← [[SP]] + [[SP] + 1]; SP ← [SP] + 1.",
      "answer": true,
      "explanation": "Correct — Slide p. 15 gives that exact register-transfer sequence for a zero-address stack ADD instruction."
    },
    {
      "id": "l6-tf-21",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Instruction Length Alignment Rules",
      "slideRef": "Ch. 13, p. 21",
      "statement": "According to instruction length design guidelines, instruction length should be smaller than the character length so multiple instructions fit inside one byte.",
      "answer": false,
      "wrongSegment": "smaller than the character length so multiple instructions fit inside one byte",
      "correction": "an equal multiple of the character length (and equal to word / memory-transfer length)",
      "distractorCorrections": [
        "an odd fraction of the memory-transfer unit to reduce bus utilization",
        "strictly smaller than the fixed-point number width to simplify sign extension"
      ],
      "explanation": "Slide p. 21 lists that instruction length should suit memory-transfer rate, equal memory-transfer unit (or multiple), equal multiple of character length, equal word length, and equal fixed-point number length."
    },
    {
      "id": "l6-tf-22",
      "lectureId": "lec6",
      "type": "tf",
      "topic": "Bit Allocation: Specialized Register Sets",
      "slideRef": "Ch. 13, p. 23",
      "statement": "When a CPU provides 2 specialized sets of 8 registers each and the opcode identifies which set is used, the register operand field must still be 4 bits wide.",
      "answer": false,
      "wrongSegment": "4 bits wide",
      "correction": "3 bits wide",
      "distractorCorrections": [
        "2 bits wide",
        "5 bits wide"
      ],
      "explanation": "Because the opcode already selects one of the two sets, the instruction only needs log₂(8) = 3 bits to select a register inside that set."
    },
    {
      "id": "l6-match-1",
      "lectureId": "lec6",
      "type": "match",
      "topic": "Addressing Modes: EA Formulas",
      "slideRef": "Ch. 13, p. 16",
      "prompt": "Match each addressing mode on the left with its exact algorithm/EA formula on the right.",
      "pairs": [
        {
          "id": "l6m1-1",
          "left": "Immediate",
          "right": "Operand = A"
        },
        {
          "id": "l6m1-2",
          "left": "Direct",
          "right": "EA = A"
        },
        {
          "id": "l6m1-3",
          "left": "Indirect",
          "right": "EA = [A]"
        },
        {
          "id": "l6m1-4",
          "left": "Register indirect",
          "right": "EA = [R]"
        },
        {
          "id": "l6m1-5",
          "left": "Displacement",
          "right": "EA = A + [R]"
        }
      ],
      "explanation": "Remember: brackets [X] mean \"contents of location X\". Removing brackets from Direct gives Operand = A (Immediate)."
    },
    {
      "id": "l6-match-2",
      "lectureId": "lec6",
      "type": "match",
      "topic": "Addressing Modes: Advantages & Disadvantages",
      "slideRef": "Ch. 13, p. 16",
      "prompt": "Match each addressing mode with its principal advantage/disadvantage pair from the summary table.",
      "pairs": [
        {
          "id": "l6m2-1",
          "left": "Direct",
          "right": "Simple / Limited address space"
        },
        {
          "id": "l6m2-2",
          "left": "Indirect",
          "right": "Large address space / Multiple memory refs"
        },
        {
          "id": "l6m2-3",
          "left": "Register",
          "right": "No memory reference / Limited address space"
        },
        {
          "id": "l6m2-4",
          "left": "Displacement",
          "right": "Flexibility / Complexity"
        },
        {
          "id": "l6m2-5",
          "left": "Stack",
          "right": "No memory reference / Limited applicability"
        }
      ],
      "explanation": "Memorize the exact rows of the Addressing Modes Summary Table (slide p. 16)."
    },
    {
      "id": "l6-match-3",
      "lectureId": "lec6",
      "type": "match",
      "topic": "Displacement Sub-Modes & Notations",
      "slideRef": "Ch. 13, p. 10–14",
      "prompt": "Match each displacement addressing variant on the left with its exact notation on the right.",
      "pairs": [
        {
          "id": "l6m3-1",
          "left": "PC-relative",
          "right": "@(A)"
        },
        {
          "id": "l6m3-2",
          "left": "Base-Register",
          "right": "R(A)"
        },
        {
          "id": "l6m3-3",
          "left": "Indexed",
          "right": "A(R)"
        },
        {
          "id": "l6m3-4",
          "left": "Preindexing",
          "right": "(A(R))"
        },
        {
          "id": "l6m3-5",
          "left": "Postindexing",
          "right": "(A)(R)"
        }
      ],
      "explanation": "Keep R(A) vs. A(R) and (A(R)) vs. (A)(R) crystal clear — these notations are classic exam traps."
    },
    {
      "id": "l6-match-4",
      "lectureId": "lec6",
      "type": "match",
      "topic": "Displacement Sub-Modes & Primary Uses",
      "slideRef": "Ch. 13, p. 10–14",
      "prompt": "Match each displacement mode on the left with its primary engineering usage on the right.",
      "pairs": [
        {
          "id": "l6m4-1",
          "left": "Relative (PC-relative)",
          "right": "Target address in conditional branches"
        },
        {
          "id": "l6m4-2",
          "left": "Base-Register",
          "right": "Implementing segmentation"
        },
        {
          "id": "l6m4-3",
          "left": "Indexed / Autoindexing",
          "right": "Referencing arrays"
        },
        {
          "id": "l6m4-4",
          "left": "Preindexing",
          "right": "Multiway branch tables"
        },
        {
          "id": "l6m4-5",
          "left": "Postindexing",
          "right": "Accessing fixed-format data blocks"
        }
      ],
      "explanation": "Every displacement variant targets a specific programming structure (branches, segments, arrays, branch tables, data blocks)."
    },
    {
      "id": "l6-match-5",
      "lectureId": "lec6",
      "type": "match",
      "topic": "Bit Allocation Factors",
      "slideRef": "Ch. 13, p. 22–23",
      "prompt": "Match each bit-allocation factor on the left with its exact slide description or trade-off on the right.",
      "pairs": [
        {
          "id": "l6m5-1",
          "left": "Number of addressing modes",
          "right": "Implicit (in opcode) vs. explicit mode bits"
        },
        {
          "id": "l6m5-2",
          "left": "Register vs. memory",
          "right": "Accumulator needs 0 bits; more regs use fewer bits"
        },
        {
          "id": "l6m5-3",
          "left": "Number of register sets",
          "right": "2 sets of 8 registers → 3 bits needed"
        },
        {
          "id": "l6m5-4",
          "left": "Address range",
          "right": "Direct rarely used; large disp needs more bits"
        },
        {
          "id": "l6m5-5",
          "left": "Address granularity",
          "right": "Byte vs. word addressing (chars vs. bit count)"
        }
      ],
      "explanation": "All 6 factors (including Number of operands) govern how instruction bits are partitioned."
    },
    {
      "id": "l6-match-6",
      "lectureId": "lec6",
      "type": "match",
      "topic": "Addressing Modes: Notations",
      "slideRef": "Ch. 13, p. 4–15",
      "prompt": "Match each core addressing mode on the left with its exact syntax notation and memory-access profile on the right.",
      "pairs": [
        {
          "id": "l6m6-1",
          "left": "Immediate",
          "right": "#A — 0 memory refs (operand inside inst)"
        },
        {
          "id": "l6m6-2",
          "left": "Direct",
          "right": "A — 1 memory ref to fetch operand"
        },
        {
          "id": "l6m6-3",
          "left": "Indirect",
          "right": "(A) — 2+ memory refs (pointer in memory)"
        },
        {
          "id": "l6m6-4",
          "left": "Register",
          "right": "R — 0 memory refs (3–5 bit field)"
        },
        {
          "id": "l6m6-5",
          "left": "Register Indirect",
          "right": "(R) — 1 memory ref (pointer in register)"
        }
      ],
      "explanation": "Note how Register Indirect mirrors Indirect while cutting memory references by one."
    },
    {
      "id": "l6-match-7",
      "lectureId": "lec6",
      "type": "match",
      "topic": "Addressing Modes: Register Transfer Effect",
      "slideRef": "Ch. 13, p. 4–8",
      "prompt": "Match each addressing-mode instruction on the left with the exact operation it performs on AC on the right.",
      "pairs": [
        {
          "id": "l6m7-1",
          "left": "ADD #5",
          "right": "AC ← [AC] + 5"
        },
        {
          "id": "l6m7-2",
          "left": "ADD 500",
          "right": "AC ← [AC] + [500]"
        },
        {
          "id": "l6m7-3",
          "left": "ADD (1000)",
          "right": "AC ← [AC] + [[1000]]"
        },
        {
          "id": "l6m7-4",
          "left": "ADD R1",
          "right": "AC ← [AC] + [R1]"
        },
        {
          "id": "l6m7-5",
          "left": "ADD (R1)",
          "right": "AC ← [AC] + [[R1]]"
        }
      ],
      "explanation": "Count the bracket levels carefully: #5 has zero brackets, 500/R1 have one, and (1000)/(R1) have two."
    },
    {
      "id": "l6-match-8",
      "lectureId": "lec6",
      "type": "match",
      "topic": "Instruction Length Design Rules",
      "slideRef": "Ch. 13, p. 21",
      "prompt": "Match each instruction-length design guideline on the left with its architectural reason or requirement on the right.",
      "pairs": [
        {
          "id": "l6m8-1",
          "left": "Memory-transfer rate",
          "right": "Avoid long inst. starving CPU via bus bottleneck"
        },
        {
          "id": "l6m8-2",
          "left": "Memory-transfer unit",
          "right": "Equal width (or clean multiple) per fetch"
        },
        {
          "id": "l6m8-3",
          "left": "Character length",
          "right": "Equal multiple of character bit width"
        },
        {
          "id": "l6m8-4",
          "left": "Word length",
          "right": "Equal to the machine’s natural word size"
        },
        {
          "id": "l6m8-5",
          "left": "Fixed-point numbers",
          "right": "Equal width of fixed-point integer values"
        }
      ],
      "explanation": "Slide p. 21 ties instruction length directly to memory transfer rate, transfer unit, character length, word length, and fixed-point number width."
    },
    {
      "id": "l6-fill-1",
      "lectureId": "lec6",
      "type": "fill",
      "topic": "Immediate Addressing Syntax",
      "slideRef": "Ch. 13, p. 4",
      "sentence": "In Immediate addressing, the standard notation shown in Lecture 6 is _____, meaning the operand value is stored right inside the instruction.",
      "options": [
        "#A",
        "(A)",
        "@(A)",
        "A(R)"
      ],
      "correctOption": "#A",
      "explanation": "Notations: Immediate = #A, Direct = A, Indirect = (A), Relative = @(A), Base-register = R(A), Indexed = A(R)."
    },
    {
      "id": "l6-fill-2",
      "lectureId": "lec6",
      "type": "fill",
      "topic": "Displacement Formula",
      "slideRef": "Ch. 13, p. 9",
      "diagramId": "l6-addr-displacement",
      "diagramCaption": "Ch. 13, p. 9 — Displacement addressing",
      "sentence": "For general Displacement addressing using address field A and register R, the Effective Address formula is EA = _____.",
      "options": [
        "A + [R]",
        "[A] + [R]",
        "[A + [R]]",
        "[R]"
      ],
      "correctOption": "A + [R]",
      "explanation": "Displacement addressing combines two fields: EA = A + [R]. (Preindexing is [A + [R]]; Postindexing is [A] + [R].)"
    },
    {
      "id": "l6-fill-3",
      "lectureId": "lec6",
      "type": "fill",
      "topic": "Preindexing Notation",
      "slideRef": "Ch. 13, p. 14",
      "sentence": "In Preindexing addressing (indexing before indirection), the notation is _____ and EA = [A + [R]].",
      "options": [
        "(A(R))",
        "(A)(R)",
        "A(R)±",
        "R(A)"
      ],
      "correctOption": "(A(R))",
      "explanation": "Parentheses wrapping the whole A(R) show indexing happens first, then indirection. Postindexing is written (A)(R)."
    },
    {
      "id": "l6-fill-4",
      "lectureId": "lec6",
      "type": "fill",
      "topic": "PC-Relative Target Usage",
      "slideRef": "Ch. 13, p. 10",
      "sentence": "The most common usage of PC-relative (Relative) addressing is defining the target address in _____ instructions.",
      "options": [
        "conditional branch",
        "stack push/pop",
        "immediate load",
        "bit masking"
      ],
      "correctOption": "conditional branch",
      "explanation": "Example from slide p. 10: BRZ @(+30) loads PC ← 30 + [PC] if the zero flag is true."
    },
    {
      "id": "l6-fill-5",
      "lectureId": "lec6",
      "type": "fill",
      "topic": "Instruction Format Design Issues",
      "slideRef": "Ch. 13, p. 20",
      "sentence": "The three key design issues for Instruction Formats are Instruction length, Allocation of bits, and _____ instructions.",
      "options": [
        "variable-length",
        "indirect",
        "hardwired",
        "stacked"
      ],
      "correctOption": "variable-length",
      "explanation": "Slide p. 20 lists the 3 key design issues: Instruction length, Allocation of bits, and Variable-length instructions."
    },
    {
      "id": "l6-fill-6",
      "lectureId": "lec6",
      "type": "fill",
      "topic": "Variable-Length Fetch Rule",
      "slideRef": "Ch. 13, p. 24",
      "sentence": "With variable-length instructions, the processor typically fetches a number of words equal to the _____ possible instruction.",
      "options": [
        "longest",
        "shortest",
        "average",
        "most frequent"
      ],
      "correctOption": "longest",
      "explanation": "Fetching enough words to hold the longest instruction guarantees the full instruction is available for decoding."
    },
    {
      "id": "l6-mcq-1",
      "lectureId": "lec6",
      "type": "mcq",
      "topic": "Purpose & Trade-Off of Addressing Modes",
      "slideRef": "Ch. 13, p. 3",
      "prompt": "Why do processors support multiple addressing modes, and what fundamental trade-off do they involve?",
      "options": [
        "To eliminate opcodes completely; trade-off is clock speed vs. power.",
        "Because the instruction address field is small; trade-off is address range/flexibility vs. number of memory references and address-calculation complexity.",
        "To allow direct hardware rewiring; trade-off is cost vs. cache size.",
        "Because registers cannot hold integers; trade-off is byte order vs. word alignment."
      ],
      "correctIndex": 1,
      "explanation": "Slide p. 3 states that addressing modes exist because the address field in an instruction is small, trading off address range/flexibility against memory references and calculation complexity."
    },
    {
      "id": "l6-mcq-3",
      "lectureId": "lec6",
      "type": "mcq",
      "topic": "Multilevel Indirect Addressing",
      "slideRef": "Ch. 13, p. 6",
      "diagramId": "l6-addr-multilevel",
      "diagramCaption": "Ch. 13, p. 6 — Multilevel indirect chain",
      "codeBlock": "Mem[100] = 200   Mem[200] = 300   Mem[300] = 400   Mem[400] = 55",
      "prompt": "Using the memory contents above, what are the Effective Address (EA) and the operand value for the multilevel indirect instruction SUB (((100)))?",
      "options": [
        "EA = 400, Operand = 55",
        "EA = 300, Operand = 400",
        "EA = 200, Operand = 300",
        "EA = 100, Operand = 200"
      ],
      "correctIndex": 0,
      "explanation": "SUB (((100))) has EA = [[[100]]] = [[200]] = [300] = 400. The operand stored at memory location 400 is 55."
    },
    {
      "id": "l6-mcq-4",
      "lectureId": "lec6",
      "type": "mcq",
      "topic": "Register vs. Register Indirect",
      "slideRef": "Ch. 13, p. 7–8",
      "prompt": "How does Register Indirect addressing (R) compare to standard memory Indirect addressing (A)?",
      "options": [
        "It requires one additional memory reference than Indirect addressing.",
        "It can only address up to 3–5 bits of memory locations.",
        "It provides a large 2ⁿ address space while requiring one fewer memory access than Indirect addressing.",
        "It uses the Program Counter implicitly as the displacement register."
      ],
      "correctIndex": 2,
      "explanation": "Because the pointer lives in a CPU register R (EA = [R]) rather than in memory, Register Indirect saves one memory reference while keeping a large 2ⁿ address space."
    },
    {
      "id": "l6-mcq-6",
      "lectureId": "lec6",
      "type": "mcq",
      "topic": "Preindexing vs. Postindexing",
      "slideRef": "Ch. 13, p. 14",
      "diagramId": "l6-addr-pre-post",
      "diagramCaption": "Ch. 13, p. 14 — Index/dereference ordering",
      "codeBlock": "A = 200   [R4] = 4   Mem[200] = 600   Mem[204] = 750   Mem[604] = 99   Mem[750] = 42",
      "prompt": "For the preindexed instruction ADD R5, (200(R4)) using the state above, what is the Effective Address (EA) and what operand is added to R5?",
      "options": [
        "EA = 604, Operand = 99",
        "EA = 204, Operand = 750",
        "EA = 600, Operand = 604",
        "EA = 750, Operand = 42"
      ],
      "correctIndex": 3,
      "explanation": "Preindexing performs indexing BEFORE indirection: EA = [A + [R]] = [200 + 4] = [204] = 750, so the operand is Mem[750] = 42."
    },
    {
      "id": "l6-mcq-7",
      "lectureId": "lec6",
      "type": "mcq",
      "topic": "Postindexing Calculation",
      "slideRef": "Ch. 13, p. 14",
      "diagramId": "l6-addr-pre-post",
      "diagramCaption": "Ch. 13, p. 14 — Index/dereference ordering",
      "codeBlock": "A = 200   [R4] = 4   Mem[200] = 600   Mem[204] = 750   Mem[604] = 99   Mem[750] = 42",
      "prompt": "Now evaluate the postindexed instruction ADD R5, (200)(R4) with the same state above. What are EA and the operand?",
      "options": [
        "EA = 604, Operand = 99",
        "EA = 750, Operand = 42",
        "EA = 204, Operand = 750",
        "EA = 200, Operand = 600"
      ],
      "correctIndex": 0,
      "explanation": "Postindexing performs indexing AFTER indirection: EA = [A] + [R] = [200] + 4 = 600 + 4 = 604, so the operand is Mem[604] = 99."
    },
    {
      "id": "l6-mcq-5",
      "lectureId": "lec6",
      "type": "mcq",
      "topic": "PC-Relative Addressing",
      "slideRef": "Ch. 13, p. 10",
      "codeBlock": "Instruction: BRZ @(+30)   Current [PC] = 500   Zero flag = 1",
      "prompt": "Using PC-relative (Relative) addressing with the state above, what value is loaded into PC when the branch is taken?",
      "options": [
        "470",
        "530",
        "30",
        "500"
      ],
      "correctIndex": 1,
      "explanation": "Relative addressing sets EA = A + [PC], where A is a signed 2’s-complement displacement. Here PC ← 30 + 500 = 530."
    },
    {
      "id": "l6-mcq-10",
      "lectureId": "lec6",
      "type": "mcq",
      "topic": "Bit Allocation: Register Sets",
      "slideRef": "Ch. 13, p. 23",
      "prompt": "Suppose a processor has 2 specialized register sets of 8 registers each (one set for data, one for displacement), and the opcode determines which set is used. How many bits are needed to specify a register operand?",
      "options": [
        "5 bits",
        "4 bits",
        "2 bits",
        "3 bits"
      ],
      "correctIndex": 3,
      "explanation": "Because the opcode already selects which of the 2 sets to use, the register field only needs log₂(8) = 3 bits to select 1 of the 8 registers in that set."
    },
    {
      "id": "l6-mcq-12",
      "lectureId": "lec6",
      "type": "mcq",
      "topic": "Variable-Length Instructions Fetching",
      "slideRef": "Ch. 13, p. 24",
      "prompt": "How does a processor typically fetch variable-length instructions from memory, and what is the main disadvantage of variable-length instruction sets?",
      "options": [
        "Fetches 1 bit at a time; reduces opcode repertoire.",
        "Fetches only half of a word; eliminates flexibility.",
        "Fetches a number of words equal to the longest possible instruction; increases processor complexity.",
        "Fetches from secondary tape storage; prevents register addressing."
      ],
      "correctIndex": 2,
      "explanation": "Pros of variable-length instructions: larger opcode repertoire and more flexible addressing. Con: increased CPU complexity. Typically the CPU fetches words equal to the longest possible instruction."
    }
  ]
};

export default lec6;
