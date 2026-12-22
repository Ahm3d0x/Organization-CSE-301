/**
 * Five deterministic, 100% non-overlapping pre-built Final Exam Models.
 *
 * Total unique questions across Model 1–5: 140 (28 per model, zero overlap).
 * Every model spans ALL 8 lecture modules (L1–L10), uses the exam-aligned
 * mix (12 T/F + Fix [8 FALSE / 4 TRUE, 66.7% FALSE] · 5 Matching · 5 Fill · 6 MCQ),
 * and runs in T/F -> Matching -> Fill -> MCQ order with a 28-minute timer.
 */
export const FINAL_EXAM_MODELS = [
  {
    id: 'model-1',
    shortLabel: 'Model 1',
    title: 'Final Exam Model 1',
    subtitle: 'All L1–L10 · 12 T/F · 5 Match · 5 Fill · 6 MCQ',
    durationSec: 28 * 60,
    questionIds: [
      // 12 T/F (8F, 4T — FTFFTFFTFFTF)
      'l1-tf-1', 'l1-tf-2', 'l3-tf-1', 'l6-tf-1',
      'l2-tf-2', 'l6-tf-2', 'l7-tf-1', 'l3-tf-3',
      'l89-tf-1', 'l89-tf-3', 'l45-tf-2', 'l10-tf-1',
      // 5 Matching
      'l1-match-1', 'l3-match-1', 'l6-match-1', 'l89-match-1', 'l10-match-1',
      // 5 Fill
      'l2-fill-1', 'l3-fill-1', 'l45-fill-1', 'l7-fill-1', 'l10-fill-1',
      // 6 MCQ
      'l1-mcq-1', 'l2-mcq-1', 'l45-mcq-1', 'l6-mcq-1', 'l7-mcq-4', 'l10-mcq-1',
    ],
  },
  {
    id: 'model-2',
    shortLabel: 'Model 2',
    title: 'Final Exam Model 2',
    subtitle: 'All L1–L10 · 12 T/F · 5 Match · 5 Fill · 6 MCQ',
    durationSec: 28 * 60,
    questionIds: [
      // 12 T/F (8F, 4T — FFTFFFTFTFFT)
      'l1-tf-3', 'l1-tf-4', 'l3-tf-6', 'l2-tf-1',
      'l3-tf-2', 'l7-tf-3', 'l45-tf-5', 'l89-tf-4',
      'l6-tf-3', 'l10-tf-3', 'l10-tf-4', 'l7-tf-2',
      // 5 Matching
      'l2-match-1', 'l3-match-2', 'l6-match-2', 'l7-match-1', 'l10-match-2',
      // 5 Fill
      'l1-fill-1', 'l2-fill-2', 'l45-fill-2', 'l6-fill-1', 'l89-fill-1',
      // 6 MCQ
      'l1-mcq-2', 'l3-mcq-1', 'l45-mcq-2', 'l6-mcq-3', 'l7-mcq-5', 'l89-mcq-1',
    ],
  },
  {
    id: 'model-3',
    shortLabel: 'Model 3',
    title: 'Final Exam Model 3',
    subtitle: 'All L1–L10 · 12 T/F · 5 Match · 5 Fill · 6 MCQ',
    durationSec: 28 * 60,
    questionIds: [
      // 12 T/F (8F, 4T — TFFFTFTFFTFF)
      'l6-tf-6', 'l1-tf-6', 'l1-tf-7', 'l2-tf-3',
      'l7-tf-5', 'l2-tf-4', 'l89-tf-2', 'l3-tf-4',
      'l45-tf-1', 'l10-tf-2', 'l6-tf-4', 'l89-tf-6',
      // 5 Matching
      'l1-match-2', 'l2-match-2', 'l45-match-1', 'l7-match-2', 'l10-match-3',
      // 5 Fill
      'l2-fill-3', 'l3-fill-2', 'l45-fill-3', 'l6-fill-2', 'l89-fill-2',
      // 6 MCQ
      'l1-mcq-3', 'l3-mcq-4', 'l45-mcq-3', 'l7-mcq-6', 'l89-mcq-2', 'l10-mcq-2',
    ],
  },
  {
    id: 'model-4',
    shortLabel: 'Model 4',
    title: 'Final Exam Model 4',
    subtitle: 'All L1–L10 · 12 T/F · 5 Match · 5 Fill · 6 MCQ',
    durationSec: 28 * 60,
    questionIds: [
      // 12 T/F (8F, 4T — FFTTFFFTFFTF)
      'l1-tf-9', 'l3-tf-5', 'l1-tf-5', 'l2-tf-5',
      'l3-tf-7', 'l45-tf-3', 'l6-tf-5', 'l89-tf-5',
      'l7-tf-4', 'l7-tf-6', 'l10-tf-5', 'l10-tf-6',
      // 5 Matching
      'l1-match-3', 'l3-match-3', 'l45-match-2', 'l7-match-3', 'l89-match-2',
      // 5 Fill
      'l1-fill-2', 'l2-fill-4', 'l6-fill-3', 'l7-fill-2', 'l10-fill-2',
      // 6 MCQ
      'l2-mcq-3', 'l3-mcq-7', 'l45-mcq-4', 'l6-mcq-4', 'l89-mcq-3', 'l10-mcq-3',
    ],
  },
  {
    id: 'model-5',
    shortLabel: 'Model 5',
    title: 'Final Exam Model 5',
    subtitle: 'All L1–L10 · 12 T/F · 5 Match · 5 Fill · 6 MCQ',
    durationSec: 28 * 60,
    questionIds: [
      // 12 T/F (8F, 4T — FTFFFTFTFFFT)
      'l1-tf-10', 'l1-tf-8', 'l2-tf-6', 'l6-tf-7',
      'l6-tf-9', 'l2-tf-8', 'l7-tf-7', 'l3-tf-9',
      'l89-tf-7', 'l89-tf-9', 'l10-tf-7', 'l45-tf-8',
      // 5 Matching
      'l2-match-3', 'l45-match-3', 'l6-match-3', 'l89-match-3', 'l10-match-4',
      // 5 Fill
      'l1-fill-3', 'l3-fill-3', 'l45-fill-4', 'l7-fill-3', 'l89-fill-3',
      // 6 MCQ
      'l1-mcq-12', 'l2-mcq-6', 'l3-mcq-14', 'l6-mcq-6', 'l7-mcq-7', 'l10-mcq-4',
    ],
  },
];
