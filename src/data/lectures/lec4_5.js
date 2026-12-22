/**
 * Lecture 4 & 5: Conceptual Theory ONLY (Language Hierarchy, Tools & RISC Design Principles)
 * Strictly NO MIPS coding, NO C-to-MIPS translation, NO binary encoding, NO register coding!
 * Grounded in Lecture4&5.pdf conceptual slides (p. 3–10, 12–16, 39).
 * Distribution (order: T/F -> Matching -> Fill -> MCQ): 38 questions = 18 T/F (12 FALSE = 66.7%, 6 TRUE = 33.3%) + 5 Matching + 7 Fill + 8 MCQ
 */

const lec4_5 = {
  "id": "lec4_5",
  "shortLabel": "L4–5",
  "title": "Lecture 4 & 5",
  "subtitle": "Languages, Tools & RISC Principles",
  "chapters": "Theory Only",
  "questions": [
    {
      "id": "l45-tf-1",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Portability of Languages",
      "slideRef": "L4, p. 7",
      "statement": "Assembly language programs are generally portable across different processor families with little or no modification.",
      "answer": false,
      "wrongSegment": "Assembly language programs",
      "correction": "High-level language programs",
      "distractorCorrections": [
        "Native machine language programs",
        "Object files produced by an assembler"
      ],
      "explanation": "High-level language programs are portable because they hide machine-dependent details. Assembly language programs are machine-specific and NOT portable."
    },
    {
      "id": "l45-tf-2",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Compiler Translation Paths",
      "slideRef": "L4, p. 4–5",
      "diagramId": "l45-compiler-paths",
      "diagramCaption": "L4, p. 5 — Compiler translation paths",
      "statement": "A compiler can translate high-level language programs into machine code either directly or indirectly via an assembler.",
      "answer": true,
      "explanation": "Correct — as illustrated on slide p. 5, a compiler may emit machine language directly or output assembly language that an assembler converts to machine language."
    },
    {
      "id": "l45-tf-3",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Programming Tools Roles",
      "slideRef": "L4, p. 9",
      "statement": "The Debugger is responsible for converting assembly language source files into object files containing machine instructions.",
      "answer": false,
      "wrongSegment": "Debugger",
      "correction": "Assembler",
      "distractorCorrections": [
        "Linker",
        "Editor"
      ],
      "explanation": "The Assembler converts assembly source files into object files containing machine instructions. The Debugger lets you trace execution and inspect instructions, memory, and registers."
    },
    {
      "id": "l45-tf-4",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "RISC Design Principles",
      "slideRef": "L4–5, p. 13",
      "statement": "Having a limited instruction set, a modest register file size, and limited addressing modes illustrates the RISC principle \"Make the common case fast.\"",
      "answer": false,
      "wrongSegment": "Make the common case fast",
      "correction": "Smaller is faster",
      "distractorCorrections": [
        "Simplicity favors regularity",
        "Good design demands good compromises"
      ],
      "explanation": "Smaller is faster covers limited instruction set, compromise on register file size, and limited addressing modes. Make the common case fast covers register-based arithmetic and immediate operands."
    },
    {
      "id": "l45-tf-5",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "ISA Definition",
      "slideRef": "L4–5, p. 12",
      "statement": "The Instruction Set Architecture (ISA) serves as the critical interface between hardware and software, specifying instruction formats, data representations, registers, memory, and addressing modes.",
      "answer": true,
      "explanation": "Correct — the ISA defines the contract visible to compilers and assembly programmers above the hardware implementation."
    },
    {
      "id": "l45-tf-6",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Big Endian Byte Order",
      "slideRef": "L4–5, p. 15",
      "statement": "In Big Endian byte order, the least significant byte (lsb) of a multi-byte word is stored at the lowest memory address.",
      "answer": false,
      "wrongSegment": "least significant byte (lsb)",
      "correction": "most significant byte (msb)",
      "distractorCorrections": [
        "middle byte of the word",
        "second byte from high memory"
      ],
      "explanation": "Big Endian stores the most significant byte (msb) in low memory and the least significant byte (lsb) in high memory."
    },
    {
      "id": "l45-tf-7",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Machine vs. Assembly Language",
      "slideRef": "L4, p. 4",
      "statement": "Assembly language instructions consist directly of binary 1s and 0s and are executed natively by the processor hardware without translation.",
      "answer": false,
      "wrongSegment": "Assembly language",
      "correction": "Machine language",
      "distractorCorrections": [
        "High-level language",
        "Application software"
      ],
      "explanation": "Machine language is native binary (1s and 0s) executed directly by hardware. Assembly language requires an assembler to translate it into machine code."
    },
    {
      "id": "l45-tf-8",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "High-Level Language Translation",
      "slideRef": "L4, p. 6",
      "statement": "A single statement written in a high-level language typically translates into several machine-level instructions.",
      "answer": true,
      "explanation": "Correct — one HLL statement expands into multiple low-level operations, which is why HLL programs are shorter and faster to write."
    },
    {
      "id": "l45-tf-9",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Programming Tools Roles",
      "slideRef": "L4, p. 9",
      "statement": "The Editor combines object files created by the assembler with link libraries to produce a single executable program.",
      "answer": false,
      "wrongSegment": "Editor",
      "correction": "Linker",
      "distractorCorrections": [
        "Debugger",
        "Compiler"
      ],
      "explanation": "The Linker merges object files and link libraries into one executable. The Editor is only used to create and edit source files."
    },
    {
      "id": "l45-tf-10",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "RISC Design Principles",
      "slideRef": "L4–5, p. 13",
      "statement": "Allowing instructions to carry immediate constant operands is cited as an example of the RISC principle \"Good design demands good compromises.\"",
      "answer": false,
      "wrongSegment": "Good design demands good compromises",
      "correction": "Make the common case fast",
      "distractorCorrections": [
        "Smaller is faster",
        "Simplicity favors regularity"
      ],
      "explanation": "Make the common case fast covers register-file arithmetic (load-store) and immediate operands. Compromises covers having three instruction formats."
    },
    {
      "id": "l45-tf-11",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Register File Usage & Spilling",
      "slideRef": "L4–5, p. 16",
      "statement": "Because programs often have more variables than registers, the compiler keeps the most frequently used variables in registers and moves the rest to memory via loads and stores.",
      "answer": true,
      "explanation": "Correct — moving less commonly used variables (or those needed later) into memory is called spilling registers."
    },
    {
      "id": "l45-tf-12",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Byte Addressing Views",
      "slideRef": "L4–5, p. 14",
      "statement": "In the two views of a 32-bit byte-addressed memory, only the word view uses byte addresses while the byte view uses word indices.",
      "answer": false,
      "wrongSegment": "only the word view uses byte addresses while the byte view uses word indices",
      "correction": "both the byte view and the word view use byte addresses",
      "distractorCorrections": [
        "both views use word indices rather than byte addresses",
        "only the byte view uses byte addresses while the word view uses word indices"
      ],
      "explanation": "Byte addressing means every index points to a byte of data, so both views use byte addresses (0, 1, 2, … for bytes; 0, 4, 8, … for aligned 4-byte words)."
    },
    {
      "id": "l45-tf-13",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "High-Level Language Translation",
      "slideRef": "L4, p. 6",
      "statement": "In a typical compilation flow, a single high-level language statement maps one-to-one to a single machine-level instruction.",
      "answer": false,
      "wrongSegment": "maps one-to-one to a single machine-level instruction",
      "correction": "translates into several machine-level instructions",
      "distractorCorrections": [
        "maps to one half of a fixed-width machine instruction",
        "is executed natively by hardware without translation"
      ],
      "explanation": "Assembly instructions map one-to-one to machine instructions, whereas a single high-level language statement typically translates into several machine-level instructions."
    },
    {
      "id": "l45-tf-14",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Why Learn Assembly Language",
      "slideRef": "L4, p. 8",
      "statement": "Writing system software and programming small embedded systems are typical cases where assembly language is chosen for direct accessibility to system hardware.",
      "answer": true,
      "explanation": "Correct — Slide p. 8 groups system software and small embedded systems under Accessibility to system hardware as a primary reason to learn assembly."
    },
    {
      "id": "l45-tf-15",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "32-Bit Byte-Addressed Capacity",
      "slideRef": "L4–5, p. 14",
      "diagramId": "l45-alignment-endian",
      "diagramCaption": "L4–5, p. 14–15 — 32-bit byte-addressed word alignment",
      "statement": "A 32-bit byte-addressed memory system holds 2³² aligned 4-byte words and 2³⁰ individual bytes.",
      "answer": false,
      "wrongSegment": "2³² aligned 4-byte words and 2³⁰ individual bytes",
      "correction": "2³⁰ aligned 4-byte words and 2³² individual bytes",
      "distractorCorrections": [
        "2³⁰ aligned 4-byte words and 2³⁰ individual bytes",
        "2²⁸ aligned 4-byte words and 2³² individual bytes"
      ],
      "explanation": "With 2³² addressable bytes and 4 bytes (2²) per word, the number of aligned 4-byte words is 2³² / 2² = 2³⁰."
    },
    {
      "id": "l45-tf-16",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Word Alignment Binary Rule",
      "slideRef": "L4–5, p. 15",
      "diagramId": "l45-alignment-endian",
      "diagramCaption": "L4–5, p. 14–15 — 32-bit byte-addressed word alignment",
      "statement": "For aligned 32-bit (4-byte) words in a byte-addressed memory, every word’s starting byte address must end with the two binary bits 10.",
      "answer": false,
      "wrongSegment": "10",
      "correction": "00",
      "distractorCorrections": [
        "01",
        "11"
      ],
      "explanation": "Aligned 4-byte word addresses are multiples of 4 (0, 4, 8, 12, …), which in binary always end with 00."
    },
    {
      "id": "l45-tf-17",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "Machine-Specific Language Layers",
      "slideRef": "L4, p. 3",
      "statement": "In the hierarchy of languages, Machine Language sits directly above Hardware and below Assembly Language, with both Machine and Assembly classified as machine-specific.",
      "answer": true,
      "explanation": "Correct — from top to bottom: Application Programs and High-Level Languages (machine-independent), then Assembly Language, Machine Language, and Hardware (machine-specific)."
    },
    {
      "id": "l45-tf-18",
      "lectureId": "lec4_5",
      "type": "tf",
      "topic": "RISC Design Principles",
      "slideRef": "L4–5, p. 13",
      "statement": "Keeping a fixed 32-bit instruction size and placing the opcode in the first 6 bits of every format exemplifies the RISC principle \"Smaller is faster.\"",
      "answer": false,
      "wrongSegment": "Smaller is faster",
      "correction": "Simplicity favors regularity",
      "distractorCorrections": [
        "Make the common case fast",
        "Good design demands good compromises"
      ],
      "explanation": "Uniform 32-bit width and a fixed 6-bit opcode position exemplify \"Simplicity favors regularity.\" \"Smaller is faster\" limits the ISA, register count, and addressing modes."
    },
    {
      "id": "l45-match-1",
      "lectureId": "lec4_5",
      "type": "match",
      "topic": "Programming Tools",
      "slideRef": "L4, p. 4–10",
      "prompt": "Match each software development tool on the left with its primary role on the right.",
      "pairs": [
        {
          "id": "l45m1-1",
          "left": "Editor",
          "right": "Create and edit source files"
        },
        {
          "id": "l45m1-2",
          "left": "Assembler",
          "right": "Translate assembly source into object files"
        },
        {
          "id": "l45m1-3",
          "left": "Linker",
          "right": "Combine object files + libraries into one executable"
        },
        {
          "id": "l45m1-4",
          "left": "Compiler",
          "right": "Translate HLL to machine code (directly or via assembler)"
        },
        {
          "id": "l45m1-5",
          "left": "Debugger",
          "right": "Trace execution and inspect memory/registers"
        }
      ],
      "explanation": "Remember the build chain: Editor → Assembler (object files) → Linker (+ link libraries → executable), with Debugger for tracing/inspection."
    },
    {
      "id": "l45-match-2",
      "lectureId": "lec4_5",
      "type": "match",
      "topic": "4 RISC Design Principles",
      "slideRef": "L4–5, p. 13 & 39",
      "prompt": "Match each RISC design principle on the left with its direct architectural implication on the right.",
      "pairs": [
        {
          "id": "l45m2-1",
          "left": "Simplicity favors regularity",
          "right": "Fixed 32-bit size; opcode always first 6 bits"
        },
        {
          "id": "l45m2-2",
          "left": "Good design demands good compromises",
          "right": "Three instruction formats instead of one"
        },
        {
          "id": "l45m2-3",
          "left": "Smaller is faster",
          "right": "Limited ISA, register file size, and addressing modes"
        },
        {
          "id": "l45m2-4",
          "left": "Make the common case fast",
          "right": "Load-store register arithmetic and immediate operands"
        }
      ],
      "explanation": "Those four design principles underpin the entire RISC ISA philosophy presented in Lectures 4 & 5."
    },
    {
      "id": "l45-match-3",
      "lectureId": "lec4_5",
      "type": "match",
      "topic": "Language, Alignment & Memory Concepts",
      "slideRef": "L4–5, p. 7–16",
      "prompt": "Match each conceptual term on the left with its exact slide definition or property on the right.",
      "pairs": [
        {
          "id": "l45m3-1",
          "left": "High-level language",
          "right": "Portable; fewer statements to develop/maintain"
        },
        {
          "id": "l45m3-2",
          "left": "Hardware accessibility",
          "right": "System software & small embedded applications"
        },
        {
          "id": "l45m3-3",
          "left": "Register spilling",
          "right": "Placing less-used variables into memory"
        },
        {
          "id": "l45m3-4",
          "left": "Aligned 32-bit word",
          "right": "Starting address is multiple of 4 (ends in 00₂)"
        },
        {
          "id": "l45m3-5",
          "left": "Big Endian order",
          "right": "Most significant byte (msb) in low memory"
        }
      ],
      "explanation": "Keep these core conceptual definitions sharp for theory and True/False exam questions."
    },
    {
      "id": "l45-match-4",
      "lectureId": "lec4_5",
      "type": "match",
      "topic": "HLL Advantages vs. Low-Level Reasons",
      "slideRef": "L4, p. 7–8",
      "prompt": "Match each language characteristic or goal on the left with the category or benefit it belongs to on the right.",
      "pairs": [
        {
          "id": "l45m4-1",
          "left": "Fewer statements to write",
          "right": "Faster program development (HLL)"
        },
        {
          "id": "l45m4-2",
          "left": "Few machine-dependent details",
          "right": "Portability across processors (HLL)"
        },
        {
          "id": "l45m4-3",
          "left": "Clearer structure for updates",
          "right": "Easier maintenance (HLL)"
        },
        {
          "id": "l45m4-4",
          "left": "System software & small embedded",
          "right": "Accessibility to hardware (Assembly)"
        },
        {
          "id": "l45m4-5",
          "left": "Tuning code & compact binaries",
          "right": "Space and time efficiency (Assembly)"
        }
      ],
      "explanation": "High-level languages optimize productivity and portability; assembly focuses on hardware accessibility and space/time efficiency."
    },
    {
      "id": "l45-match-5",
      "lectureId": "lec4_5",
      "type": "match",
      "topic": "Build Artifacts, ISA & Endianness",
      "slideRef": "L4–5, p. 10–15",
      "prompt": "Match each term on the left with its exact description in the build pipeline or memory model on the right.",
      "pairs": [
        {
          "id": "l45m5-1",
          "left": "Object file",
          "right": "Per-file machine-code output from the assembler"
        },
        {
          "id": "l45m5-2",
          "left": "Link libraries",
          "right": "Merged with object files by the linker"
        },
        {
          "id": "l45m5-3",
          "left": "ISA contract",
          "right": "Formats, data types, registers, memory & modes"
        },
        {
          "id": "l45m5-4",
          "left": "Byte address view (32-bit)",
          "right": "2³² locations numbered 0, 1, 2, …, 2³²−1"
        },
        {
          "id": "l45m5-5",
          "left": "Word address view (32-bit)",
          "right": "2³⁰ aligned words at 0, 4, 8, …, 2³²−4"
        }
      ],
      "explanation": "Review how the build pipeline artifacts differ from the ISA hardware/software interface and the two 32-bit memory views."
    },
    {
      "id": "l45-fill-1",
      "lectureId": "lec4_5",
      "type": "fill",
      "topic": "Machine Language",
      "slideRef": "L4, p. 4",
      "sentence": "Instructions written directly in binary 1s and 0s that are executed natively by the hardware form the _____ language.",
      "options": [
        "machine",
        "assembly",
        "high-level",
        "portable"
      ],
      "correctOption": "machine",
      "explanation": "Machine language is native to the processor and consists purely of binary 1s and 0s."
    },
    {
      "id": "l45-fill-2",
      "lectureId": "lec4_5",
      "type": "fill",
      "topic": "Assemble-and-Link Process",
      "slideRef": "L4, p. 10",
      "diagramId": "l45-build-pipeline",
      "diagramCaption": "L4, p. 10 — Assemble-and-link pipeline",
      "sentence": "In a multi-file project, the assembler translates each source file separately into an _____ file before linking.",
      "options": [
        "object",
        "executable",
        "library",
        "header"
      ],
      "correctOption": "object",
      "explanation": "Each source file becomes its own object file (containing machine instructions); the Linker then combines all object files with link libraries into one executable file."
    },
    {
      "id": "l45-fill-3",
      "lectureId": "lec4_5",
      "type": "fill",
      "topic": "Word Alignment",
      "slideRef": "L4–5, p. 14–15",
      "sentence": "In a byte-addressed system using 32-bit (4-byte) words, word alignment requires every word address to be a multiple of _____.",
      "options": [
        "4",
        "2",
        "8",
        "16"
      ],
      "correctOption": "4",
      "explanation": "Because each 32-bit word spans 4 consecutive bytes, aligned word addresses must be multiples of 4 (ending in binary 00)."
    },
    {
      "id": "l45-fill-4",
      "lectureId": "lec4_5",
      "type": "fill",
      "topic": "RISC Design Compromise",
      "slideRef": "L4–5, p. 13",
      "sentence": "Choosing three instruction formats rather than forcing every instruction into one rigid layout exemplifies the design principle \"Good design demands good _____.\"",
      "options": [
        "compromises",
        "regularity",
        "compilers",
        "libraries"
      ],
      "correctOption": "compromises",
      "explanation": "Providing three formats balances uniform fixed instruction width against the different field needs of register, immediate, and jump operations."
    },
    {
      "id": "l45-fill-5",
      "lectureId": "lec4_5",
      "type": "fill",
      "topic": "Assemble-and-Link Process",
      "slideRef": "L4, p. 10",
      "diagramId": "l45-build-pipeline",
      "diagramCaption": "L4, p. 10 — Assemble-and-link pipeline",
      "sentence": "To build a single executable file from a multi-file project, the Linker combines all object files together with _____.",
      "options": [
        "link libraries",
        "source editors",
        "debug traces",
        "parity bits"
      ],
      "correctOption": "link libraries",
      "explanation": "Slide p. 10 shows multiple Object Files feeding into the Linker alongside Link Libraries to emit one Executable File."
    },
    {
      "id": "l45-fill-6",
      "lectureId": "lec4_5",
      "type": "fill",
      "topic": "Register Spilling",
      "slideRef": "L4–5, p. 16",
      "sentence": "When a program needs more variables than available CPU registers, putting less commonly used variables into memory is called _____ registers.",
      "options": [
        "spilling",
        "masking",
        "linking",
        "aligning"
      ],
      "correctOption": "spilling",
      "explanation": "Slide p. 16 defines register spilling as moving less frequently used variables (or ones needed later) from registers into memory."
    },
    {
      "id": "l45-fill-7",
      "lectureId": "lec4_5",
      "type": "fill",
      "topic": "32-Bit Memory Word Count",
      "slideRef": "L4–5, p. 14",
      "sentence": "A 32-bit byte-addressed memory containing 2³² total bytes holds _____ aligned 4-byte words.",
      "options": [
        "2³⁰",
        "2³²",
        "2²⁸",
        "2¹⁶"
      ],
      "correctOption": "2³⁰",
      "explanation": "Each word occupies 4 bytes (2² bytes), so 2³² / 2² = 2³⁰ words with byte addresses 0, 4, 8, …, 2³² − 4."
    },
    {
      "id": "l45-mcq-1",
      "lectureId": "lec4_5",
      "type": "mcq",
      "topic": "Hierarchy of Languages",
      "slideRef": "L4, p. 3",
      "diagramId": "l45-lang-hierarchy",
      "diagramCaption": "L4, p. 3 — Hierarchy of languages",
      "prompt": "In the hierarchy of languages diagram, where is the boundary drawn between machine-independent and machine-specific layers?",
      "options": [
        "Between Application Programs and High-Level Languages",
        "Between Assembly Language and Machine Language",
        "Between High-Level Languages and Assembly Language",
        "Between Machine Language and Hardware"
      ],
      "correctIndex": 2,
      "explanation": "Application Programs and High-Level Languages are machine-independent; Assembly Language, Machine Language, and Hardware are machine-specific."
    },
    {
      "id": "l45-mcq-2",
      "lectureId": "lec4_5",
      "type": "mcq",
      "topic": "Machine vs. Assembly Language",
      "slideRef": "L4, p. 4 & 6",
      "prompt": "Which statement accurately distinguishes Assembly Language from a High-Level Language?",
      "options": [
        "Assembly instructions have a one-to-one correspondence with machine instructions, while one HLL statement typically translates into several machine instructions.",
        "Assembly programs are automatically portable across different processor architectures.",
        "High-level language instructions consist directly of binary 1s and 0s executed natively by hardware.",
        "High-level languages require manual hardware rewiring to change program behavior."
      ],
      "correctIndex": 0,
      "explanation": "Assembly maps 1-to-1 to machine instructions (not portable). A single HLL statement typically compiles into several machine-level instructions and is portable."
    },
    {
      "id": "l45-mcq-3",
      "lectureId": "lec4_5",
      "type": "mcq",
      "topic": "Assemble-and-Link Process",
      "slideRef": "L4, p. 9–10",
      "diagramId": "l45-build-pipeline",
      "diagramCaption": "L4, p. 10 — Assemble-and-link pipeline",
      "prompt": "In the assemble-and-link build pipeline, which tool combines object files produced by the assembler together with link libraries to produce a single executable program?",
      "options": [
        "Editor",
        "Assembler",
        "Debugger",
        "Linker"
      ],
      "correctIndex": 3,
      "explanation": "The Editor creates source files; the Assembler translates each source file into an object file; the Linker combines object files with link libraries into one executable; the Debugger traces execution."
    },
    {
      "id": "l45-mcq-4",
      "lectureId": "lec4_5",
      "type": "mcq",
      "topic": "Why Learn Assembly Language",
      "slideRef": "L4, p. 8",
      "prompt": "Which pair summarizes the two primary reasons presented in Lecture 4 for learning Assembly Language?",
      "options": [
        "Automatic portability and faster software maintenance",
        "Accessibility to system hardware and space/time efficiency",
        "Eliminating the need for compilers and link libraries",
        "Avoiding register allocation and memory alignment rules"
      ],
      "correctIndex": 1,
      "explanation": "Slide p. 8 highlights (1) accessibility to system hardware (system software, small embedded systems) and (2) space and time efficiency (performance tuning, compact code)."
    },
    {
      "id": "l45-mcq-5",
      "lectureId": "lec4_5",
      "type": "mcq",
      "topic": "RISC Design Principles",
      "slideRef": "L4–5, p. 13",
      "prompt": "Fixed 32-bit instruction size, a small number of instruction formats, and keeping the opcode in the same first 6 bits exemplify which RISC design principle?",
      "options": [
        "Smaller is faster",
        "Make the common case fast",
        "Simplicity favors regularity",
        "Good design demands good compromises"
      ],
      "correctIndex": 2,
      "explanation": "Simplicity favors regularity (uniform 32-bit width, consistent opcode position). Compromises → 3 formats. Smaller is faster → limited ISA/registers/modes. Common case fast → load-store + immediates."
    },
    {
      "id": "l45-mcq-6",
      "lectureId": "lec4_5",
      "type": "mcq",
      "topic": "Load-Store Machine Concept",
      "slideRef": "L4–5, p. 13",
      "prompt": "What characterizes a \"load-store machine\" under the principle \"Make the common case fast\"?",
      "options": [
        "Arithmetic operations take their operands from the register file (and separate loads/stores access memory), with immediate operands allowed.",
        "Every arithmetic instruction reads and writes operands directly inside main memory.",
        "All instructions must use variable byte lengths to minimize memory footprint.",
        "The CPU executes programs without using any general-purpose registers."
      ],
      "correctIndex": 0,
      "explanation": "In a load-store architecture, arithmetic operands come from the fast register file (or immediate constants inside the instruction) rather than directly from memory."
    },
    {
      "id": "l45-mcq-7",
      "lectureId": "lec4_5",
      "type": "mcq",
      "topic": "Memory Alignment & Endianness",
      "slideRef": "L4–5, p. 14–15",
      "diagramId": "l45-alignment-endian",
      "diagramCaption": "L4–5, p. 14–15 — 32-bit byte-addressed word alignment",
      "prompt": "In a 32-bit byte-addressed word-aligned Big Endian memory, which statement is true about every 4-byte word?",
      "options": [
        "Its least significant byte (lsb) is stored at the lowest memory address.",
        "Its starting byte address can be any odd or even integer.",
        "Only one byte per word can be addressed by the memory array.",
        "Its starting byte address must be a multiple of 4, and its most significant byte (msb) is in low memory."
      ],
      "correctIndex": 3,
      "explanation": "Alignment requires 32-bit (4-byte) words to start at addresses that are multiples of 4. Big Endian stores the most significant byte (msb) at the lowest byte address."
    },
    {
      "id": "l45-mcq-8",
      "lectureId": "lec4_5",
      "type": "mcq",
      "topic": "Register Spilling Concept",
      "slideRef": "L4–5, p. 16",
      "prompt": "What is meant by \"register spilling\" when a program has more variables than available CPU registers?",
      "options": [
        "Overwriting the Program Counter with data from the register file",
        "Placing less commonly used variables (or those needed later) into memory using loads and stores",
        "Deleting unused machine instructions inside the linker",
        "Splitting a single 32-bit register into four unaligned byte slots"
      ],
      "correctIndex": 1,
      "explanation": "Compilers keep the most frequently used variables in registers and \"spill\" less commonly used variables to memory via loads and stores."
    }
  ]
};

export default lec4_5;
