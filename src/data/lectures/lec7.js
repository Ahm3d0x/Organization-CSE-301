/**
 * Lecture 7: Ch. 4 Cache Memory (Part 1)
 * Strictly grounded in Lecture7.pdf (CSE 301).
 * Distribution (order: T/F -> Matching -> Fill -> MCQ): 42 questions = 21 T/F (14 FALSE = 66.7%, 7 TRUE = 33.3%) + 7 Matching + 6 Fill + 8 MCQ
 */

const lec7 = {
  "id": "lec7",
  "shortLabel": "L7",
  "title": "Lecture 7",
  "subtitle": "Memory Systems & Cache (Pt. 1)",
  "chapters": "Ch. 4 (Pt. 1)",
  "questions": [
    {
      "id": "l7-tf-1",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Location Characteristic",
      "slideRef": "Ch. 4, p. 4",
      "statement": "Secondary storage disks and magnetic tapes are classified as internal memory because the CPU accesses them directly without an I/O module.",
      "answer": false,
      "wrongSegment": "internal memory because the CPU accesses them directly without an I/O module",
      "correction": "external memory because the CPU accesses them via an I/O module (controller)",
      "distractorCorrections": [
        "cache memory located inside the CPU package",
        "inboard main memory addressed directly by the CPU"
      ],
      "explanation": "Internal memory (CPU registers, cache, MM) is directly accessible by the CPU; external memory (disks, tapes) is accessed through an I/O controller."
    },
    {
      "id": "l7-tf-2",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "x86 Word vs. Addressable Unit",
      "slideRef": "Ch. 4, p. 5",
      "statement": "In the x86 internal memory concepts slide, a word is 16 bits while the smallest addressable location is 8 bits (byte-addressable memory), and an instruction may occupy 1 or more words.",
      "answer": true,
      "explanation": "Correct — a word is not always equal to one instruction; on x86, word = 16 bits, location = 8 bits, and instructions span 1+ words."
    },
    {
      "id": "l7-tf-3",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Unit of Transfer",
      "slideRef": "Ch. 4, p. 6",
      "statement": "For internal memory, the unit of transfer must always equal the addressable unit.",
      "answer": false,
      "wrongSegment": "must always equal the addressable unit",
      "correction": "is governed by data bus width and is not necessarily the addressable unit or word",
      "distractorCorrections": [
        "must always equal the natural word length",
        "is fixed at the size of an external disk block"
      ],
      "explanation": "Slide p. 6 warns: internal unit of transfer is NOT necessarily the addressable unit or word; it equals the number of bits transferred across the data bus at once."
    },
    {
      "id": "l7-tf-4",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Sequential vs. Random Access Time",
      "slideRef": "Ch. 4, p. 7 & 9",
      "statement": "In Sequential access (e.g., magnetic tape), access time is completely independent of the data location and the location of the previous access.",
      "answer": false,
      "wrongSegment": "completely independent of",
      "correction": "strongly dependent on",
      "distractorCorrections": [
        "constant once the address is decoded regardless of",
        "dependent only on the cache tag match and never on"
      ],
      "explanation": "Both Sequential and Direct access depend on the target location AND previous location (shared R/W mechanism). Random and Associative access do not."
    },
    {
      "id": "l7-tf-5",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Random Access Method",
      "slideRef": "Ch. 4, p. 9",
      "statement": "In Random access memory (e.g., RAM), individual addresses identify locations exactly and access time is independent of the location of the previous access.",
      "answer": true,
      "explanation": "Correct — unlike tape or disk, RAM does not depend on where the last access occurred."
    },
    {
      "id": "l7-tf-6",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Memory Cycle Time Definition",
      "slideRef": "Ch. 4, p. 11",
      "statement": "Memory cycle time is calculated as access time minus recovery time.",
      "answer": false,
      "wrongSegment": "minus",
      "correction": "plus",
      "distractorCorrections": [
        "averaged with",
        "divided by"
      ],
      "explanation": "Memory cycle time = access time + recovery time (the extra time needed for memory to recover before the next access)."
    },
    {
      "id": "l7-tf-7",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Volatility of Semiconductor Memory",
      "slideRef": "Ch. 4, p. 12",
      "statement": "All semiconductor memory technologies are strictly volatile and lose their stored data when power is removed.",
      "answer": false,
      "wrongSegment": "strictly volatile and lose their stored data when power is removed",
      "correction": "capable of being either volatile or non-volatile (e.g., RAM vs. ROM)",
      "distractorCorrections": [
        "strictly non-volatile and retain data without power",
        "accessible only through an I/O module controller"
      ],
      "explanation": "Slide p. 12 explicitly states: \"Semiconductor memory could be volatile or nonvolatile.\" Magnetic surface memory is non-volatile."
    },
    {
      "id": "l7-tf-8",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Memory Organization Characteristic",
      "slideRef": "Ch. 4, p. 13",
      "statement": "Memory organization refers to the physical arrangement of bits to form words, and cell rows do not always correspond directly to words.",
      "answer": true,
      "explanation": "Correct — slide p. 13 notes Organization is key for RAM and the obvious row-per-word arrangement is not always used."
    },
    {
      "id": "l7-tf-9",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Memory Hierarchy Categories",
      "slideRef": "Ch. 4, p. 15",
      "diagramId": "l7-memory-hierarchy-tiers",
      "diagramCaption": "Ch. 4, p. 15 — Memory hierarchy tiers",
      "statement": "In the Memory Hierarchy diagram, magnetic disks, CD-RW, and DVD-RAM are grouped under Off-line storage alongside magnetic tape.",
      "answer": false,
      "wrongSegment": "Off-line storage alongside magnetic tape",
      "correction": "Outboard storage (while Magnetic tape is Off-line storage)",
      "distractorCorrections": [
        "Inboard memory alongside CPU registers and cache",
        "Main memory directly connected to the CPU address bus"
      ],
      "explanation": "Three tiers in the pyramid: Inboard (Registers, Cache, MM), Outboard (Disk, CD/DVD/Blu-Ray), and Off-line (Magnetic tape)."
    },
    {
      "id": "l7-tf-10",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Locality of Reference Scope",
      "slideRef": "Ch. 4, p. 17",
      "statement": "The Locality of Reference principle applies across all levels of the memory hierarchy, not just between L1 cache and main memory.",
      "answer": true,
      "explanation": "Correct — clustering of references over short time spans is the foundation for every level of the hierarchy."
    },
    {
      "id": "l7-tf-11",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Cache Visibility & Volatility",
      "slideRef": "Ch. 4, p. 18",
      "statement": "Cache memory is typically visible to the programmer and built using non-volatile magnetic technology.",
      "answer": false,
      "wrongSegment": "visible to the programmer and built using non-volatile magnetic technology",
      "correction": "not usually visible to the programmer or CPU, and built using volatile semiconductor technology",
      "distractorCorrections": [
        "explicitly managed by assembly instructions in main memory",
        "directly addressed by the CPU only through an I/O controller"
      ],
      "explanation": "Cache is a small, fast, volatile semiconductor memory sitting between CPU and MM that is not usually visible to the programmer or CPU."
    },
    {
      "id": "l7-tf-12",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Cache Tags Purpose",
      "slideRef": "Ch. 4, p. 19",
      "statement": "In a cache, tag bits are used to determine the clock frequency of the main memory bus.",
      "answer": false,
      "wrongSegment": "determine the clock frequency of the main memory bus",
      "correction": "identify which block of main memory is currently stored in each cache slot",
      "distractorCorrections": [
        "hold the recovery time delay between consecutive accesses",
        "store the starting physical sector address of the disk block"
      ],
      "explanation": "Because cache holds only a subset of MM blocks, each cache slot includes a tag identifying which MM block it holds."
    },
    {
      "id": "l7-tf-13",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Multi-Level Cache Speed Order",
      "slideRef": "Ch. 4, p. 22",
      "diagramId": "l7-cache-multilevel",
      "diagramCaption": "Ch. 4, p. 22 — Three-level cached memory",
      "statement": "In a three-level cached memory system, speed decreases moving away from the CPU: L1 (fastest) → L2 (fast) → L3 (less fast) → Main Memory (slow).",
      "answer": true,
      "explanation": "Correct — each level closer to the CPU is smaller and faster, acting as a cache for the slower, larger level behind it."
    },
    {
      "id": "l7-tf-14",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Average Access Time at H = 1",
      "slideRef": "Ch. 4, p. 23",
      "diagramId": "l7-tav-graph",
      "diagramCaption": "Ch. 4, p. 23 — Average access time vs. hit ratio H",
      "statement": "When the cache hit ratio H equals 1 (100% hits), the average access time T_av equals T_c + T_m.",
      "answer": false,
      "wrongSegment": "T_c + T_m",
      "correction": "T_c",
      "distractorCorrections": [
        "T_m",
        "T_c + (T_m / 2)"
      ],
      "explanation": "Plugging H = 1 into T_av = T_c + (1 − H)T_m eliminates the miss term (1 − 1)T_m, leaving T_av = T_c. (H = 0 gives T_c + T_m.)"
    },
    {
      "id": "l7-tf-15",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Typical Cache Organization Buffers",
      "slideRef": "Ch. 4, p. 21",
      "diagramId": "l7-cache-org",
      "diagramCaption": "Ch. 4, p. 21 — Typical cache organization",
      "statement": "In the Typical Cache Organization diagram, the Cache sits in parallel between the Processor and System Bus, with zero address or data buffers shown.",
      "answer": false,
      "wrongSegment": "with zero address or data buffers shown",
      "correction": "connected to the System Bus alongside an Address buffer and a Data buffer",
      "distractorCorrections": [
        "connected to the System Bus through a single shared tag buffer only",
        "placed in series on the data path with no direct Processor-to-Bus address line"
      ],
      "explanation": "Slide p. 21 clearly shows both an Address buffer (unidirectional toward System Bus) and a Data buffer (bidirectional with System Bus)."
    },
    {
      "id": "l7-tf-16",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Internal vs. External Capacity",
      "slideRef": "Ch. 4, p. 4",
      "statement": "Internal memory capacity is typically reported as the number of bytes or words along with word length, whereas external memory capacity is expressed simply as a number of bytes.",
      "answer": true,
      "explanation": "Correct — Slide p. 4 contrasts internal capacity (# of bytes or words + word length such as 8, 16, 32 bits) with external capacity (# of bytes)."
    },
    {
      "id": "l7-tf-17",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Access Time Definition",
      "slideRef": "Ch. 4, p. 11",
      "statement": "For random-access memory, access time is defined as the time required to physically position the read/write mechanism at the desired location.",
      "answer": false,
      "wrongSegment": "random-access memory",
      "correction": "non-random access memory",
      "distractorCorrections": [
        "associative cache memory",
        "on-chip register memory"
      ],
      "explanation": "Positioning the read/write mechanism applies to non-random access media (disk/tape). For random access (RAM), access time is the time between presenting the address and getting the data."
    },
    {
      "id": "l7-tf-18",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Transfer Rate Units",
      "slideRef": "Ch. 4, p. 11",
      "statement": "In memory performance formulas, random transfer rate R = 1 / Cycle Time is measured in bits per second (bps), while non-random transfer rate R = N / (T_N − T_A) is measured in data units per second.",
      "answer": false,
      "wrongSegment": "bits per second (bps), while non-random transfer rate R = N / (T_N − T_A) is measured in data units per second",
      "correction": "data units per second, while non-random transfer rate R = N / (T_N − T_A) is measured in bps",
      "distractorCorrections": [
        "bytes per cycle, while non-random transfer rate R = T_N / N is measured in words per second",
        "cycles per second (Hz), while non-random transfer rate R = 1 / (T_N − T_A) is measured in bps"
      ],
      "explanation": "Slide p. 11 specifies Random R = 1 / Cycle Time in \"data units per second\" and Non-random R = N / (T_N − T_A) in \"bps.\""
    },
    {
      "id": "l7-tf-19",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Locality Short-Term vs. Long-Term",
      "slideRef": "Ch. 4, p. 17",
      "statement": "Under the principle of locality of reference, over a short period of time the CPU works with fixed clusters of memory references, while over a long period of time the clusters in use change.",
      "answer": true,
      "explanation": "Correct — Slide p. 17 highlights both behaviors (short-term fixed clusters; long-term changing clusters) across instructions and data."
    },
    {
      "id": "l7-tf-20",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Cache Read Hit Flowchart",
      "slideRef": "Ch. 4, p. 20",
      "diagramId": "l7-cache-read-flowchart",
      "diagramCaption": "Ch. 4, p. 20 — Cache read operation flowchart",
      "statement": "In the Cache Read Operation flowchart, on a cache HIT the cache allocates a new line and fetches the full block from main memory before delivering the word to the CPU.",
      "answer": false,
      "wrongSegment": "allocates a new line and fetches the full block from main memory before delivering the word to the CPU",
      "correction": "fetches the requested RA word directly from cache and delivers it to the CPU",
      "distractorCorrections": [
        "writes the entire cache line back to main memory before reading RA",
        "invalidates the matching tag and restarts the instruction fetch"
      ],
      "explanation": "On a cache HIT (Yes branch), the cache directly fetches the RA word and delivers it to the CPU. Line allocation and block fetch from MM happen only on a MISS (No branch)."
    },
    {
      "id": "l7-tf-21",
      "lectureId": "lec7",
      "type": "tf",
      "topic": "Memory Design Constraints",
      "slideRef": "Ch. 4, p. 14",
      "statement": "Because modern semiconductor technology optimizes capacity, speed, and low cost simultaneously, a memory hierarchy is only required for backwards compatibility.",
      "answer": false,
      "wrongSegment": "modern semiconductor technology optimizes capacity, speed, and low cost simultaneously, a memory hierarchy is only required for backwards compatibility",
      "correction": "no single memory technology satisfies capacity, speed, and low cost simultaneously, a memory hierarchy is required to resolve the trade-off",
      "distractorCorrections": [
        "magnetic storage is faster than semiconductor memory, a memory hierarchy places tape closest to the CPU",
        "optical storage is volatile while RAM is non-volatile, a memory hierarchy isolates power domains"
      ],
      "explanation": "Slide p. 14 states the core problem: no single memory technology meets \"How much?\", \"How fast?\", and \"How expensive?\" at once — the solution is a memory hierarchy."
    },
    {
      "id": "l7-match-1",
      "lectureId": "lec7",
      "type": "match",
      "topic": "Four Memory Access Methods",
      "slideRef": "Ch. 4, p. 7–10",
      "prompt": "Match each memory access method on the left with its defining mechanism and example on the right.",
      "pairs": [
        {
          "id": "l7m1-1",
          "left": "Sequential",
          "right": "Tape; read records in order from start"
        },
        {
          "id": "l7m1-2",
          "left": "Direct",
          "right": "Disk; jump to vicinity + sequential search"
        },
        {
          "id": "l7m1-3",
          "left": "Random",
          "right": "RAM; exact address, independent of previous"
        },
        {
          "id": "l7m1-4",
          "left": "Associative",
          "right": "Cache; compare content, location-independent"
        }
      ],
      "explanation": "Note which two depend on previous access location (Sequential, Direct) vs. which two do not (Random, Associative)."
    },
    {
      "id": "l7-match-2",
      "lectureId": "lec7",
      "type": "match",
      "topic": "Memory Performance Formulas",
      "slideRef": "Ch. 4, p. 11 & 23",
      "prompt": "Match each memory performance metric on the left with its exact formula or definition on the right.",
      "pairs": [
        {
          "id": "l7m2-1",
          "left": "Memory cycle time",
          "right": "Access time + recovery time"
        },
        {
          "id": "l7m2-2",
          "left": "Random transfer rate (R)",
          "right": "1 / Cycle Time"
        },
        {
          "id": "l7m2-3",
          "left": "Non-random transfer rate (R)",
          "right": "N / (T_N − T_A)"
        },
        {
          "id": "l7m2-4",
          "left": "Avg. access time (T_av)",
          "right": "T_c + (1 − H) × T_m"
        },
        {
          "id": "l7m2-5",
          "left": "Boundary at H = 0",
          "right": "T_av = T_c + T_m"
        }
      ],
      "explanation": "Keep random vs. non-random transfer rate formulas and T_av boundary points locked in memory."
    },
    {
      "id": "l7-match-3",
      "lectureId": "lec7",
      "type": "match",
      "topic": "Memory Hierarchy & Physical Types",
      "slideRef": "Ch. 4, p. 12 & 15",
      "prompt": "Match each hierarchy tier or physical memory class with its exact example on the right.",
      "pairs": [
        {
          "id": "l7m3-1",
          "left": "Inboard memory",
          "right": "Registers, Cache, Main Memory"
        },
        {
          "id": "l7m3-2",
          "left": "Outboard storage",
          "right": "Magnetic disk, CD/DVD, Blu-Ray"
        },
        {
          "id": "l7m3-3",
          "left": "Off-line storage",
          "right": "Magnetic tape"
        },
        {
          "id": "l7m3-4",
          "left": "Semiconductor type",
          "right": "RAM and ROM (volatile or non-volatile)"
        },
        {
          "id": "l7m3-5",
          "left": "Optical type",
          "right": "CD and DVD"
        }
      ],
      "explanation": "Moving down Inboard → Outboard → Off-line lowers cost, raises capacity, increases access time, and reduces access frequency."
    },
    {
      "id": "l7-match-4",
      "lectureId": "lec7",
      "type": "match",
      "topic": "8 Memory Characteristics",
      "slideRef": "Ch. 4, p. 3–13",
      "prompt": "Match each memory system characteristic on the left with its core meaning on the right.",
      "pairs": [
        {
          "id": "l7m4-1",
          "left": "Location",
          "right": "Internal (direct CPU) vs. External (via I/O)"
        },
        {
          "id": "l7m4-2",
          "left": "Capacity",
          "right": "Number of bytes/words and word length"
        },
        {
          "id": "l7m4-3",
          "left": "Unit of transfer",
          "right": "Bits read/written at once (data bus width / block)"
        },
        {
          "id": "l7m4-4",
          "left": "Volatility",
          "right": "Retains info or loses it when power is off"
        },
        {
          "id": "l7m4-5",
          "left": "Organization",
          "right": "Physical bit arrangement to form words (RAM)"
        }
      ],
      "explanation": "All 8 characteristics (plus Access method, Performance, Physical type, Erasability) classify any memory system."
    },
    {
      "id": "l7-match-5",
      "lectureId": "lec7",
      "type": "match",
      "topic": "Cache Concept & Operation Terms",
      "slideRef": "Ch. 4, p. 17–20",
      "prompt": "Match each cache concept on the left with its exact role or behavior on the right.",
      "pairs": [
        {
          "id": "l7m5-1",
          "left": "CPU ↔ Cache transfer",
          "right": "Word transfer"
        },
        {
          "id": "l7m5-2",
          "left": "Cache ↔ Main Memory transfer",
          "right": "Block transfer"
        },
        {
          "id": "l7m5-3",
          "left": "Cache Tag",
          "right": "Identifies which MM block is in each slot"
        },
        {
          "id": "l7m5-4",
          "left": "Locality of Reference",
          "right": "Clustering in loops, subroutines, arrays"
        },
        {
          "id": "l7m5-5",
          "left": "Cache Read Miss action",
          "right": "Load MM block to cache & deliver RA word"
        }
      ],
      "explanation": "Master the contrast between CPU↔Cache (word) and Cache↔MM (block), plus tag lookup and locality."
    },
    {
      "id": "l7-match-6",
      "lectureId": "lec7",
      "type": "match",
      "topic": "Design Constraints & Performance Terms",
      "slideRef": "Ch. 4, p. 4, 11 & 14",
      "prompt": "Match each memory design question or timing parameter on the left with its exact slide meaning on the right.",
      "pairs": [
        {
          "id": "l7m6-1",
          "left": "How much?",
          "right": "Capacity (bigger is better)"
        },
        {
          "id": "l7m6-2",
          "left": "How fast?",
          "right": "Speed (keep up with CPU)"
        },
        {
          "id": "l7m6-3",
          "left": "How expensive?",
          "right": "Cost (reasonable vs. other components)"
        },
        {
          "id": "l7m6-4",
          "left": "T_N (non-random)",
          "right": "Avg. time to read/write N bits"
        },
        {
          "id": "l7m6-5",
          "left": "T_A (non-random)",
          "right": "Avg. time to position R/W mechanism"
        }
      ],
      "explanation": "Balancing capacity, speed, and cost motivates the memory hierarchy; T_N − T_A isolates the pure data transfer time after positioning."
    },
    {
      "id": "l7-match-7",
      "lectureId": "lec7",
      "type": "match",
      "topic": "Cache Flowchart & Organization",
      "slideRef": "Ch. 4, p. 20–23",
      "diagramId": "l7-cache-org",
      "diagramCaption": "Ch. 4, p. 21 — Typical cache organization & System Bus buffers",
      "prompt": "Match each cache read or organization element on the left with its exact role in the Lecture 7 cache diagrams.",
      "pairs": [
        {
          "id": "l7m7-1",
          "left": "Read Hit (Yes branch)",
          "right": "Fetch RA word from cache → deliver to CPU"
        },
        {
          "id": "l7m7-2",
          "left": "Read Miss (No branch)",
          "right": "Access MM block → allocate line → load & deliver"
        },
        {
          "id": "l7m7-3",
          "left": "Address buffer",
          "right": "Connects Processor address lines to System Bus"
        },
        {
          "id": "l7m7-4",
          "left": "Data buffer",
          "right": "Bidirectional link between Data lines and System Bus"
        },
        {
          "id": "l7m7-5",
          "left": "Boundary at H = 1",
          "right": "T_av = T_c (100% cache accesses)"
        }
      ],
      "explanation": "These five items tie together the Cache Read flowchart (p. 20), Typical Cache Organization (p. 21), and T_av graph (p. 23)."
    },
    {
      "id": "l7-fill-1",
      "lectureId": "lec7",
      "type": "fill",
      "topic": "Addressable Units Formula",
      "slideRef": "Ch. 4, p. 5",
      "sentence": "To uniquely identify 2ᴬ addressable memory locations, the memory address must be _____ bits wide.",
      "options": [
        "A",
        "2A",
        "A / 2",
        "A + 1"
      ],
      "correctOption": "A",
      "explanation": "Slide p. 5 states: \"An A-bit address is needed for 2ᴬ addressable units.\""
    },
    {
      "id": "l7-fill-2",
      "lectureId": "lec7",
      "type": "fill",
      "topic": "Memory Design Constraints",
      "slideRef": "Ch. 4, p. 14",
      "sentence": "Because no single memory technology maximizes capacity, speed, and low cost simultaneously, computer systems solve this trade-off using a memory _____.",
      "options": [
        "hierarchy",
        "stack",
        "tag table",
        "buffer"
      ],
      "correctOption": "hierarchy",
      "explanation": "Memory hierarchy combines small fast expensive layers near the CPU with large slower cheaper layers further away."
    },
    {
      "id": "l7-fill-3",
      "lectureId": "lec7",
      "type": "fill",
      "topic": "Cache Hit Definition",
      "slideRef": "Ch. 4, p. 19",
      "sentence": "When the CPU requests a memory location and the required word is already present in the cache, the event is called a cache _____.",
      "options": [
        "hit",
        "miss",
        "spill",
        "trap"
      ],
      "correctOption": "hit",
      "explanation": "Cache hit = found in cache (fast). Cache miss = not present, so the containing block must be fetched from MM into cache."
    },
    {
      "id": "l7-fill-4",
      "lectureId": "lec7",
      "type": "fill",
      "topic": "Average Access Time Formula",
      "slideRef": "Ch. 4, p. 23",
      "sentence": "For a one-level cached memory system with cache time T_c, main memory time T_m, and hit ratio H, T_av = T_c + _____ × T_m.",
      "options": [
        "(1 − H)",
        "H",
        "(1 + H)",
        "1 / H"
      ],
      "correctOption": "(1 − H)",
      "explanation": "Every access checks cache (T_c), and the miss fraction (1 − H) additionally incurs the main memory access time T_m."
    },
    {
      "id": "l7-fill-5",
      "lectureId": "lec7",
      "type": "fill",
      "topic": "Cache Hit Ratio Definition",
      "slideRef": "Ch. 4, p. 23",
      "sentence": "The hit ratio H is defined as the fraction of memory accesses involving only the _____.",
      "options": [
        "cache",
        "main memory",
        "magnetic disk",
        "address buffer"
      ],
      "correctOption": "cache",
      "explanation": "Slide p. 23 defines H verbatim as \"Fraction of accesses involving only cache.\""
    },
    {
      "id": "l7-fill-6",
      "lectureId": "lec7",
      "type": "fill",
      "topic": "Physical Types: Optical",
      "slideRef": "Ch. 4, p. 12",
      "sentence": "In the three physical memory types, CD and DVD belong to the _____ category.",
      "options": [
        "optical",
        "magnetic",
        "semiconductor",
        "associative"
      ],
      "correctOption": "optical",
      "explanation": "Physical types are Semiconductor (RAM/ROM), Magnetic (Disk/Tape), and Optical (CD/DVD)."
    },
    {
      "id": "l7-mcq-4",
      "lectureId": "lec7",
      "type": "mcq",
      "topic": "Memory Transfer Rate (Non-Random)",
      "slideRef": "Ch. 4, p. 11",
      "codeBlock": "N = 8,000 bits   T_A = 10 ms   T_N = 12 ms",
      "prompt": "For a non-random access device with the parameters above, what is the transfer rate R = N / (T_N − T_A)?",
      "options": [
        "800 kbps",
        "4,000,000 bps (4 Mbps)",
        "667 kbps",
        "1,000,000 bps (1 Mbps)"
      ],
      "correctIndex": 1,
      "explanation": "T_N − T_A = 12 ms − 10 ms = 2 ms = 0.002 s. Therefore R = 8,000 / 0.002 = 4,000,000 bps (4 Mbps)."
    },
    {
      "id": "l7-mcq-5",
      "lectureId": "lec7",
      "type": "mcq",
      "topic": "Memory Cycle Time & Random Rate",
      "slideRef": "Ch. 4, p. 11",
      "prompt": "A random-access memory has an access time of 40 ns and a recovery time of 10 ns. What are its memory cycle time and transfer rate R = 1 / Cycle Time?",
      "options": [
        "Cycle time = 40 ns; R = 25 million units/sec",
        "Cycle time = 30 ns; R = 33.3 million units/sec",
        "Cycle time = 50 ns; R = 20 million units/sec",
        "Cycle time = 500 ns; R = 2 million units/sec"
      ],
      "correctIndex": 2,
      "explanation": "Memory cycle time = access + recovery = 40 + 10 = 50 ns. Transfer rate R = 1 / (50 × 10⁻⁹ s) = 20 × 10⁶ data units per second."
    },
    {
      "id": "l7-mcq-6",
      "lectureId": "lec7",
      "type": "mcq",
      "topic": "Memory Hierarchy Trends",
      "slideRef": "Ch. 4, p. 15",
      "diagramId": "l7-memory-hierarchy",
      "diagramCaption": "Ch. 4, p. 15 — Memory hierarchy pyramid",
      "prompt": "As you move DOWN the memory hierarchy pyramid (from Registers → Cache → Main Memory → Disk → Magnetic Tape), what happens to all four key attributes?",
      "options": [
        "Less cost per bit, higher capacity, greater access time, less access frequency",
        "Higher cost per bit, higher capacity, smaller access time, higher access frequency",
        "Less cost per bit, lower capacity, smaller access time, higher access frequency",
        "Higher cost per bit, lower capacity, greater access time, less access frequency"
      ],
      "correctIndex": 0,
      "explanation": "Moving down the hierarchy gives lower cost, higher capacity, slower (greater) access time, and less frequent CPU access."
    },
    {
      "id": "l7-mcq-7",
      "lectureId": "lec7",
      "type": "mcq",
      "topic": "Locality of Reference",
      "slideRef": "Ch. 4, p. 17",
      "diagramId": "l7-locality-clusters",
      "diagramCaption": "Ch. 4, p. 16 — Locality of reference clusters",
      "prompt": "Which statement best describes the principle of Locality of Reference?",
      "options": [
        "Programs access main memory uniformly at random across the entire address space.",
        "Cache tags always store the entire main memory inside the CPU chip.",
        "Magnetic tapes achieve faster access times than semiconductor registers.",
        "During execution, memory references for instructions and data tend to cluster (e.g., loops, subroutines, tables/arrays); short-term clusters stay fixed while long-term clusters change."
      ],
      "correctIndex": 3,
      "explanation": "Slide p. 17 explains clustering in loops, subroutines, tables, and arrays — and notes this principle applies across ALL levels of the memory hierarchy."
    },
    {
      "id": "l7-mcq-8",
      "lectureId": "lec7",
      "type": "mcq",
      "topic": "Cache Transfer Units",
      "slideRef": "Ch. 4, p. 18",
      "diagramId": "l7-cache-concept",
      "diagramCaption": "Ch. 4, p. 18 — One-level cache concept",
      "prompt": "In a one-level cached memory system, what unit of data is transferred between CPU ↔ Cache versus Cache ↔ Main Memory?",
      "options": [
        "Block transfer (CPU ↔ Cache) and Word transfer (Cache ↔ MM)",
        "Word transfer (CPU ↔ Cache) and Block transfer (Cache ↔ MM)",
        "Sector transfer (CPU ↔ Cache) and Byte transfer (Cache ↔ MM)",
        "Byte transfer (CPU ↔ Cache) and Bit transfer (Cache ↔ MM)"
      ],
      "correctIndex": 1,
      "explanation": "The CPU communicates with Cache in individual words (word transfer), whereas Cache fetches/writes larger chunks to/from Main Memory (block transfer)."
    },
    {
      "id": "l7-mcq-9",
      "lectureId": "lec7",
      "type": "mcq",
      "topic": "Cache Read Miss Flowchart",
      "slideRef": "Ch. 4, p. 20",
      "diagramId": "l7-cache-read-flowchart",
      "diagramCaption": "Ch. 4, p. 20 — Cache read operation flowchart",
      "prompt": "In the Cache Read Operation flowchart, after a cache MISS occurs and the CPU accesses main memory for the block containing RA, what happens next?",
      "options": [
        "The CPU halts permanently until the programmer flushes the cache.",
        "The block is discarded and only the tag is stored in cache.",
        "A cache line is allocated; the MM block is loaded into the cache line AND the requested RA word is delivered to the CPU.",
        "The system switches immediately from associative to sequential access."
      ],
      "correctIndex": 2,
      "explanation": "Read miss sequence: access MM for block containing RA → allocate cache line → in parallel, load MM block into cache line and deliver RA word to CPU."
    },
    {
      "id": "l7-mcq-10",
      "lectureId": "lec7",
      "type": "mcq",
      "topic": "Average Access Time Calculation",
      "slideRef": "Ch. 4, p. 23",
      "diagramId": "l7-tav-graph",
      "diagramCaption": "Ch. 4, p. 23 — Average access time vs. hit ratio H",
      "codeBlock": "T_c = 5 ns   T_m = 100 ns   Hit ratio H = 0.95",
      "prompt": "Using the one-level cache formula T_av = T_c + (1 − H) × T_m, what is the average access time T_av?",
      "options": [
        "10 ns",
        "5 ns",
        "105 ns",
        "95.25 ns"
      ],
      "correctIndex": 0,
      "explanation": "T_av = T_c + (1 − H)T_m = 5 + (1 − 0.95) × 100 = 5 + 0.05 × 100 = 5 + 5 = 10 ns."
    },
    {
      "id": "l7-mcq-11",
      "lectureId": "lec7",
      "type": "mcq",
      "topic": "Average Access Time Boundary Case",
      "slideRef": "Ch. 4, p. 23",
      "diagramId": "l7-tav-graph",
      "diagramCaption": "Ch. 4, p. 23 — Average access time vs. hit ratio H",
      "prompt": "On the graph of T_av = T_c + (1 − H)T_m versus hit ratio H, what are the two boundary endpoints at H = 0 and H = 1?",
      "options": [
        "(0, T_m) and (1, 0)",
        "(0, T_c) and (1, T_c + T_m)",
        "(0, T_m − T_c) and (1, T_c)",
        "(0, T_c + T_m) and (1, T_c)"
      ],
      "correctIndex": 3,
      "explanation": "At H = 0 (every access misses), T_av = T_c + T_m. At H = 1 (every access hits), T_av = T_c."
    }
  ]
};

export default lec7;
