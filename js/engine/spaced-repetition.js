// Simplified SM-2 spaced repetition algorithm

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result.toISOString().split('T')[0];
}

function getToday() {
  return new Date().toISOString().split('T')[0];
}

export function createSRSEntry() {
  return {
    repetitions: 0,
    easeFactor: 2.5,
    interval: 0,
    nextReviewDate: getToday(),
    lastReviewDate: null,
    lapses: 0
  };
}

/**
 * Update SRS data based on answer quality.
 * @param {Object} entry - SRS data for a vocabulary item
 * @param {number} quality - 0-5 rating:
 *   0: complete blackout
 *   1: wrong, recognized after seeing answer
 *   3: correct with difficulty
 *   4: correct with some hesitation
 *   5: perfect recall
 * @returns {Object} updated SRS entry
 */
export function updateSRS(entry, quality) {
  let { repetitions, easeFactor, interval, lapses } = entry;

  if (quality >= 3) {
    // Correct response
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 3;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  } else {
    // Incorrect response: reset
    repetitions = 0;
    interval = 1;
    lapses += 1;
  }

  // Update ease factor (SM-2 formula)
  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  // Cap interval at 180 days
  if (interval > 180) interval = 180;

  const nextReviewDate = addDays(new Date(), interval);

  return {
    repetitions,
    easeFactor: Math.round(easeFactor * 100) / 100,
    interval,
    nextReviewDate,
    lastReviewDate: getToday(),
    lapses
  };
}

/**
 * Map exercise results to SM-2 quality scores
 */
export function mapResultToQuality(exerciseType, correct, firstTry) {
  if (!correct) return 1;
  if (!firstTry) return 3;

  switch (exerciseType) {
    case 'flashcard_knew': return 5;
    case 'flashcard_unsure': return 3;
    case 'flashcard_didnt_know': return 1;
    case 'fillin': return 5;
    case 'listening': return 5;
    case 'multichoice': return 4;
    case 'matching': return 4;
    case 'dialogue': return 4;
    default: return 4;
  }
}

/**
 * Get vocabulary items due for review
 */
export function getDueItems(vocabularyProgress) {
  const today = getToday();
  const due = [];

  for (const [id, entry] of Object.entries(vocabularyProgress)) {
    if (entry.nextReviewDate <= today) {
      due.push({ id, ...entry });
    }
  }

  // Sort: most overdue first, then lowest ease factor
  due.sort((a, b) => {
    if (a.nextReviewDate !== b.nextReviewDate) {
      return a.nextReviewDate < b.nextReviewDate ? -1 : 1;
    }
    return a.easeFactor - b.easeFactor;
  });

  return due;
}

/**
 * Get count of items due for review
 */
export function getDueCount(vocabularyProgress) {
  const today = getToday();
  let count = 0;
  for (const entry of Object.values(vocabularyProgress)) {
    if (entry.nextReviewDate <= today) {
      count++;
    }
  }
  return count;
}
