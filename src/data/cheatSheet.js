/**
 * Per-lecture quick-reference cheat sheet tables, formulas, and exam traps.
 * Strictly grounded in attached CSE 301 lecture slides (Lectures 1–10).
 */
export const CHEAT_SHEET_SECTIONS = [
  {
    lectureId: 'lec1',
    shortLabel: 'L1',
    title: 'Lecture 1 — Basic Concepts & Performance Issues',
    subtitle: 'Ch. 1 & Ch. 2',
    formulas: [
      {
        label: 'Performance',
        expression: 'Performance = Work / Time',
        note: 'Time is straightforward; Work is system-specific.',
      },
      {
        label: 'Clock Cycle Time',
        expression: 'τ = 1 / f',
        note: 'f in Hz (cycles/sec), τ in seconds.',
      },
      {
        label: 'Average CPI',
        expression: 'CPI = ∑(CPIₓ × Iₓ) / I_c',
        note: 'Weighted average across all instruction types.',
      },
      {
        label: 'Avg. Instruction Time',
        expression: 'Tᵢ = CPI × τ = CPI / f',
        note: 'Reciprocal gives IPS rate Rᵢ.',
      },
      {
        label: 'IPS Rate',
        expression: 'Rᵢ = 1 / Tᵢ = f / CPI',
        note: 'Instructions per second.',
      },
      {
        label: 'MIPS Rate',
        expression: 'Rₘ = Rᵢ / 10⁶ = f / (CPI × 10⁶)',
        note: 'Millions of instructions per second.',
      },
      {
        label: 'Program Time',
        expression: 'Tₚ = I_c × Tᵢ = (I_c × CPI) / f',
        note: 'Total execution time for I_c instructions.',
      },
      {
        label: 'PPS Rate',
        expression: 'Rₚ = 1 / Tₚ = f / (I_c × CPI)',
        note: 'Programs executed per second.',
      },
      {
        label: 'SPEC Speed Ratio',
        expression: 'rₓ = Trefₓ / Tsutₓ',
        note: 'Higher ratio means faster system under test.',
      },
      {
        label: 'SPEC Geometric Mean',
        expression: 'r_g = (∏ rₓ)^(1/n)',
        note: 'Overall score across n benchmark programs.',
      },
      {
        label: "Amdahl's Law (1967)",
        expression: 'Speedup = 1 / ((1 − f) + f / N)',
        note: 'Parallel fraction f on N processors. As f→0 ⇒ 1; as N→∞ ⇒ 1/(1−f).',
      },
      {
        label: "Generalized Amdahl's Law",
        expression: 'Speedup = 1 / ((1 − f) + f / k)',
        note: 'Enhancement speeds up fraction f by factor k.',
      },
    ],
    tables: [
      {
        id: 'l1-arch-org',
        title: 'Architecture vs. Organization',
        headers: ['Aspect', 'Architecture', 'Organization'],
        rows: [
          ['Visibility', 'Visible to programmer', 'Hidden implementation details'],
          [
            'Examples',
            'ISA, data bit widths, I/O mechanisms, addressing techniques',
            'Control signals, interfaces, memory tech, number of cores',
          ],
          [
            'Multiply Question',
            'Is there a multiply instruction?',
            'Hardware multiply unit vs. repeated addition?',
          ],
          [
            'Intel x86 Family',
            'Shared across all x86 (backwards compatibility)',
            'Differs across Core i3/i5/i7, Xeon, Atom',
          ],
        ],
      },
      {
        id: 'l1-structure',
        title: 'Hierarchical Hardware Structure',
        headers: ['Level', 'Components'],
        rows: [
          ['Top-Level Computer', 'CPU, Main Memory, I/O, Systems Interconnection'],
          ['CPU', 'Registers, ALU, Control Unit, Internal CPU Interconnection'],
          ['Control Unit', 'Sequencing Logic, CU Registers & Decoders, Control Memory'],
        ],
      },
      {
        id: 'l1-functions',
        title: 'Four Functional View Scenarios',
        headers: ['Scenario', 'Classification'],
        rows: [
          ['Keyboard to screen', 'Data movement'],
          ['Internet download to disk', 'Storage'],
          ['Updating a bank statement', 'Data processing to/from storage'],
          ['Printing a bank statement', 'Data processing from storage to I/O'],
        ],
      },
      {
        id: 'l1-spec2017',
        title: 'SPECcpu2017 Breakdown (43 Programs)',
        headers: ['Sub-Suite', 'Programs', 'Target', 'Languages / Size'],
        rows: [
          ['SPECspeed2017 Integer', '10', 'Single-task', 'C, C++, Fortran'],
          ['SPECspeed2017 Floating Point', '10', 'Single-task', '1K–1.5M LOC/program'],
          ['SPECrate2017 Integer', '10', 'Multi-task', 'GNU C, Video, Weather'],
          ['SPECrate2017 Floating Point', '13', 'Multi-task', 'Total = 43 programs'],
        ],
      },
      {
        id: 'l1-example',
        title: 'Worked Example: 400-MHz, 2M-Instruction Program',
        headers: ['Instruction Type', 'CPI', 'Mix (%)', 'Contribution'],
        rows: [
          ['Arithmetic & logic', '1', '60%', '0.60'],
          ['Load/store (Cache hit)', '2', '18%', '0.36'],
          ['Branch', '4', '12%', '0.48'],
          ['Load/store (Cache miss)', '8', '10%', '0.80'],
          ['Totals / Results', 'CPI = 2.24', 'Rₘ ≈ 178 MIPS', 'Rₚ ≈ 89 PPS'],
        ],
      },
    ],
    traps: [
      {
        trap: 'Swapping Architecture and Organization',
        fact: 'Number of cores and memory technology are Organization (hidden); ISA and bit widths are Architecture (visible).',
      },
      {
        trap: 'Comparing CISC vs. RISC with MIPS (Rₘ)',
        fact: 'Invalid — different ISAs do different amounts of work per instruction. Use standardized benchmarks instead.',
      },
      {
        trap: 'Using arithmetic mean or inverted SPEC ratio',
        fact: 'SPEC uses rₓ = Trefₓ / Tsutₓ (reference on top) and combines ratios via the geometric mean.',
      },
      {
        trap: "Amdahl's Law upper bound as 1/f",
        fact: 'Wrong — maximum speedup as N → ∞ is bounded by 1 / (1 − f), determined by the sequential part.',
      },
    ],
  },
  {
    lectureId: 'lec2',
    shortLabel: 'L2',
    title: 'Lecture 2 — Computer Function & Interrupts',
    subtitle: 'Ch. 3',
    formulas: [
      {
        label: 'Instruction Format (16-bit)',
        expression: '[ 0..3: Opcode (4b) | 4..15: Address (12b) ]',
        note: '2⁴ = 16 opcodes; 2¹² = 4,096 addressable memory words.',
      },
      {
        label: 'Integer Format (16-bit)',
        expression: '[ 0: S (1b) | 1..15: Magnitude (15b) ]',
        note: 'Sign-magnitude binary representation.',
      },
      {
        label: 'Opcode 0001 (1 hex)',
        expression: 'Load AC from memory',
        note: '[Addr] → AC',
      },
      {
        label: 'Opcode 0010 (2 hex)',
        expression: 'Store AC to memory',
        note: '[AC] → Addr',
      },
      {
        label: 'Opcode 0101 (5 hex)',
        expression: 'Add to AC from memory',
        note: '[AC] + [Addr] → AC',
      },
    ],
    tables: [
      {
        id: 'l2-registers',
        title: 'Key CPU Registers',
        headers: ['Register', 'Full Name', 'Role'],
        rows: [
          ['PC', 'Program Counter', 'Address of next instruction to fetch'],
          ['IR', 'Instruction Register', 'Contains the instruction being executed'],
          ['MAR', 'Memory Address Register', 'Address in memory for next read/write'],
          ['MBR', 'Memory Buffer Register', 'Data to be written to or read from memory'],
          ['I/O AR', 'I/O Address Register', 'Specifies a particular I/O device'],
          ['I/O BR', 'I/O Buffer Register', 'Data exchange between I/O module and CPU'],
        ],
      },
      {
        id: 'l2-hypo-trace',
        title: '6-Step Hypothetical Machine Trace (PC₀ = 300, [940]=0003, [941]=0002)',
        headers: ['Step', 'Phase', 'Instruction', 'PC', 'IR', 'AC', 'Memory Effect'],
        rows: [
          ['1', 'Fetch 1', 'Load 940', '301', '1940', '—', '—'],
          ['2', 'Execute 1', 'Load 940', '301', '1940', '0003', 'Reads [940]'],
          ['3', 'Fetch 2', 'Add 941', '302', '5941', '0003', '—'],
          ['4', 'Execute 2', 'Add 941', '302', '5941', '0005', '0003 + [941]'],
          ['5', 'Fetch 3', 'Store 941', '303', '2941', '0005', '—'],
          ['6', 'Execute 3', 'Store 941', '303', '2941', '0005', '[941] ← 0005'],
        ],
      },
      {
        id: 'l2-interrupts',
        title: 'Four Common Interrupt Classes',
        headers: ['Class', 'Source / Example'],
        rows: [
          ['Program', 'Arithmetic overflow, division by zero'],
          ['Timer', 'Internal processor timer (pre-emptive multi-tasking / time sharing)'],
          ['I/O', 'Generated by an I/O controller'],
          ['Hardware failure', 'Memory parity error, power failure'],
        ],
      },
      {
        id: 'l2-von-neumann',
        title: 'Von Neumann (1945) & Program Concepts',
        headers: ['Concept', 'Summary'],
        rows: [
          ['1. Shared Memory', 'Data and instructions share a single read-write memory'],
          ['2. Location Addressing', 'Addressable by location, regardless of data type'],
          ['3. Sequential Flow', 'Execution proceeds sequentially unless modified'],
          ['Hardwired vs. Software', 'Special-purpose rewiring (inflexible) vs. CU interpreter + code (flexible)'],
        ],
      },
    ],
    traps: [
      {
        trap: 'Confusing MAR and MBR roles',
        fact: 'MAR holds the memory ADDRESS; MBR holds the DATA buffer being transferred.',
      },
      {
        trap: 'Swapping opcode and address widths in the 16-bit hypothetical machine',
        fact: 'Opcode is 4 bits (0–3) and Address is 12 bits (4–15) — never 12-bit opcode / 4-bit address.',
      },
      {
        trap: 'Classifying memory parity error as a Program interrupt',
        fact: 'Memory parity error is a Hardware failure interrupt; overflow and division by zero are Program interrupts.',
      },
      {
        trap: 'Assuming interrupts remove ALL wait time on long I/O',
        fact: 'Short I/O wait is eliminated; long I/O wait is reduced, but CPU still waits if the user segment finishes before I/O completes.',
      },
    ],
  },
  {
    lectureId: 'lec3',
    shortLabel: 'L3',
    title: 'Lecture 3 — Buses & Instruction Sets',
    subtitle: 'Ch. 3 (Pt. 2) & Ch. 12',
    formulas: [
      {
        label: 'Address Bus Capacity',
        expression: 'Max Locations = 2^(address width)',
        note: 'e.g., Intel 8080: 16-bit address bus → 2¹⁶ = 64K.',
      },
      {
        label: 'Reset Bits (AND Mask)',
        expression: 'Result = Value AND Mask',
        note: '0 in each bit to reset; 1 everywhere else.',
      },
      {
        label: 'Set Bits (OR Mask)',
        expression: 'Result = Value OR Mask',
        note: '1 in each bit to set; 0 everywhere else.',
      },
      {
        label: 'Toggle Bits (XOR Mask)',
        expression: 'Result = Value XOR Mask',
        note: '1 in each bit to invert; 0 everywhere else.',
      },
      {
        label: 'Y = (A−B)/(C+D×E) Counts',
        expression: '3-addr: 4 · 2-addr: 6 · 1-addr: 8',
        note: '2-address uses MOVE T, D so D is not overwritten.',
      },
    ],
    tables: [
      {
        id: 'l3-buses',
        title: 'Bus Standards, Lines & Transfer Types',
        headers: ['Category', 'Item / Standard', 'Key Fact'],
        rows: [
          ['Internal Bus', 'PCI, SATA', 'Connects internal components'],
          ['External Bus', 'USB', 'Connects external peripherals'],
          ['Internal / External', 'SCSI', 'Supports both internal & external devices'],
          ['Data Lines', '8 / 16 / 32 / 64 bit', 'Width drives performance; no data vs. instruction distinction'],
          ['Address Lines', 'e.g., 16-bit → 64K', 'Width sets max memory capacity'],
          ['Control Lines', 'R/W, INT, Clock', 'Control and timing coordination'],
          ['DMA Transfers', 'I/O ↔ Memory', 'Direct transfer bypassing the CPU'],
        ],
      },
      {
        id: 'l3-addresses',
        title: 'Number of Addresses Trade-Offs',
        headers: ['Format', 'Template / Implicit', 'CPU / Code Trade-Off'],
        rows: [
          ['3-address', 'a = b + c', 'Fewer inst/program, longer words, more complex CPU'],
          ['2-address', 'a = a + b', 'Shorter inst; one operand overwritten (needs temp T)'],
          ['1-address', 'Implicit AC', 'Early machines; more inst/program'],
          ['0-address', 'Stack (LIFO): push/pop/add', 'All addresses implicit (top of stack)'],
        ],
      },
      {
        id: 'l3-masking',
        title: 'Bit Masking Rules',
        headers: ['Goal', 'Operation', 'Target Bit in Mask', 'Other Bits'],
        rows: [
          ['Reset bits to 0', 'AND', '0', '1'],
          ['Set bits to 1', 'OR', '1', '0'],
          ['Toggle (invert) bits', 'XOR', '1', '0'],
        ],
      },
      {
        id: 'l3-shift-rotate',
        title: 'Shift & Rotate Comparison',
        headers: ['Operation', 'Direction / End Behavior'],
        rows: [
          ['Logical right shift', 'Shifts right; inserts 0 on the left'],
          ['Logical left shift', 'Shifts left; inserts 0 on the right'],
          ['Arithmetic right shift', 'Shifts right; preserves sign bit (S) on the left'],
          ['Arithmetic left shift', 'Shifts left; inserts 0 on the right (sign bit S kept)'],
          ['Right / Left rotate', 'Wraparound: shifted-out bit enters opposite end'],
        ],
      },
    ],
    traps: [
      {
        trap: 'Nested interrupt priority order (P=2, D=4, C=5)',
        fact: 'At t=20, Disk (4) arrives while Comm (5) runs, so D must WAIT until C ends at t=25, then D preempts P (4 > 2) and P finishes at t=40.',
      },
      {
        trap: 'Confusing data lines with address lines',
        fact: 'Data line width drives performance; address line width determines maximum memory capacity.',
      },
      {
        trap: 'Mixing up AND/OR/XOR masking',
        fact: 'Reset = AND (0 clears); Set = OR (1 sets); Toggle = XOR (1 flips).',
      },
      {
        trap: 'Swapping Clear and Set in Data Transfer',
        fact: 'Clear (reset) fills with 0s; Set fills with 1s.',
      },
    ],
  },
  {
    lectureId: 'lec4_5',
    shortLabel: 'L4–5',
    title: 'Lecture 4 & 5 — Languages, Tools & RISC Principles',
    subtitle: 'Theory Only (No MIPS Coding)',
    formulas: [
      {
        label: 'Word Size (32-bit)',
        expression: '1 Word = 4 Bytes = 32 Bits',
        note: 'Aligned word addresses are always multiples of 4.',
      },
      {
        label: 'Byte Order (Big Endian)',
        expression: 'MSB → Low Addr | LSB → High Addr',
        note: 'Opposite of Little Endian.',
      },
      {
        label: 'Build Pipeline',
        expression: 'Source → Assembler → Object → Linker → Executable',
        note: 'Linker also pulls in Link Libraries.',
      },
    ],
    tables: [
      {
        id: 'l45-hierarchy',
        title: 'Hierarchy of Languages',
        headers: ['Layer', 'Scope', 'Key Characteristic'],
        rows: [
          ['Application Programs', 'Machine-independent', 'End-user software'],
          ['High-Level Languages', 'Machine-independent', 'Portable, faster dev, 1 stmt → several machine inst'],
          ['Assembly Language', 'Machine-specific', '1-to-1 with machine inst; readable; NOT portable'],
          ['Machine Language', 'Machine-specific', 'Binary 1s and 0s; executed natively by hardware'],
          ['Hardware', 'Machine-specific', 'Physical processor circuitry'],
        ],
      },
      {
        id: 'l45-tools',
        title: 'Programming & Build Tools',
        headers: ['Tool', 'Primary Role'],
        rows: [
          ['Editor', 'Create and edit assembly source files'],
          ['Assembler', 'Convert assembly source into object files (machine instructions)'],
          ['Linker', 'Combine object files + link libraries into one executable'],
          ['Compiler', 'Translate HLL to machine code (directly or via assembler)'],
          ['Debugger', 'Trace execution; inspect machine instructions, memory, and registers'],
        ],
      },
      {
        id: 'l45-risc',
        title: 'Four RISC Design Principles',
        headers: ['Principle', 'Architectural Implication'],
        rows: [
          ['Simplicity favors regularity', 'Fixed 32-bit width, small # formats, opcode always first 6 bits'],
          ['Good design demands good compromises', 'Three instruction formats instead of one rigid format'],
          ['Smaller is faster', 'Limited ISA, compromise on register file size, limited addressing modes'],
          ['Make the common case fast', 'Arithmetic on registers (load-store machine) + immediate operands'],
        ],
      },
    ],
    traps: [
      {
        trap: 'Assuming Assembly Language is portable',
        fact: 'Only High-Level Languages are portable; Assembly is machine-specific and maps 1-to-1 to one CPU ISA.',
      },
      {
        trap: 'Confusing Assembler, Linker, and Debugger roles',
        fact: 'Assembler builds object files; Linker merges object files + libraries into an executable; Debugger traces execution.',
      },
      {
        trap: 'Mixing up the 4 RISC Design Principles',
        fact: 'Smaller is faster = limited ISA/registers/modes. Make the common case fast = register arithmetic (load-store) + immediates.',
      },
      {
        trap: 'Flipping Big Endian byte order',
        fact: 'Big Endian places the MOST significant byte (msb) at the lowest memory address.',
      },
    ],
  },
  {
    lectureId: 'lec6',
    shortLabel: 'L6',
    title: 'Lecture 6 — Addressing Modes & Instruction Formats',
    subtitle: 'Ch. 13 (Core Non-x86 Slides)',
    formulas: [
      {
        label: 'Displacement Mode',
        expression: 'EA = A + [R]',
        note: 'Combines two address fields: displacement and register.',
      },
      {
        label: 'Preindexing',
        expression: '(A(R))  ⇒  EA = [A + [R]]',
        note: 'Indexing BEFORE indirection — multiway branch tables.',
      },
      {
        label: 'Postindexing',
        expression: '(A)(R)  ⇒  EA = [A] + [R]',
        note: 'Indexing AFTER indirection — fixed-format data blocks.',
      },
      {
        label: 'Base-Register Range',
        expression: 'N registers × 2ᴷ words',
        note: 'With N base registers and K-bit displacement A.',
      },
      {
        label: 'Specialized Register Sets',
        expression: '2 sets of 8 regs ⇒ 3 bits',
        note: 'Opcode selects which register set is used.',
      },
    ],
    tables: [
      {
        id: 'l6-modes-summary',
        title: 'Summary of the 7 Addressing Modes',
        headers: ['Mode', 'Algorithm / EA', 'Notation', 'Principal Advantage', 'Principal Disadvantage'],
        rows: [
          ['Immediate', 'Operand = A', '#A', 'No memory reference (fast)', 'Limited operand magnitude'],
          ['Direct', 'EA = A', 'A', 'Simple (1 mem ref, no EA calc)', 'Limited address space'],
          ['Indirect', 'EA = [A]', '(A)', 'Large address space (2ⁿ)', 'Multiple memory references (slow)'],
          ['Register', 'EA = R', 'R (3–5 bits)', 'No memory reference; short inst', 'Very limited address space'],
          ['Register Indirect', 'EA = [R]', '(R)', 'Large space (2ⁿ); 1 fewer mem ref', 'Extra memory reference vs. register'],
          ['Displacement', 'EA = A + [R]', '@(A), R(A), A(R)', 'High flexibility', 'Address calculation complexity'],
          ['Stack', 'EA = [SP]', 'Implicit (N/A)', 'No memory reference', 'Limited applicability'],
        ],
      },
      {
        id: 'l6-displacement',
        title: 'Displacement Addressing Sub-Modes',
        headers: ['Sub-Mode', 'EA Formula', 'Notation', 'Primary Use'],
        rows: [
          ['Relative (PC-relative)', 'EA = A + [PC]', '@(A)', 'Target address in (conditional) branches'],
          ['Base-Register', 'EA = A + [R]', 'R(A)', 'Implementing segmentation'],
          ['Indexed', 'EA = A + [R]', 'A(R)', 'Referencing arrays (A is mem addr, R is index)'],
          ['Autoindexing', 'EA = A + [R]; R ← [R] ± 1', 'A(R)±', 'Stepping through arrays automatically'],
          ['Preindexing', 'EA = [A + [R]]', '(A(R))', 'Multiway branch tables (index before indirect)'],
          ['Postindexing', 'EA = [A] + [R]', '(A)(R)', 'Fixed-format data blocks (indirect before index)'],
        ],
      },
      {
        id: 'l6-formats',
        title: 'Instruction Format Design & 6 Bit Allocation Factors',
        headers: ['Design Issue / Factor', 'Key Trade-Off / Rule'],
        rows: [
          ['Instruction Length', 'Capabilities vs. storage; must suit memory-transfer rate, transfer unit, char/word/fixed-pt lengths'],
          ['Variable-Length Opcodes', 'Workaround for # opcodes vs. addressing power (more opcodes when fewer operands)'],
          ['1. # Addressing Modes', 'Implicit (via opcode) vs. explicit mode indicator bits'],
          ['2. # Operands', 'Fewer addresses → longer programs; one mode bit per operand or shared'],
          ['3. Register vs. Memory', 'Accumulator = 0 bits (longer code); more registers need fewer bits than memory'],
          ['4. # Register Sets', 'General-purpose vs. 2+ specialized sets (2 × 8 regs → 3 bits)'],
          ['5. Address Range', 'Direct rarely used; larger displacement needs more bits'],
          ['6. Address Granularity', 'Byte addressing (convenient for chars, more bits) vs. word addressing'],
          ['Variable-Length Insts', 'Pros: more opcodes & flexible addressing. Cons: complex CPU (fetch longest inst words)'],
        ],
      },
    ],
    traps: [
      {
        trap: 'Swapping Preindexing and Postindexing',
        fact: 'Preindexing is (A(R)) with EA = [A + [R]] (branch tables). Postindexing is (A)(R) with EA = [A] + [R] (data blocks).',
      },
      {
        trap: 'Saying Immediate or Stack needs a memory data fetch',
        fact: 'Immediate (Operand = A), Register (EA = R), and Stack (EA = [SP]) are listed with "No memory reference" as their principal advantage.',
      },
      {
        trap: 'Counting bits for 2 sets of 8 registers as 4 bits',
        fact: 'Only 3 bits are needed because the opcode itself determines which of the two register sets is accessed.',
      },
      {
        trap: 'Forgetting sign extension in Immediate mode',
        fact: 'An immediate operand requires sign extension when loaded into a larger register.',
      },
    ],
  },
  {
    lectureId: 'lec7',
    shortLabel: 'L7',
    title: 'Lecture 7 — Memory Systems & Cache Fundamentals',
    subtitle: 'Ch. 4 (Part 1)',
    formulas: [
      {
        label: 'Addressable Units',
        expression: '2ᴬ units for an A-bit address',
        note: 'x86: word = 16 bits, location = 8 bits (byte-addressable).',
      },
      {
        label: 'Memory Cycle Time',
        expression: 'Cycle Time = Access Time + Recovery Time',
        note: 'Applies to random-access memory before next access.',
      },
      {
        label: 'Transfer Rate (Random)',
        expression: 'R = 1 / Cycle Time',
        note: 'Units: data units per second.',
      },
      {
        label: 'Transfer Rate (Non-Random)',
        expression: 'R = N / (T_N − T_A)',
        note: 'N bits, T_N = avg time for N bits, T_A = avg access time (bps).',
      },
      {
        label: 'Avg. Access Time (1-Level Cache)',
        expression: 'T_av = T_c + (1 − H) × T_m',
        note: 'H = hit ratio (0 to 1). Boundaries: (0, T_c + T_m) and (1, T_c).',
      },
    ],
    tables: [
      {
        id: 'l7-characteristics',
        title: '8 Characteristics of Memory Systems',
        headers: ['#', 'Characteristic', 'Key Details / Examples'],
        rows: [
          ['1', 'Location', 'Internal (CPU regs, cache, MM) vs. External (disks/tapes via I/O module)'],
          ['2', 'Capacity', 'Internal: bytes/words + word length. External: # of bytes'],
          ['3', 'Unit of Transfer', 'Internal: governed by data bus width (not always word/location). External: block'],
          ['4', 'Access Method', 'Sequential, Direct, Random, or Associative'],
          ['5', 'Performance', 'Access time (T_A), memory cycle time, transfer rate (R)'],
          ['6', 'Physical Type', 'Semiconductor (RAM/ROM), Magnetic (disk/tape), Optical (CD/DVD)'],
          ['7', 'Physical Char.', 'Volatility (volatile vs. non-volatile) & Erasability'],
          ['8', 'Organization', 'Physical arrangement of bits into words (key for RAM; rows ≠ always words)'],
        ],
      },
      {
        id: 'l7-access-methods',
        title: 'Comparison of the 4 Access Methods',
        headers: ['Method', 'Example', 'How Located', 'Access Time Dependence'],
        rows: [
          ['Sequential', 'Magnetic tape', 'Start at beginning, read records in order', 'Depends on location & previous access'],
          ['Direct', 'Disk (HDD/CD)', 'Jump to vicinity + sequential search', 'Depends on location & previous access'],
          ['Random', 'RAM', 'Unique individual address selects exact location', 'Independent of previous access'],
          ['Associative', 'Cache', 'Compare against contents of a portion of store', 'Independent of location & previous access'],
        ],
      },
      {
        id: 'l7-hierarchy',
        title: 'Memory Hierarchy Tiers & Downward Trends',
        headers: ['Tier', 'Included Technologies', 'Moving Down the Pyramid'],
        rows: [
          ['Inboard Memory', 'Registers, Cache, Main Memory (MM)', '• Less cost per bit'],
          ['Outboard Storage', 'Magnetic disk, CD-ROM/RW, DVD-RW/RAM, Blu-Ray', '• Higher capacity'],
          ['Off-line Storage', 'Magnetic tape', '• Greater access time & less access frequency'],
        ],
      },
      {
        id: 'l7-cache-ops',
        title: 'Cache Concept & Read Operation',
        headers: ['Aspect', 'Key Rule'],
        rows: [
          ['Transfer Units', 'CPU ↔ Cache = Word transfer · Cache ↔ MM = Block transfer'],
          ['Technology & Visibility', 'Volatile semiconductor memory; usually invisible to programmer/CPU'],
          ['Tags', 'Identify which main memory block resides in each cache slot'],
          ['Cache Hit', 'Block containing RA is in cache → deliver RA word to CPU (fast)'],
          ['Cache Miss', 'Fetch block from MM → allocate cache line → load block & deliver RA word to CPU'],
          ['Multi-Level Cache', 'L1 (fastest) → L2 (fast) → L3 (less fast) → MM (slow)'],
        ],
      },
    ],
    traps: [
      {
        trap: 'Assuming internal unit of transfer always equals word or addressable unit',
        fact: 'Internal unit of transfer is governed by data bus width — NOT necessarily equal to either word size or addressable unit.',
      },
      {
        trap: 'Saying semiconductor memory is always volatile',
        fact: 'Semiconductor memory can be either volatile (e.g., RAM) OR non-volatile (e.g., ROM).',
      },
      {
        trap: 'Writing T_av = T_c + H × T_m or wrong H=1 intercept',
        fact: 'Formula is T_av = T_c + (1 − H)T_m. At H = 0 ⇒ T_c + T_m; at H = 1 ⇒ T_c.',
      },
      {
        trap: 'Thinking Direct access time is independent of previous location',
        fact: 'Both Sequential (tape) and Direct (disk) use a shared read/write mechanism, so access time depends on both data location and previous access location.',
      },
    ],
  },
  {
    lectureId: 'lec8_9',
    shortLabel: 'L8–9',
    title: 'Lecture 8 & 9 — Cache Design & Policies',
    subtitle: 'Ch. 4 (Part 2, Deduplicated)',
    formulas: [
      {
        label: 'Direct Mapping Rule',
        expression: 'Line i = b mod m',
        note: 'Address: Tag (s − r) | Line (r) | Word (w). Total = s + w bits.',
      },
      {
        label: 'Fully Associative Format',
        expression: 'Tag (s) | Word (w)',
        note: 'No line/set field; cache line count m is unknown from address format alone.',
      },
      {
        label: 'k-Way Set-Associative',
        expression: 'Set i = b mod v   (v = 2^d, m = k × v)',
        note: 'Address: Tag (s − d) | Set (d) | Word (w). Total = s + w bits.',
      },
      {
        label: 'Block / MM / Cache Sizing',
        expression: 'w = log₂(words/block), s = log₂(M), r = log₂(m), d = log₂(v)',
        note: 'Tag bits: Direct = s − r · Associative = s · Set-Assoc = s − d.',
      },
    ],
    tables: [
      {
        id: 'l89-mapping-examples',
        title: 'Worked Mapping Examples (Tiny & Big)',
        headers: ['Scheme', 'Tiny (32B MM / 16B C / 4B blk) · 10110₂', 'Big (16MB MM / 64KB C / 4B blk) · (16339C)₁₆'],
        rows: [
          ['Direct Mapping', 'w=2, r=2, s−r=1 → Tag=1, Line=01, Word=10', 'w=2, r=14, s−r=8 → Tag=16, Line=0CE7, Word=00'],
          ['Fully Associative', 'w=2, s=3 → Tag=101, Word=10', 'w=2, s=22 → Tag=058CE7, Word=00'],
          ['2-Way Set-Assoc.', 'v=2, w=2, d=1, s−d=2 → Tag=10, Set=1, Word=10', 'v=8K, w=2, d=13, s−d=9 → Tag=02C, Set=0CE7, Word=00'],
        ],
      },
      {
        id: 'l89-replacement',
        title: 'Replacement Algorithms (Hardware Implemented)',
        headers: ['Mapping / Policy', 'Rule / Behavior'],
        rows: [
          ['Direct Mapping', 'No choice — replace the single fixed line (b mod m)'],
          ['LRU', 'Least Recently Used — evict block not recently accessed'],
          ['FIFO', 'First In First Out — evict the oldest block loaded'],
          ['LFU', 'Least Frequently Used — evict block with the fewest hits'],
          ['Random', 'Replace any block without tracking access history'],
        ],
      },
      {
        id: 'l89-rw-policies',
        title: 'Read & Write Cache Policies',
        headers: ['Event', 'Policy', 'Action / Typical Pairing'],
        rows: [
          ['Read Miss', 'Read-through', 'Read word from MM AND bring container block to cache'],
          ['Read Miss', 'No-read-through', 'Load container block to cache, THEN read word from cache'],
          ['Write Hit', 'Write-through', 'Write cache + MM (always consistent; slower, more bandwidth)'],
          ['Write Hit', 'Write-back', 'Write cache only + dirty bit (faster, less bandwidth; dirty eviction on read miss)'],
          ['Write Miss', 'Write-allocate', 'Load block to cache, apply write-hit policy (pairs with Write-back)'],
          ['Write Miss', 'No-write-allocate', 'Write directly to MM only (pairs with Write-through)'],
        ],
      },
      {
        id: 'l89-multi-cache',
        title: 'Number of Caches & Multi-Level Design',
        headers: ['Dimension', 'Option A', 'Option B'],
        rows: [
          ['Contents', 'Split (I + D): no fetch/execute contention', 'Unified: higher hit rate (balances I/D load)'],
          ['Core Ownership', 'Dedicated (1/CPU): no CPU contention', 'Shared (multi-CPU): better load balancing'],
          ['Hierarchy', 'L1 → L2 → L3 → MM', 'L1 fastest & smallest; higher levels now on-chip'],
        ],
      },
    ],
    traps: [
      {
        trap: 'Trying to compute cache lines m from a Fully Associative address format',
        fact: '2^s is the number of MAIN MEMORY blocks M. Because there is no line/set index field, m is unknown from the address format alone.',
      },
      {
        trap: 'Swapping Write-allocate / No-write-allocate pairings',
        fact: 'Write-back generally pairs with Write-allocate; Write-through often pairs with No-write-allocate.',
      },
      {
        trap: 'Saying Split cache has a higher hit rate than Unified cache',
        fact: 'Unified has the higher hit rate (load balancing); Split eliminates contention between fetch and execute units.',
      },
      {
        trap: 'Optional Reading Note: Cache Coherency (multi-CPU)',
        fact: 'Bus watching with write-through, hardware transparency, and non-cacheable shared memory keep multi-CPU caches consistent.',
      },
    ],
  },
  {
    lectureId: 'lec10',
    shortLabel: 'L10',
    title: 'Lecture 10 — Control Unit Operation',
    subtitle: 'Ch. 20',
    formulas: [
      {
        label: 'Execution Hierarchy',
        expression: 'Program → Instruction Cycle → Subcycle → Step → μop',
        note: 'Subcycles: Fetch, Indirect, Execute, Interrupt. μops are atomic CPU ops.',
      },
      {
        label: 'Hardwired C₅ Example',
        expression: "C₅ = P'·Q'·T₂ + P'·Q·T₂ + P·Q'·(I₅ + I₈)·T₃",
        note: 'Active at T₂ of Fetch (00) & Indirect (01), and T₃ of Execute (10) for ADD (I₅) or AND (I₈).',
      },
      {
        label: '3 Clock Cycle Grouping Rules',
        expression: '1. Proper Sequence  ·  2. No R/W Conflict  ·  3. No Resource Conflict',
        note: 'PC ← [PC] + I uses the ALU adder!',
      },
    ],
    tables: [
      {
        id: 'l10-subcycles',
        title: 'Subcycle Micro-Operations & Active Control Signals',
        headers: ['Subcycle', 'Step Timing & μops', 'Active Signals'],
        rows: [
          ['Fetch (00)', 't₁: MAR ← [PC]', 'C₂'],
          ['Fetch (00)', 't₂: MBR ← Memory, PC ← [PC] + I', 'C₀, CR, C₅'],
          ['Fetch (00)', 't₃: IR ← [MBR]', 'C₄'],
          ['Indirect (01)', 't₁: MAR ← [IR-address]', 'C₁₄'],
          ['Indirect (01)', 't₂: MBR ← Memory', 'C₀, CR, C₅'],
          ['Indirect (01)', 't₃: IR-address ← [MBR]', 'C₄'],
          ['Interrupt (11)', 't₁: MBR ← [PC]', 'C₁'],
          ['Interrupt (11)', 't₂: MAR ← save-addr, PC ← routine-addr', '(addr setup)'],
          ['Interrupt (11)', 't₃: Memory ← [MBR]', 'C₀, CW, C₁₂'],
        ],
      },
      {
        id: 'l10-execute-examples',
        title: 'Execute Subcycle Examples',
        headers: ['Instruction', 'Steps', 'Key Sequence / Note'],
        rows: [
          ['ADD X (dedicated paths)', '3', 't₁: MAR ← [IR-addr]; t₂: MBR ← Mem; t₃: AC ← [AC] + [MBR]'],
          ['ADD X (single internal bus)', '4', 'Uses temp Y, Z: t₂: MBR←Mem, Y←[AC]; t₃: Z←[MBR]+[Y]; t₄: AC←[Z]'],
          ['ISZ X (Inc & Skip if 0)', '4', 't₃: MBR←[MBR]+1; t₄: Mem←[MBR], if [MBR]==0 then PC←[PC]+1 (1 μop)'],
          ['BSA X (Branch & Save Addr)', '3', 'Saves return PC in X; continues from X + 1'],
        ],
      },
      {
        id: 'l10-icc-cu',
        title: 'ICC Encoding & Control Unit Interface',
        headers: ['Code / Port', 'Meaning / Role'],
        rows: [
          ['ICC = 00 (Fetch)', 'Next: 01 if indirect, else 10'],
          ['ICC = 01 (Indirect)', 'Next: always 10 (Execute)'],
          ['ICC = 10 (Execute)', 'Next: 11 if enabled interrupt, else 00'],
          ['ICC = 11 (Interrupt)', 'Next: always 00 (Fetch)'],
          ['CU Inputs', 'Clock, IR (opcode), Flags, Control signals from bus (interrupts/acks)'],
          ['CU Outputs', 'Internal CPU signals & Control bus signals (to memory / I/O)'],
        ],
      },
    ],
    traps: [
      {
        trap: 'Assuming Interrupt μops save the entire CPU register context',
        fact: 'Micro-ops only save PC into save-address. Saving the full context is done by the interrupt handler routine (ISR).',
      },
      {
        trap: 'Grouping MBR ← Memory and IR ← [MBR] in the same clock cycle',
        fact: 'Violates Rule 2 (Read/Write conflict on MBR). They must occur in separate steps.',
      },
      {
        trap: 'Forgetting that PC ← [PC] + I requires the ALU',
        fact: 'Incrementing PC is an addition and therefore uses the ALU — causing a resource conflict if another addition shares the same step on a 1-adder ALU.',
      },
      {
        trap: 'Swapping Hardwired vs. Microprogrammed CU traits',
        fact: 'Hardwired = state machine circuit (complex, hard to test, inflexible). Microprogrammed = program similar to machine language.',
      },
    ],
  },
];
