import lec1 from './lec1.js';
import lec2 from './lec2.js';
import lec3 from './lec3.js';
import lec4_5 from './lec4_5.js';
import lec6 from './lec6.js';
import lec7 from './lec7.js';
import lec8_9 from './lec8_9.js';
import lec10 from './lec10.js';

/**
 * Dynamic lecture registry covering all CSE 301 lectures (L1–L10).
 */
export const LECTURES = [lec1, lec2, lec3, lec4_5, lec6, lec7, lec8_9, lec10];

export const ALL_QUESTIONS = LECTURES.flatMap((lecture) => lecture.questions);

export const LECTURE_MAP = Object.fromEntries(
  LECTURES.map((lecture) => [lecture.id, lecture])
);

export const QUESTION_MAP = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);
