/**
 * Lectures 8 & 9: Ch. 4 Cache Memory — Design, Mapping, Replacement, Policies & Multi-Level
 * Strictly grounded in Lecture8.pdf and Lec9_CSE301_Fall2026.pdf (deduplicated).
 * Distribution (order: T/F -> Matching -> Fill -> MCQ): 33 questions = 15 T/F (10 FALSE = 66.7%, 5 TRUE = 33.3%) + 5 Matching + 4 Fill + 9 MCQ
 */

const lec8_9 = {
  "id": "lec8_9",
  "shortLabel": "L8–9",
  "title": "Lecture 8 & 9",
  "subtitle": "Cache Design & Policies",
  "chapters": "Ch. 4 (Pt. 2)",
  "questions": [
    {
      "id": "l89-tf-1",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Direct Mapping Placement Rule",
      "slideRef": "L8 Ch. 4, p. 7–8",
      "statement": "In Direct Mapping with M main memory blocks and m cache lines, block #b can be loaded into any free cache line selected by the replacement algorithm.",
      "answer": false,
      "wrongSegment": "any free cache line selected by the replacement algorithm",
      "correction": "only one specific cache line given by (b modulo m)",
      "distractorCorrections": [
        "any line inside set (b modulo v) across k ways",
        "only line 0 or line m − 1 depending on its tag bit"
      ],
      "explanation": "Direct mapping fixes each MM block b to exactly one line: i = b mod m. Because there is only one possible slot, there is no replacement choice."
    },
    {
      "id": "l89-tf-2",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Direct Mapping Pros & Cons",
      "slideRef": "L8 Ch. 4, p. 17",
      "statement": "Direct mapping is simple and inexpensive, but if a program repeatedly accesses two blocks that map to the same cache line, cache misses become very high.",
      "answer": true,
      "explanation": "Correct — fixed placement eliminates complex tag-search hardware, yet thrashing occurs when two active blocks share the same line index (b mod m)."
    },
    {
      "id": "l89-tf-3",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Direct Mapping Tag Formula",
      "slideRef": "L8 Ch. 4, p. 11 & 14",
      "statement": "In Direct Mapping, the address is split into Tag (s bits), Line (r bits), and Word (w bits), giving a total address width of s + r + w bits.",
      "answer": false,
      "wrongSegment": "Tag (s bits), Line (r bits), and Word (w bits), giving a total address width of s + r + w bits",
      "correction": "Tag (s − r bits), Line (r bits), and Word (w bits), giving a total address width of s + w bits",
      "distractorCorrections": [
        "Tag (s − d bits), Set (d bits), and Word (w bits), giving a total address width of s + w bits",
        "Tag (r bits), Line (s − r bits), and Word (w bits), giving a total address width of r + w bits"
      ],
      "explanation": "The s-bit block number is partitioned into Tag (s − r bits) and Line (r bits), so (s − r) + r + w = s + w total bits."
    },
    {
      "id": "l89-tf-4",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Fully Associative Cache Line Count",
      "slideRef": "L8 p. 24 / L9 p. 9",
      "diagramId": "l89-assoc-format",
      "diagramCaption": "Fully Associative Mapping address format (Tag | Word)",
      "statement": "From a Fully Associative address format alone (Tag = s bits, Word = w bits), the number of cache lines m can be calculated directly as m = 2^s.",
      "answer": false,
      "wrongSegment": "calculated directly as m = 2^s",
      "correction": "left unknown because no line or set index field exists in the address",
      "distractorCorrections": [
        "calculated directly as m = 2^w from the block offset",
        "calculated directly as m = 2^(s − w) from tag and word bits"
      ],
      "explanation": "In fully associative mapping, 2^s is the number of main memory blocks M, NOT the number of cache lines m. Because there is no line/set index field, m is unknown from the address format alone."
    },
    {
      "id": "l89-tf-5",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Fully Associative Tag Comparison",
      "slideRef": "L8 p. 18, 25 / L9 p. 3, 10",
      "statement": "In Fully Associative mapping, a main memory block can load into any line of the cache, so every line's tag must be examined for a match, making cache searching expensive.",
      "answer": true,
      "explanation": "Correct — flexible placement prevents conflict misses, at the cost of comparing the s-bit tag against every line in the cache."
    },
    {
      "id": "l89-tf-6",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Set-Associative Mapping Geometry",
      "slideRef": "L8 p. 27, 34 / L9 p. 12, 19",
      "diagramId": "l89-setassoc-format",
      "diagramCaption": "k-Way Set-Associative Mapping address format and set geometry",
      "statement": "In a k-way set-associative cache with v = 2^d sets, a main memory block b maps to any line in set i where i = b modulo m, and the total number of cache lines is m = v / k.",
      "answer": false,
      "wrongSegment": "i = b modulo m, and the total number of cache lines is m = v / k",
      "correction": "i = b modulo v, and the total number of cache lines is m = k × v",
      "distractorCorrections": [
        "i = b modulo k, and the total number of cache lines is m = v + k",
        "i = b modulo v, and the total number of cache lines is m = 2^k × v"
      ],
      "explanation": "Each of the v = 2^d sets contains k lines, so total lines m = k × v = k × 2^d. Block b maps to set i = b mod v and may occupy any of the k lines in that set."
    },
    {
      "id": "l89-tf-7",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Replacement Algorithm Scope",
      "slideRef": "L9 Ch. 4, p. 24–25",
      "statement": "In Direct Mapping, the cache controller uses a hardware-implemented LRU algorithm whenever a new block replaces an existing cache line.",
      "answer": false,
      "wrongSegment": "uses a hardware-implemented LRU algorithm",
      "correction": "has no choice and must replace the single fixed line assigned to that block",
      "distractorCorrections": [
        "uses a software-implemented FIFO queue maintained by the OS",
        "selects a random cache line across the entire cache array"
      ],
      "explanation": "Hardware-implemented replacement algorithms (LRU, FIFO, LFU, Random) are used in Associative and Set-Associative caches. Direct mapping has zero choice."
    },
    {
      "id": "l89-tf-8",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Dominance of Cache Reads",
      "slideRef": "L9 Ch. 4, p. 27",
      "statement": "Reads dominate processor cache accesses because every instruction must be fetched, some instructions read operands, and most instructions do not write to memory.",
      "answer": true,
      "explanation": "Correct — read performance is critical because instruction fetches occur on every cycle and writes are much less frequent than reads."
    },
    {
      "id": "l89-tf-9",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Read-Miss Policy Distinction",
      "slideRef": "L9 Ch. 4, p. 27",
      "statement": "Under the No-read-through read-miss policy, the requested word is read directly from main memory and delivered to the CPU at the same time its container block is fetched into the cache.",
      "answer": false,
      "wrongSegment": "No-read-through",
      "correction": "Read-through",
      "distractorCorrections": [
        "Write-through",
        "Write-allocate"
      ],
      "explanation": "Read-through reads the word from MM AND brings the container block to cache. No-read-through first loads the container block into cache, THEN reads the word from cache."
    },
    {
      "id": "l89-tf-10",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Write-Through vs. Write-Back Bandwidth",
      "slideRef": "L9 Ch. 4, p. 28",
      "statement": "Write-through is faster than Write-back and consumes less main memory bandwidth because it batches multiple writes inside a cache line using a dirty bit.",
      "answer": false,
      "wrongSegment": "Write-through is faster than Write-back",
      "correction": "Write-back is faster than Write-through",
      "distractorCorrections": [
        "No-write-allocate is faster than Write-back",
        "Read-through is faster than Write-back"
      ],
      "explanation": "Write-back updates only the cache line and sets a dirty bit, flushing once on replacement — fewer MM writes and less bandwidth. Write-through writes to both cache and MM on every write hit."
    },
    {
      "id": "l89-tf-11",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Write-Back Dirty Eviction on Read Miss",
      "slideRef": "L9 Ch. 4, p. 28",
      "statement": "With a Write-back policy, main memory is not always consistent with the cache, and a cache read miss can trigger writing a dirty block back to main memory.",
      "answer": true,
      "explanation": "Correct — if a read miss needs to evict a modified (dirty) line, that dirty block must be written back to MM before loading the new block. Write-through avoids this."
    },
    {
      "id": "l89-tf-12",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Write-Miss Policy Pairing",
      "slideRef": "L9 Ch. 4, p. 29",
      "statement": "Write-back caches generally pair with No-write-allocate, whereas Write-through caches often pair with Write-allocate.",
      "answer": false,
      "wrongSegment": "No-write-allocate, whereas Write-through caches often pair with Write-allocate",
      "correction": "Write-allocate, whereas Write-through caches often pair with No-write-allocate",
      "distractorCorrections": [
        "Read-through, whereas Write-through caches often pair with No-read-through",
        "No-write-allocate, whereas Write-through caches often pair with Read-through"
      ],
      "explanation": "Write-back uses Write-allocate hoping subsequent writes hit in cache. Write-through often uses No-write-allocate because subsequent writes would still have to go to main memory anyway."
    },
    {
      "id": "l89-tf-13",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Split vs. Unified Cache Advantage",
      "slideRef": "L9 Ch. 4, p. 33",
      "statement": "A Split cache achieves a higher overall hit rate than a Unified cache because it dynamically balances capacity between instruction and data fetches.",
      "answer": false,
      "wrongSegment": "Split cache achieves a higher overall hit rate than a Unified cache",
      "correction": "Unified cache achieves a higher overall hit rate than a Split cache",
      "distractorCorrections": [
        "Dedicated cache achieves a higher overall hit rate than a Unified cache",
        "Write-through cache achieves a higher overall hit rate than a Split cache"
      ],
      "explanation": "A Unified cache balances load between instruction and data fetches for a higher hit rate. A Split cache (separate I-cache and D-cache) eliminates contention between fetch and execute units."
    },
    {
      "id": "l89-tf-14",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Multi-Level Cache Organization",
      "slideRef": "L9 Ch. 4, p. 34",
      "diagramId": "l89-multilevel",
      "diagramCaption": "Three-level cache hierarchy between CPU and Main Memory",
      "statement": "In a multi-level cache hierarchy, L1 is closest to the CPU, fastest, and smallest, and higher cache levels (such as L2 and L3) that used to be off-chip are now typically placed on-chip.",
      "answer": true,
      "explanation": "Correct — on a miss in L1 the CPU checks L2, then L3, and finally MM. Modern processors integrate higher cache levels on the same chip."
    },
    {
      "id": "l89-tf-15",
      "lectureId": "lec8_9",
      "type": "tf",
      "topic": "Dedicated vs. Shared Cache",
      "slideRef": "L9 Ch. 4, p. 33",
      "statement": "A Dedicated cache is shared by multiple CPUs for better load balancing, while a Shared cache gives one private cache to each CPU to eliminate contention.",
      "answer": false,
      "wrongSegment": "Dedicated cache is shared by multiple CPUs for better load balancing, while a Shared cache gives one private cache to each CPU",
      "correction": "Shared cache is shared by multiple CPUs for better load balancing, while a Dedicated cache gives one private cache to each CPU",
      "distractorCorrections": [
        "Split cache is shared by multiple CPUs for better load balancing, while a Unified cache gives one private cache to each CPU",
        "Dedicated cache uses write-back for better load balancing, while a Shared cache uses write-through for each CPU"
      ],
      "explanation": "Dedicated = one cache per CPU (no contention between CPUs). Shared = one cache shared across multiple CPUs (better load balancing)."
    },
    {
      "id": "l89-match-1",
      "lectureId": "lec8_9",
      "type": "match",
      "topic": "Cache Mapping Techniques Comparison",
      "slideRef": "L8 p. 11, 21, 31 / L9 p. 6, 16",
      "prompt": "Match each cache mapping technique to its address format or defining characteristic.",
      "pairs": [
        { "id": "l89-m1-1", "left": "Direct Mapping", "right": "Tag (s − r) | Line (r) | Word (w); fixed line i = b mod m" },
        { "id": "l89-m1-2", "left": "Fully Associative", "right": "Tag (s) | Word (w); m is unknown from address format" },
        { "id": "l89-m1-3", "left": "k-Way Set-Associative", "right": "Tag (s − d) | Set (d) | Word (w); any of k lines in set" },
        { "id": "l89-m1-4", "left": "Direct Mapping Replacement", "right": "No choice — replace the single mapped line" }
      ],
      "explanation": "Each mapping technique trades off placement flexibility, tag width, and comparison hardware."
    },
    {
      "id": "l89-match-2",
      "lectureId": "lec8_9",
      "type": "match",
      "topic": "Cache Replacement Algorithms",
      "slideRef": "L9 Ch. 4, p. 25",
      "prompt": "Match each hardware-implemented replacement algorithm to its eviction rule.",
      "pairs": [
        { "id": "l89-m2-1", "left": "LRU", "right": "Replace the block that has not been recently accessed" },
        { "id": "l89-m2-2", "left": "FIFO", "right": "Replace the oldest block loaded into the cache" },
        { "id": "l89-m2-3", "left": "LFU", "right": "Replace the block that has had the fewest hits" },
        { "id": "l89-m2-4", "left": "Random", "right": "Replace any candidate block without tracking history" }
      ],
      "explanation": "These four replacement policies apply to associative and set-associative caches, and are implemented in hardware for speed."
    },
    {
      "id": "l89-match-3",
      "lectureId": "lec8_9",
      "type": "match",
      "topic": "Read & Write Cache Policies",
      "slideRef": "L9 Ch. 4, p. 27–29",
      "prompt": "Match each cache read/write policy to its exact behavior.",
      "pairs": [
        { "id": "l89-m3-1", "left": "Read-through", "right": "On read miss, read word from MM and load block to cache" },
        { "id": "l89-m3-2", "left": "No-read-through", "right": "On read miss, load block to cache first, then read word" },
        { "id": "l89-m3-3", "left": "Write-through", "right": "Write word to both cache and MM on a write hit" },
        { "id": "l89-m3-4", "left": "Write-back", "right": "Write to cache only; set dirty bit until eviction" },
        { "id": "l89-m3-5", "left": "No-write-allocate", "right": "On write miss, write to MM without loading block" }
      ],
      "explanation": "Write-back generally pairs with write-allocate; write-through often pairs with no-write-allocate."
    },
    {
      "id": "l89-match-4",
      "lectureId": "lec8_9",
      "type": "match",
      "topic": "Multiple Cache Organizations",
      "slideRef": "L9 Ch. 4, p. 33–34",
      "prompt": "Match each multi-cache organization to its primary benefit.",
      "pairs": [
        { "id": "l89-m4-1", "left": "Split cache", "right": "No contention between fetch unit and execute unit" },
        { "id": "l89-m4-2", "left": "Unified cache", "right": "Higher hit rate by balancing instruction and data load" },
        { "id": "l89-m4-3", "left": "Dedicated cache", "right": "One cache per CPU; eliminates inter-CPU contention" },
        { "id": "l89-m4-4", "left": "Shared cache", "right": "Better load balancing across multiple CPUs" }
      ],
      "explanation": "Contemporary multi-core processors combine these schemes across L1, L2, and L3 levels."
    },
    {
      "id": "l89-match-5",
      "lectureId": "lec8_9",
      "type": "match",
      "topic": "Big Example Hex Lookup (16339C)₁₆",
      "slideRef": "L8 p. 16, 26, 36 / L9 p. 11, 21",
      "diagramId": "l89-direct-hex",
      "diagramCaption": "Big Example: 16 MB MM, 64 KB Cache, 4 B Block, address (16339C)₁₆",
      "prompt": "For address (16339C)₁₆ in the 16 MB MM / 64 KB Cache / 4 B block example, match each mapping scheme to its exact Tag (hex).",
      "pairs": [
        { "id": "l89-m5-1", "left": "Direct Mapping (Tag: 8 bits)", "right": "Tag = 16 (Line = 0CE7, Word = 00)" },
        { "id": "l89-m5-2", "left": "Fully Associative (Tag: 22 bits)", "right": "Tag = 058CE7 (Word = 00)" },
        { "id": "l89-m5-3", "left": "2-Way Set-Associative (Tag: 9 bits)", "right": "Tag = 02C (Set = 0CE7, Word = 00)" },
        { "id": "l89-m5-4", "left": "Block Offset Field (All 3 schemes)", "right": "w = 2 bits (Word = 00)" }
      ],
      "explanation": "(16339C)₁₆ = 0001 0110 0011 0011 1001 1100₂. Removing the 2-bit Word field (00) yields 0x058CE7 for Associative Tag; splitting bottom 14 bits gives Line 0CE7 / Tag 16 (Direct); splitting bottom 13 bits gives Set 0CE7 / Tag 02C (2-way)."
    },
    {
      "id": "l89-fill-1",
      "lectureId": "lec8_9",
      "type": "fill",
      "topic": "Direct Mapping Tiny Example",
      "slideRef": "L8 Ch. 4, p. 10–11",
      "diagramId": "l89-direct-tiny",
      "diagramCaption": "Tiny Example (32 B MM, 16 B Cache, 4 B Block) with address 10110₂",
      "sentence": "In the Tiny Example (32 B MM, 16 B Cache, 4 B block) under Direct Mapping, the 5-bit address 10110₂ maps to Tag = 1, Line = _____, and Word = 10.",
      "options": ["01", "10", "11", "00"],
      "correctOption": "01",
      "explanation": "With w = 2, r = 2, and s − r = 1, address 10110 splits as 1 | 01 | 10, so Line = 01 (cache line L1, holding block B5)."
    },
    {
      "id": "l89-fill-2",
      "lectureId": "lec8_9",
      "type": "fill",
      "topic": "Write-Back Tracking Bit",
      "slideRef": "L9 Ch. 4, p. 28",
      "sentence": "In addition to tag bits, every cache line in a Write-back cache stores a _____ bit to indicate whether the line has been modified since it was loaded from main memory.",
      "options": ["dirty", "valid", "parity", "index"],
      "correctOption": "dirty",
      "explanation": "The dirty bit marks modified lines so the cache only writes them back to main memory when they are replaced."
    },
    {
      "id": "l89-fill-3",
      "lectureId": "lec8_9",
      "type": "fill",
      "topic": "7 Cache Design Elements",
      "slideRef": "L8 Ch. 4, p. 4",
      "sentence": "The seven cache design elements are Mapping function, Replacement algorithm, Read/Write policies, Number of caches, Addresses, Size, and _____.",
      "options": ["Block/line size", "Bus arbitration", "Clock frequency", "Opcode format"],
      "correctOption": "Block/line size",
      "explanation": "Slide L8 p. 4 lists exactly: 1. Mapping function, 2. Replacement algorithm, 3. Read/Write policies, 4. Number of caches, 5. Addresses, 6. Size, 7. Block/line size."
    },
    {
      "id": "l89-fill-4",
      "lectureId": "lec8_9",
      "type": "fill",
      "topic": "2-Way Set-Associative Tiny Example",
      "slideRef": "L8 p. 30–31 / L9 p. 15–16",
      "sentence": "In the 2-way Set-Associative Tiny Example (32 B MM, 16 B Cache, 4 B block, k = 2), address 10110₂ splits into Tag = _____, Set = 1, and Word = 10.",
      "options": ["10", "01", "11", "00"],
      "correctOption": "10",
      "explanation": "With v = 4/2 = 2 sets, d = 1, w = 2, and s − d = 2, address 10110 splits as 10 | 1 | 10 (Tag = 10, Set = 1, Word = 10)."
    },
    {
      "id": "l89-mcq-1",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "2-Way Set-Associative Address Format (Big Example)",
      "slideRef": "L8 p. 32–33 / L9 p. 17–18",
      "prompt": "A system has 16 MB byte-addressable main memory, a 64 KB cache, and 4-byte blocks organized as 2-way set-associative. What are the (Tag, Set, Word) bit widths?",
      "options": [
        "Tag = 9 bits, Set = 13 bits, Word = 2 bits",
        "Tag = 8 bits, Set = 14 bits, Word = 2 bits",
        "Tag = 10 bits, Set = 12 bits, Word = 2 bits",
        "Tag = 22 bits, Set = 0 bits, Word = 2 bits"
      ],
      "correctIndex": 0,
      "explanation": "Address = 24 bits. w = log₂(4) = 2, s = 22. Lines m = 64K / 4 = 16K. With k = 2, sets v = 16K / 2 = 8K → d = log₂(8K) = 13. Tag = s − d = 22 − 13 = 9 bits."
    },
    {
      "id": "l89-mcq-2",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "Direct Mapping Hex Address Lookup",
      "slideRef": "L8 Ch. 4, p. 16",
      "diagramId": "l89-direct-hex",
      "diagramCaption": "24-bit address (16339C)₁₆ for 16 MB MM / 64 KB Cache / 4 B Block",
      "prompt": "Using Direct Mapping on the 16 MB MM / 64 KB Cache / 4 B block example, which cache line (in hex) holds address (16339C)₁₆?",
      "options": [
        "0016",
        "58CE",
        "0CE7",
        "339C"
      ],
      "correctIndex": 2,
      "explanation": "(16339C)₁₆ = 0001 0110 | 0011 0011 1001 11 | 00₂. The middle 14 bits (00 1100 1110 0111₂) convert to 0CE7₁₆, with Tag = 16₁₆ and Word = 00₂."
    },
    {
      "id": "l89-mcq-3",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "Write-Through Policy Pros & Cons",
      "slideRef": "L9 Ch. 4, p. 28",
      "prompt": "Which statement accurately describes an advantage of Write-through over Write-back?",
      "options": [
        "Multiple writes within a block require only a single write to main memory",
        "Main memory is always consistent with the cache, and a read miss never causes a write to main memory",
        "It reduces main memory bandwidth consumption and speeds up writes",
        "It eliminates the need for tag bits inside the cache lines"
      ],
      "correctIndex": 1,
      "explanation": "Write-through is easier to implement, keeps MM always consistent with cache, and guarantees read misses never trigger dirty write-backs to MM (at the cost of slower writes and higher MM bandwidth)."
    },
    {
      "id": "l89-mcq-4",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "Write-Miss Policy Pairing",
      "slideRef": "L9 Ch. 4, p. 29",
      "prompt": "Which pairing of write-hit and write-miss policies is most commonly used in practice?",
      "options": [
        "Write-back with Read-through; Write-through with Write-allocate",
        "Write-back with No-write-allocate; Write-through with Write-allocate",
        "Write-back with No-read-through; Write-through with No-write-allocate",
        "Write-back with Write-allocate; Write-through with No-write-allocate"
      ],
      "correctIndex": 3,
      "explanation": "Write-back caches generally use Write-allocate so subsequent writes stay in cache. Write-through caches often use No-write-allocate since subsequent writes must go to MM anyway."
    },
    {
      "id": "l89-mcq-5",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "2-Way Set-Associative Format (Prob. 4.2)",
      "slideRef": "Tutorial #4, Prob. 4.2",
      "prompt": "A two-way set-associative cache has 16-byte lines and a total size of 8 Kbytes. The 64-Mbyte main memory is byte addressable. What is the main memory address format?",
      "options": [
        "Tag = 14 bits, Set = 8 bits, Word = 4 bits",
        "Tag = 13 bits, Set = 9 bits, Word = 4 bits",
        "Tag = 12 bits, Set = 10 bits, Word = 4 bits",
        "Tag = 14 bits, Set = 9 bits, Word = 3 bits"
      ],
      "correctIndex": 0,
      "explanation": "MM = 64 MB = 2²⁶ B → s + w = 26. Line = 16 B = 2⁴ B → w = 4, so s = 22. Cache lines m = 8 KB / 16 B = 2¹³ / 2⁴ = 2⁹ = 512 lines. With k = 2, sets v = 2⁹ / 2 = 2⁸ → d = 8. Tag = s − d = 22 − 8 = 14 bits."
    },
    {
      "id": "l89-mcq-6",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "Direct Mapping Cache Lines (Prob. 4.11a)",
      "slideRef": "Tutorial #4, Prob. 4.11(a)",
      "prompt": "A byte-addressable memory system uses 32-bit addresses and a 64-byte cache line size. Assuming a direct-mapped cache with a 20-bit tag field, how many lines are in the cache and what are the address field widths?",
      "options": [
        "128 lines (Tag = 20, Line = 7, Word = 5)",
        "32 lines (Tag = 20, Line = 5, Word = 7)",
        "64 lines (Tag = 20, Line = 6, Word = 6)",
        "512K lines (Tag = 9, Line = 17, Word = 6)"
      ],
      "correctIndex": 2,
      "explanation": "Address = 32 bits, line size = 64 B = 2⁶ B → w = 6, s = 26 (4G bytes, 64M MM blocks). Since Tag = s − r = 20, r = 26 − 20 = 6 bits → cache lines m = 2⁶ = 64 lines."
    },
    {
      "id": "l89-mcq-7",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "Associative Mapping Parameters (Prob. 4.11b)",
      "slideRef": "Tutorial #4, Prob. 4.11(b)",
      "prompt": "For the same 32-bit byte-addressable memory system with 64-byte cache lines, assuming a fully associative cache, what are the Tag width, Word width, and number of cache lines?",
      "options": [
        "Tag = 26 bits, Word = 6 bits, 64M lines",
        "Tag = 26 bits, Word = 6 bits, undetermined",
        "Tag = 20 bits, Word = 6 bits, 64 lines",
        "Tag = 32 bits, Word = 6 bits, undetermined"
      ],
      "correctIndex": 1,
      "explanation": "With w = 6 and s = 26, fully associative addresses contain only Tag (26 bits) and Word (6 bits). Without a line or set field, the number of cache lines is undetermined from the address format alone (64M is the number of MM blocks)."
    },
    {
      "id": "l89-mcq-8",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "4-Way Set-Associative Cache (Prob. 4.11c)",
      "slideRef": "Tutorial #4, Prob. 4.11(c)",
      "prompt": "For the same 32-bit byte-addressable memory system with 64-byte cache lines, assuming a 4-way set-associative cache with a 9-bit tag field, how many sets and total cache lines exist?",
      "options": [
        "128K sets and 128K total lines",
        "64K sets and 256K total lines",
        "256K sets and 1M total lines",
        "128K sets and 512K total lines"
      ],
      "correctIndex": 3,
      "explanation": "With s = 26 and Tag = s − d = 9 bits, set bits d = 26 − 9 = 17 → sets v = 2¹⁷ = 128K sets. With k = 4 lines per set, total cache lines m = 4 × 128K = 2² × 2¹⁷ = 2¹⁹ = 512K lines."
    },
    {
      "id": "l89-mcq-9",
      "lectureId": "lec8_9",
      "type": "mcq",
      "topic": "Mapping Formula Summary Table",
      "slideRef": "Tutorial #4, pp. 1–2",
      "prompt": "Given (s + w) address bits, line size 2ʷ, direct line bits r, and k-way set-associative set bits d, which option correctly summarizes cache size and tag width across all three mapping schemes?",
      "options": [
        "Direct: size = 2^(r+w), tag = s − r  |  Associative: # lines undetermined, tag = s  |  Set-Assoc: size = 2^(w+d) × k, tag = s − d",
        "Direct: size = 2^(s−r), tag = r  |  Associative: # lines = 2^s, tag = s  |  Set-Assoc: size = 2^(s+d) × k, tag = s − d",
        "Direct: size = 2^(r+w), tag = s − r  |  Associative: # lines = 2^w, tag = s − w  |  Set-Assoc: size = 2^(w+d) / k, tag = s − d",
        "Direct: size = 2^(r+w), tag = s  |  Associative: # lines undetermined, tag = s − w  |  Set-Assoc: size = 2^(w+d) × k, tag = d"
      ],
      "correctIndex": 0,
      "explanation": "From the Tutorial #4 summary table: Direct cache size = 2ʳ × 2ʷ = 2^(r+w) with tag = s − r; Associative has undetermined # lines and cache size with tag = s; k-way Set-Associative has m = 2ᵈ × k lines, cache size = 2^(w+d) × k, and tag = s − d."
    }
  ]
};

export default lec8_9;
