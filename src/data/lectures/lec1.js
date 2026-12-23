/**
 * Lecture 1: Ch. 1 Basic Concepts & Ch. 2 Performance Issues
 * Strictly grounded in Lecture1.pdf (CSE 301).
 * Distribution (order: T/F -> Matching -> Fill -> MCQ): 48 questions = 24 T/F (16 FALSE = 66.7%, 8 TRUE = 33.3%) + 6 Matching + 8 Fill + 10 MCQ
 */

const lec1 = {
  "id": "lec1",
  "shortLabel": "L1",
  "title": "Lecture 1",
  "subtitle": "Basic Concepts & Performance Issues",
  "chapters": "Ch. 1 & Ch. 2",
  "questions": [
    {
      "id": "l1-tf-1",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Architecture vs. Organization",
      "slideRef": "Ch. 1, p. 8",
      "statement": "Computer architecture refers to attributes visible to the programmer, such as control signals, memory technology, and number of cores.",
      "answer": false,
      "wrongSegment": "control signals, memory technology, and number of cores",
      "correction": "instruction set, data bit widths, I/O mechanisms, and addressing techniques",
      "distractorCorrections": [
        "instruction set, control signals, and addressing techniques",
        "memory technology, data bit widths, and I/O mechanisms"
      ],
      "explanation": "Control signals, interfaces, memory technology, and number of cores belong to organization (hidden implementation details), not architecture."
    },
    {
      "id": "l1-tf-2",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "x86 Compatibility",
      "slideRef": "Ch. 1, p. 9",
      "statement": "In the Intel x86 family, all processors share the same basic architecture for backwards code compatibility, while their organization differs across Core i3/i5/i7, Xeon, and Atom.",
      "answer": true,
      "explanation": "Correct — shared architecture preserves backwards code compatibility while differing organizations target distinct price/performance tiers."
    },
    {
      "id": "l1-tf-3",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Structure vs. Function",
      "slideRef": "Ch. 1, p. 10",
      "statement": "Function is defined as the way in which hardware components relate to each other inside a computer system.",
      "answer": false,
      "wrongSegment": "Function",
      "correction": "Structure",
      "distractorCorrections": [
        "Organization",
        "Architecture"
      ],
      "explanation": "Structure is the way components relate to each other; Function is the operation of individual components as part of the structure."
    },
    {
      "id": "l1-tf-4",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Functional Scenarios",
      "slideRef": "Ch. 1, p. 16–17",
      "diagramId": "l1-functional-view",
      "diagramCaption": "Ch. 1, p. 15–17 — Functional View of a Computer",
      "statement": "In the functional view diagram, downloading a file from the Internet to a disk is an example of Data movement.",
      "answer": false,
      "wrongSegment": "Data movement",
      "correction": "Storage",
      "distractorCorrections": [
        "Data processing to/from storage",
        "Data processing from storage to I/O"
      ],
      "explanation": "Internet download to disk moves data from I/O into the Data Storage Facility (Storage). Keyboard-to-screen is the Data movement example."
    },
    {
      "id": "l1-tf-5",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "SPECcpu2017 Characteristics",
      "slideRef": "Ch. 2, p. 27",
      "statement": "SPECcpu2017 consists of 43 processor-intensive programs written in C, C++, and Fortran, each ranging from 1K to 1.5M lines of code.",
      "answer": true,
      "explanation": "Correct — SPECcpu2017 targets CPU-intensive workloads written in C, C++, and Fortran, including compilers, video compression, and weather modeling."
    },
    {
      "id": "l1-tf-6",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "SPEC Speed Ratio",
      "slideRef": "Ch. 2, p. 28",
      "statement": "For each benchmark program x, SPEC computes the speed ratio as rₓ = Tsutₓ / Trefₓ so that a larger ratio indicates faster performance.",
      "answer": false,
      "wrongSegment": "Tsutₓ / Trefₓ",
      "correction": "Trefₓ / Tsutₓ",
      "distractorCorrections": [
        "Trefₓ / (Trefₓ + Tsutₓ)",
        "Tsutₓ / (Trefₓ + Tsutₓ)"
      ],
      "explanation": "rₓ = Trefₓ / Tsutₓ puts the system-under-test runtime in the denominator so faster (smaller) Tsutₓ yields a larger ratio."
    },
    {
      "id": "l1-tf-7",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Amdahl's Law Upper Bound",
      "slideRef": "Ch. 2, p. 31",
      "statement": "According to Amdahl's Law, as the number of processors N approaches infinity, speedup is strictly bounded by 1 / f.",
      "answer": false,
      "wrongSegment": "1 / f",
      "correction": "1 / (1 − f)",
      "distractorCorrections": [
        "f / (1 − f)",
        "1 / (f × (1 − f))"
      ],
      "explanation": "As N → ∞, f/N vanishes, leaving Speedup → 1 / (1 − f). The sequential fraction (1 − f) caps maximum speedup."
    },
    {
      "id": "l1-tf-8",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Amdahl's Law Serial Limit",
      "slideRef": "Ch. 2, p. 31",
      "statement": "When the parallelizable fraction f approaches 0, Amdahl's Law shows that speedup approaches 1 regardless of how many processors N are added.",
      "answer": true,
      "explanation": "Correct — parallel processors have little effect when f is small; plugging f = 0 into 1/((1 − f) + f/N) yields exactly 1."
    },
    {
      "id": "l1-tf-9",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "SPECcpu2017 Sub-Suites",
      "slideRef": "Ch. 2, p. 27",
      "statement": "Within SPECcpu2017, SPECspeed2017 is designed specifically to measure multi-task throughput performance.",
      "answer": false,
      "wrongSegment": "SPECspeed2017",
      "correction": "SPECrate2017",
      "distractorCorrections": [
        "SPECjvm2008",
        "SPECsfs2014"
      ],
      "explanation": "SPECspeed2017 (10 Int + 10 FP) targets single-task performance, whereas SPECrate2017 (10 Int + 13 FP) targets multi-task performance."
    },
    {
      "id": "l1-tf-10",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Architecture vs. Organization",
      "slideRef": "Ch. 1, p. 8",
      "statement": "Computer organization refers to attributes directly visible to the programmer, such as whether a multiply instruction exists.",
      "answer": false,
      "wrongSegment": "organization",
      "correction": "architecture",
      "distractorCorrections": [
        "structure",
        "function"
      ],
      "explanation": "Architecture covers programmer-visible attributes (like whether a multiply instruction exists); organization covers how it is implemented in hardware."
    },
    {
      "id": "l1-tf-11",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Top-Level Structural Context",
      "slideRef": "Ch. 1, p. 11",
      "statement": "In the top-level structural view, a computer interacts with its external environment via peripherals and communication lines.",
      "answer": true,
      "explanation": "Correct — peripherals and communication lines connect to the outer boundary of the Computer, while CPU, Main Memory, I/O, and Systems Interconnection sit inside."
    },
    {
      "id": "l1-tf-12",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Control Unit Decomposition",
      "slideRef": "Ch. 1, p. 12–13",
      "diagramId": "l1-structure-cu-quiz",
      "diagramCaption": "Ch. 1, p. 12–13 — Hierarchical hardware structure",
      "statement": "In the hierarchical hardware diagrams, Control Memory and Sequencing Logic are top-level components directly inside the Computer alongside Main Memory and I/O.",
      "answer": false,
      "wrongSegment": "the Computer alongside Main Memory and I/O",
      "correction": "the Control Unit (CU) inside the CPU",
      "distractorCorrections": [
        "the ALU inside the CPU",
        "the Internal CPU Interconnection"
      ],
      "explanation": "Control Memory, Sequencing Logic, and CU Registers/Decoders reside inside the Control Unit, which itself sits inside the CPU."
    },
    {
      "id": "l1-tf-13",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Functional View Scenarios",
      "slideRef": "Ch. 1, p. 18–19",
      "diagramId": "l1-functional-view",
      "diagramCaption": "Ch. 1, p. 18–19 — Functional View of a Computer",
      "statement": "In the functional view of a computer, updating a bank statement illustrates Data processing from storage to I/O.",
      "answer": false,
      "wrongSegment": "from storage to I/O",
      "correction": "to/from storage",
      "distractorCorrections": [
        "between I/O and Control",
        "from I/O to storage"
      ],
      "explanation": "Updating a bank statement reads from storage, processes it, and writes back to storage (to/from storage). Printing a bank statement is processing from storage to I/O."
    },
    {
      "id": "l1-tf-14",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Processor Evaluation Factors",
      "slideRef": "Ch. 2, p. 21",
      "statement": "When evaluating processors, engineers consider factors such as cost, size, power consumption, and performance.",
      "answer": true,
      "explanation": "Correct — Lecture 1 notes that performance is evaluated alongside cost, size, power consumption, and other system constraints."
    },
    {
      "id": "l1-tf-15",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Clock Speed & Cycle Time",
      "slideRef": "Ch. 2, p. 22",
      "statement": "If a processor doubles its clock speed (f), the duration of each clock cycle (τ) doubles as well.",
      "answer": false,
      "wrongSegment": "doubles as well",
      "correction": "is halved",
      "distractorCorrections": [
        "remains unchanged",
        "is cut to one quarter"
      ],
      "explanation": "Because τ = 1 / f, clock cycle duration is inversely proportional to clock speed."
    },
    {
      "id": "l1-tf-16",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Benchmark Program Characteristics",
      "slideRef": "Ch. 2, p. 26",
      "statement": "To compare different processor families fairly, benchmark programs should be written in machine-specific assembly language.",
      "answer": false,
      "wrongSegment": "machine-specific assembly language",
      "correction": "high-level (machine-independent) language",
      "distractorCorrections": [
        "vendor-specific assembly language",
        "low-level microcode"
      ],
      "explanation": "Benchmarks must be written in a high-level language so the same standard workload can run fairly across different ISAs."
    },
    {
      "id": "l1-tf-17",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "SPEC Benchmark Suites",
      "slideRef": "Ch. 2, p. 27",
      "statement": "SPECjvm2008 is the SPEC benchmark suite designed to evaluate Java virtual machine performance.",
      "answer": true,
      "explanation": "Correct — SPECcpu2017 targets CPU-intensive apps, SPECjvm2008 targets Java virtual machines, and SPECsfs2014 targets file servers."
    },
    {
      "id": "l1-tf-18",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Amdahl's Law Graph",
      "slideRef": "Ch. 2, p. 32",
      "diagramId": "l1-amdahl-curves",
      "diagramCaption": "Ch. 2, p. 32 — Amdahl's Law speedup curves",
      "statement": "On the Amdahl's Law speedup graph, a program with parallel fraction f = 0.75 approaches a maximum speedup of 20 as processor count reaches 1,000.",
      "answer": false,
      "wrongSegment": "20",
      "correction": "4",
      "distractorCorrections": [
        "10",
        "2"
      ],
      "explanation": "Maximum speedup = 1 / (1 − f). For f = 0.75, max = 1 / 0.25 = 4. (f = 0.95 approaches 20; f = 0.90 approaches 10; f = 0.50 approaches 2.)"
    },
    {
      "id": "l1-tf-19",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Performance Assessment (Work vs. Time)",
      "slideRef": "Ch. 2, p. 21",
      "statement": "In processor performance assessment, Work measurement is universally fixed in seconds while Time measurement is system-specific.",
      "answer": false,
      "wrongSegment": "Work measurement is universally fixed in seconds while Time measurement is system-specific",
      "correction": "Time measurement is straightforward (seconds, minutes, hours) while Work measurement is system-specific",
      "distractorCorrections": [
        "both Work and Time measurements are system-specific task counts",
        "both Work and Time are measured strictly in cycles per instruction"
      ],
      "explanation": "Slide p. 21 states Time measurement is straightforward (seconds, minutes, hours), whereas Work depends on the system (e.g., cars assembled per hour)."
    },
    {
      "id": "l1-tf-20",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "MIPS vs. Programs-per-Second",
      "slideRef": "Ch. 2, p. 25",
      "statement": "For a 400-MHz processor running a 2-million-instruction program with average CPI = 2.24, the MIPS rate (Rₘ ≈ 178) is twice the programs-per-second rate (Rₚ ≈ 89).",
      "answer": true,
      "explanation": "Correct — Rₘ = 400 / 2.24 ≈ 178 MIPS and Rₚ = 400 / (2.24 × 2) ≈ 89 PPS because each program executes 2 million instructions."
    },
    {
      "id": "l1-tf-21",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "IPS Rate vs. Execution Time",
      "slideRef": "Ch. 2, p. 24",
      "statement": "The instructions-per-second rate (Rᵢ) equals CPI / f, whereas the average time to execute one instruction (Tᵢ) equals f / CPI.",
      "answer": false,
      "wrongSegment": "CPI / f, whereas the average time to execute one instruction (Tᵢ) equals f / CPI",
      "correction": "f / CPI, whereas the average time to execute one instruction (Tᵢ) equals CPI / f",
      "distractorCorrections": [
        "I_c × CPI / f, whereas Tᵢ equals f / (I_c × CPI)",
        "f / (CPI × 10⁶), whereas Tᵢ equals CPI × 10⁶ / f"
      ],
      "explanation": "Tᵢ = CPI × τ = CPI / f, and Rᵢ = 1 / Tᵢ = f / CPI. Dividing Rᵢ by 10⁶ gives Rₘ (MIPS)."
    },
    {
      "id": "l1-tf-22",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Generalized Amdahl's Law",
      "slideRef": "Ch. 2, p. 31",
      "statement": "In Generalized Amdahl's Law, if an enhancement speeds up fraction f of a program by a factor k, the enhanced portion contributes f × k to the denominator of Speedup.",
      "answer": false,
      "wrongSegment": "f × k",
      "correction": "f / k",
      "distractorCorrections": [
        "(1 − f) / k",
        "(1 − f) × k"
      ],
      "explanation": "Generalized Amdahl’s Law gives Speedup = 1 / ((1 − f) + f / k). Speeding up fraction f by factor k reduces its execution time to f / k."
    },
    {
      "id": "l1-tf-23",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Amdahl's Law Speedup Definition",
      "slideRef": "Ch. 2, p. 30–31",
      "statement": "Speedup is defined as the ratio of execution time on a single processor (or before an enhancement) to execution time on N processors (or after the enhancement).",
      "answer": true,
      "explanation": "Correct — keeping \"before / after\" in the ratio ensures an improvement produces a Speedup greater than 1."
    },
    {
      "id": "l1-tf-24",
      "lectureId": "lec1",
      "type": "tf",
      "topic": "Benchmark Program Characteristics",
      "slideRef": "Ch. 2, p. 26",
      "statement": "One required characteristic of a standard benchmark program is that it must represent only a single narrow application type so comparisons stay simple.",
      "answer": false,
      "wrongSegment": "only a single narrow application type",
      "correction": "different programming styles and applications",
      "distractorCorrections": [
        "only floating-point scientific kernels",
        "only integer compiler workloads"
      ],
      "explanation": "Slide p. 26 lists four traits: high-level (machine-independent), representing different programming styles and applications, measured easily, and widely distributed."
    },
    {
      "id": "l1-match-1",
      "lectureId": "lec1",
      "type": "match",
      "topic": "Performance Formulas",
      "slideRef": "Ch. 2, p. 22–28",
      "prompt": "Match each performance metric on the left with its exact formula on the right.",
      "pairs": [
        {
          "id": "m1-1",
          "left": "Cycle time (τ)",
          "right": "1 / f"
        },
        {
          "id": "m1-2",
          "left": "IPS rate (Rᵢ)",
          "right": "f / CPI"
        },
        {
          "id": "m1-3",
          "left": "MIPS rate (Rₘ)",
          "right": "f / (CPI × 10⁶)"
        },
        {
          "id": "m1-4",
          "left": "Program time (Tₚ)",
          "right": "(I_c × CPI) / f"
        },
        {
          "id": "m1-5",
          "left": "SPEC Speed ratio (rₓ)",
          "right": "Trefₓ / Tsutₓ"
        }
      ],
      "explanation": "Memorize the reciprocal pairs: τ = 1/f, Rᵢ = 1/Tᵢ = f/CPI, Rₘ = Rᵢ/10⁶, Rₚ = 1/Tₚ = f/(I_c × CPI), and rₓ = Trefₓ/Tsutₓ."
    },
    {
      "id": "l1-match-2",
      "lectureId": "lec1",
      "type": "match",
      "topic": "Structure & Functional Examples",
      "slideRef": "Ch. 1, p. 8–19",
      "prompt": "Match each concept or computer operation with its exact classification from Lecture 1.",
      "pairs": [
        {
          "id": "m2-1",
          "left": "Keyboard to screen",
          "right": "Data movement"
        },
        {
          "id": "m2-2",
          "left": "Internet download to disk",
          "right": "Storage"
        },
        {
          "id": "m2-3",
          "left": "Updating a bank statement",
          "right": "Processing to/from storage"
        },
        {
          "id": "m2-4",
          "left": "Hardware multiply vs. repeated addition",
          "right": "Organization"
        },
        {
          "id": "m2-5",
          "left": "Existence of a multiply instruction",
          "right": "Architecture"
        }
      ],
      "explanation": "Whether an instruction exists is visible to the programmer (architecture); how it is built in hardware is hidden (organization)."
    },
    {
      "id": "l1-match-3",
      "lectureId": "lec1",
      "type": "match",
      "topic": "SPEC Suites & Amdahl Limits",
      "slideRef": "Ch. 2, p. 27–32",
      "prompt": "Match each SPEC suite or Amdahl parallel fraction with its exact characteristic or speedup limit.",
      "pairs": [
        {
          "id": "l1m3-1",
          "left": "SPECcpu2017",
          "right": "43 processor-intensive programs"
        },
        {
          "id": "l1m3-2",
          "left": "SPECspeed2017",
          "right": "Single-task target (10 Int + 10 FP)"
        },
        {
          "id": "l1m3-3",
          "left": "SPECrate2017",
          "right": "Multi-task target (10 Int + 13 FP)"
        },
        {
          "id": "l1m3-4",
          "left": "Amdahl f = 0.50 (N → ∞)",
          "right": "Maximum speedup = 2"
        },
        {
          "id": "l1m3-5",
          "left": "Amdahl f = 0.95 (N → ∞)",
          "right": "Maximum speedup = 20"
        }
      ],
      "explanation": "As N → ∞, speedup approaches 1 / (1 − f): 0.50 → 2, 0.75 → 4, 0.90 → 10, and 0.95 → 20."
    },
    {
      "id": "l1-match-4",
      "lectureId": "lec1",
      "type": "match",
      "topic": "Hardware Hierarchy & Definitions",
      "slideRef": "Ch. 1, p. 10–19",
      "prompt": "Match each foundational term or system level with its exact slide definition or components.",
      "pairs": [
        {
          "id": "l1m4-1",
          "left": "Structure",
          "right": "Way components relate to each other"
        },
        {
          "id": "l1m4-2",
          "left": "Function",
          "right": "Operation of individual components"
        },
        {
          "id": "l1m4-3",
          "left": "CPU components",
          "right": "Registers, ALU, CU, Internal interconnection"
        },
        {
          "id": "l1m4-4",
          "left": "Control Unit components",
          "right": "Sequencing logic, CU regs/decoders, Control memory"
        },
        {
          "id": "l1m4-5",
          "left": "Printing a bank statement",
          "right": "Data processing from storage to I/O"
        }
      ],
      "explanation": "Keep the three structural levels (Computer → CPU → Control Unit) distinct from the four functional view scenarios."
    },
    {
      "id": "l1-match-5",
      "lectureId": "lec1",
      "type": "match",
      "topic": "Performance Trade-offs & Relationships",
      "slideRef": "Ch. 2, p. 21–28",
      "prompt": "Match each performance scenario or concept on the left with its correct effect or property on the right.",
      "pairs": [
        {
          "id": "l1m5-1",
          "left": "Clock frequency (f) doubles",
          "right": "Clock cycle duration (τ) is halved"
        },
        {
          "id": "l1m5-2",
          "left": "Average CPI rises (same I_c and f)",
          "right": "Total program execution time (Tₚ) increases"
        },
        {
          "id": "l1m5-3",
          "left": "Comparing raw MIPS across ISAs",
          "right": "Misleading because work per instruction differs"
        },
        {
          "id": "l1m5-4",
          "left": "Higher SPEC ratio (rₓ = Trefₓ / Tsutₓ)",
          "right": "Faster system under test (smaller Tsutₓ)"
        },
        {
          "id": "l1m5-5",
          "left": "Work vs. Time assessment",
          "right": "Time is universal; Work is system-specific"
        }
      ],
      "explanation": "Performance = Work / Time, τ = 1 / f, Tₚ = (I_c × CPI) / f, and rₓ = Trefₓ / Tsutₓ. Raw MIPS cannot fairly compare different instruction sets (e.g., CISC vs. RISC)."
    },
    {
      "id": "l1-match-6",
      "lectureId": "lec1",
      "type": "match",
      "topic": "Amdahl's Law Parameters & Limits",
      "slideRef": "Ch. 2, p. 30–31",
      "prompt": "Match each Amdahl's Law symbol or limiting case on the left with its exact meaning on the right.",
      "pairs": [
        {
          "id": "l1m6-1",
          "left": "Fraction f",
          "right": "Enhanced or parallelizable portion of program"
        },
        {
          "id": "l1m6-2",
          "left": "Fraction (1 − f)",
          "right": "Unenhanced / strictly sequential portion"
        },
        {
          "id": "l1m6-3",
          "left": "Factor k",
          "right": "Speedup applied to fraction f only"
        },
        {
          "id": "l1m6-4",
          "left": "Limit as f → 0",
          "right": "Speedup approaches 1"
        },
        {
          "id": "l1m6-5",
          "left": "Limit as N → ∞",
          "right": "Speedup bounded by 1 / (1 − f)"
        }
      ],
      "explanation": "Replacing N with any enhancement speedup factor k generalizes Amdahl’s Law to any system improvement."
    },
    {
      "id": "l1-fill-1",
      "lectureId": "lec1",
      "type": "fill",
      "topic": "Top-Level Computer Structure",
      "slideRef": "Ch. 1, p. 11",
      "sentence": "The four top-level structural components of a computer are CPU, Main Memory, I/O, and _____.",
      "options": [
        "Systems Interconnection",
        "Control Memory",
        "Sequencing Logic",
        "Instruction Decoder"
      ],
      "correctOption": "Systems Interconnection",
      "explanation": "Top-level structure comprises CPU, Main Memory, I/O, and Systems Interconnection. The other three are internal CPU/CU components."
    },
    {
      "id": "l1-fill-2",
      "lectureId": "lec1",
      "type": "fill",
      "topic": "Instruction Execution Time",
      "slideRef": "Ch. 2, p. 24",
      "sentence": "The average time to execute a single instruction is given by Tᵢ = CPI × τ = _____.",
      "options": [
        "CPI / f",
        "f / CPI",
        "I_c × CPI / f",
        "f / (CPI × 10⁶)"
      ],
      "correctOption": "CPI / f",
      "explanation": "Since cycle time τ = 1/f, Tᵢ = CPI × τ = CPI / f. Its reciprocal f/CPI is the IPS rate Rᵢ."
    },
    {
      "id": "l1-fill-3",
      "lectureId": "lec1",
      "type": "fill",
      "topic": "SPEC Benchmarks",
      "slideRef": "Ch. 2, p. 27",
      "sentence": "In the SPEC benchmark family, _____ is the suite designed to evaluate file server performance.",
      "options": [
        "SPECsfs2014",
        "SPECjvm2008",
        "SPECrate2017",
        "SPECspeed2017"
      ],
      "correctOption": "SPECsfs2014",
      "explanation": "SPECsfs2014 evaluates file servers, SPECjvm2008 evaluates Java virtual machines, and SPECcpu2017 evaluates processor-intensive programs."
    },
    {
      "id": "l1-fill-4",
      "lectureId": "lec1",
      "type": "fill",
      "topic": "Performance Definition",
      "slideRef": "Ch. 2, p. 21",
      "sentence": "According to the lecture performance assessment formula, Performance equals _____ divided by Time.",
      "options": [
        "Work",
        "Clock Speed",
        "Power",
        "Instruction Count"
      ],
      "correctOption": "Work",
      "explanation": "Performance = Work / Time. Time measurement is straightforward, while Work measurement is system-specific (e.g., cars assembled per hour)."
    },
    {
      "id": "l1-fill-5",
      "lectureId": "lec1",
      "type": "fill",
      "topic": "Control Unit Structure",
      "slideRef": "Ch. 1, p. 13",
      "diagramId": "l1-structure-cu-quiz",
      "diagramCaption": "Ch. 1, p. 13 — Control Unit structure",
      "sentence": "The three internal components shown inside the Control Unit diagram are Sequencing Logic, Control Unit Registers and Decoders, and _____.",
      "options": [
        "Control Memory",
        "Main Memory",
        "Systems Interconnection",
        "ALU"
      ],
      "correctOption": "Control Memory",
      "explanation": "Control Memory sits inside the Control Unit alongside Sequencing Logic and CU Registers & Decoders."
    },
    {
      "id": "l1-fill-6",
      "lectureId": "lec1",
      "type": "fill",
      "topic": "Average CPI Formula",
      "slideRef": "Ch. 2, p. 23",
      "sentence": "Average CPI for a program with n instruction types equals ∑(CPIₓ × Iₓ) divided by _____.",
      "options": [
        "I_c",
        "f",
        "τ",
        "Rₘ"
      ],
      "correctOption": "I_c",
      "explanation": "I_c is the total instruction count of the program, so CPI = ∑(CPIₓ × Iₓ) / I_c."
    },
    {
      "id": "l1-fill-7",
      "lectureId": "lec1",
      "type": "fill",
      "topic": "Benchmark Characteristics",
      "slideRef": "Ch. 2, p. 26",
      "sentence": "A standard benchmark program is written in a high-level language, represents diverse applications, is measured easily, and is _____.",
      "options": [
        "widely distributed",
        "proprietary",
        "machine-specific",
        "fixed-frequency"
      ],
      "correctOption": "widely distributed",
      "explanation": "Slide p. 26 lists four benchmark traits: high-level (machine-independent), representative of different apps, easily measured, and widely distributed."
    },
    {
      "id": "l1-fill-8",
      "lectureId": "lec1",
      "type": "fill",
      "topic": "Amdahl's Law Asymptote",
      "slideRef": "Ch. 2, p. 31–32",
      "diagramId": "l1-amdahl-curves",
      "diagramCaption": "Ch. 2, p. 32 — Amdahl's Law speedup curves",
      "sentence": "According to Amdahl's Law, if 90% of a program is parallelizable (f = 0.90), the theoretical upper bound on speedup as N → ∞ is _____.",
      "options": [
        "10",
        "9",
        "20",
        "90"
      ],
      "correctOption": "10",
      "explanation": "Upper bound = 1 / (1 − f) = 1 / (1 − 0.90) = 1 / 0.10 = 10."
    },
    {
      "id": "l1-mcq-1",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "Architecture vs. Organization",
      "slideRef": "Ch. 1, p. 8–9",
      "prompt": "Why can older Intel x86 software run on newer Core i7 and Xeon processors without recompilation, even though their internal designs differ?",
      "options": [
        "They share the exact same hardware organization and control signals.",
        "They share the same basic computer architecture, providing backwards code compatibility.",
        "They use identical memory technology and the same number of cores.",
        "They execute identical repeated-addition circuits for every multiply instruction."
      ],
      "correctIndex": 1,
      "explanation": "All Intel x86 family processors share the same basic architecture (visible to the programmer) for code compatibility, while organization differs across Core i3/i5/i7, Xeon, and Atom."
    },
    {
      "id": "l1-mcq-2",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "Control Unit Structure",
      "slideRef": "Ch. 1, p. 13",
      "diagramId": "l1-structure-cu-quiz",
      "diagramCaption": "Ch. 1, p. 13 — Control Unit nested breakdown",
      "prompt": "According to the Control Unit structural breakdown diagram, which trio of components sits inside the Control Unit?",
      "options": [
        "Registers, ALU, and System Bus",
        "Main Memory, I/O Module, and CPU",
        "PC, MAR, and MBR",
        "Sequencing Logic, Control Unit Registers and Decoders, and Control Memory"
      ],
      "correctIndex": 3,
      "explanation": "The Control Unit decomposes into Sequencing Logic, Control Unit Registers and Decoders, and Control Memory."
    },
    {
      "id": "l1-mcq-3",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "Functional View",
      "slideRef": "Ch. 1, p. 19",
      "diagramId": "l1-functional-view",
      "diagramCaption": "Ch. 1, p. 15 — Functional View of a Computer",
      "prompt": "In the functional view of a computer, which scenario illustrates \"Data Processing from Storage to I/O\"?",
      "options": [
        "Printing a bank statement",
        "Sending keystrokes from a keyboard directly to a screen",
        "Downloading a file from the Internet to a disk",
        "Updating a bank statement stored in memory/disk"
      ],
      "correctIndex": 0,
      "explanation": "Printing a bank statement reads stored data, processes/formats it, and sends it to I/O. Updating a bank statement is processing to/from storage; download is storage; keyboard-to-screen is data movement."
    },
    {
      "id": "l1-mcq-12",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "CPU Internal Structure",
      "slideRef": "Ch. 1, p. 12",
      "diagramId": "l1-structure-cpu-quiz",
      "diagramCaption": "Ch. 1, p. 12 — CPU internal structure",
      "prompt": "According to the top-down CPU structure diagram, which four components make up the CPU?",
      "options": [
        "Main Memory, I/O, System Bus, and Peripherals",
        "Sequencing Logic, Control Memory, Decoders, and ALU",
        "Registers, Arithmetic and Logic Unit (ALU), Control Unit, and Internal CPU Interconnection",
        "Program Counter, MAR, MBR, and Cache Memory"
      ],
      "correctIndex": 2,
      "explanation": "The CPU decomposes directly into Registers, ALU, Control Unit, and Internal CPU Interconnection. Sequencing Logic and Control Memory sit inside the Control Unit."
    },
    {
      "id": "l1-mcq-14",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "Weighted CPI Calculation",
      "slideRef": "Ch. 2, p. 23",
      "prompt": "A program consists of 50% ALU ops (CPI = 1), 25% Load/Store (CPI = 2), 15% Branch (CPI = 4), and 10% Floating-Point ops (CPI = 6). What is the average CPI?",
      "options": [
        "1.95",
        "2.50",
        "3.25",
        "2.20"
      ],
      "correctIndex": 3,
      "explanation": "Average CPI = (1 × 0.50) + (2 × 0.25) + (4 × 0.15) + (6 × 0.10) = 0.50 + 0.50 + 0.60 + 0.60 = 2.20."
    },
    {
      "id": "l1-mcq-16",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "MIPS Rate Calculation",
      "slideRef": "Ch. 2, p. 24",
      "prompt": "What is the MIPS rate (Rₘ) of a 2.0-GHz processor running a workload whose average CPI is 2.5?",
      "options": [
        "500 MIPS",
        "1,250 MIPS",
        "800 MIPS",
        "2,000 MIPS"
      ],
      "correctIndex": 2,
      "explanation": "Rₘ = f / (CPI × 10⁶) = (2.0 × 10⁹) / (2.5 × 10⁶) = 2,000 / 2.5 = 800 MIPS."
    },
    {
      "id": "l1-mcq-7",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "Benchmarking Rationale",
      "slideRef": "Ch. 2, p. 26",
      "prompt": "Why can IPS (Rᵢ) and MIPS (Rₘ) NOT be used reliably to compare two processors with different instruction sets (such as CISC vs. RISC)?",
      "options": [
        "Different ISAs accomplish different amounts of work per instruction, so instruction counts are not comparable.",
        "MIPS ignores clock frequency f entirely when computing execution rate.",
        "RISC processors execute instructions without using clock cycles.",
        "IPS can only measure floating-point operations and ignores integer code."
      ],
      "correctIndex": 0,
      "explanation": "Because CISC and RISC instructions perform different amounts of work, comparing raw instruction rates (Rᵢ or Rₘ) is misleading; standard benchmark programs measure real task execution instead."
    },
    {
      "id": "l1-mcq-18",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "Amdahl's Law Calculation",
      "slideRef": "Ch. 2, p. 30–32",
      "diagramId": "l1-amdahl-curves",
      "diagramCaption": "Ch. 2, p. 32 — Amdahl's Law speedup curves",
      "prompt": "If 90% of a program can execute in parallel (f = 0.90) on N = 10 processors, what is the speedup predicted by Amdahl's Law?",
      "options": [
        "9.00",
        "5.26",
        "10.00",
        "1.90"
      ],
      "correctIndex": 1,
      "explanation": "Speedup = 1 / ((1 − f) + f / N) = 1 / (0.10 + 0.90 / 10) = 1 / (0.10 + 0.09) = 1 / 0.19 ≈ 5.26. (As N → ∞, it approaches 10.)"
    },
    {
      "id": "l1-mcq-19",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "Architecture vs. Organization",
      "slideRef": "Ch. 1 Sheet, Q1",
      "prompt": "For any two processors to have the same architecture, they must:",
      "options": [
        "produce the same number of control signals",
        "support the same set of machine instructions",
        "have the same number of cache levels on chip",
        "both produce the same number of control signals and support the same machine instructions"
      ],
      "correctIndex": 1,
      "explanation": "Architecture covers programmer-visible attributes, primarily the set of machine instructions. Control signals and the number of cache levels are hidden organization (implementation) details."
    },
    {
      "id": "l1-mcq-20",
      "lectureId": "lec1",
      "type": "mcq",
      "topic": "Basic Computer Functions",
      "slideRef": "Ch. 1 Sheet, Q2",
      "prompt": "Which computer facility does NOT get involved when updating a variable x with the high-level language command ++x; ?",
      "options": [
        "Data movement",
        "Control",
        "Data processing",
        "Data storage"
      ],
      "correctIndex": 0,
      "explanation": "Executing ++x reads x from storage, increments it (data processing), stores it back (data storage), and is coordinated by control. No I/O transfer (data movement) is involved."
    }
  ]
};

export default lec1;
