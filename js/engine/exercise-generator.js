// Exercise generation - selects and configures exercises for lessons
import { VOCABULARY } from '../data/vocabulary.js';

/**
 * Get vocabulary items by their IDs
 */
export function getVocabByIds(ids) {
  return ids.map(id => VOCABULARY.find(v => v.id === id)).filter(Boolean);
}

/**
 * Get vocabulary items for a specific week and lesson
 */
export function getVocabForLesson(week, lesson) {
  return VOCABULARY.filter(v => v.week === week && v.lesson === lesson);
}

/**
 * Get all vocabulary up to a certain week (for generating distractors)
 */
export function getVocabUpToWeek(week) {
  return VOCABULARY.filter(v => v.week <= week);
}

/**
 * Generate multiple choice distractors from same category/week
 */
export function generateDistractors(correctItem, count = 3) {
  // First try same category
  let pool = VOCABULARY.filter(v =>
    v.id !== correctItem.id &&
    v.category === correctItem.category
  );

  // If not enough, expand to same week
  if (pool.length < count) {
    pool = VOCABULARY.filter(v =>
      v.id !== correctItem.id &&
      v.week <= correctItem.week
    );
  }

  // Shuffle and take what we need
  const shuffled = shuffleArray([...pool]);
  return shuffled.slice(0, count);
}

/**
 * Generate a set of exercises for a lesson
 */
export function generateExercises(lessonData, weekId) {
  const exercises = [];
  const vocabItems = getVocabByIds(lessonData.vocabularyIds || []);

  if (vocabItems.length === 0) return exercises;

  // Phase 1: Flashcards for all new words
  for (const item of vocabItems) {
    exercises.push({
      type: 'flashcard',
      item,
      prompt: item.dutch,
      answer: item.spanish
    });
  }

  // Phase 2: Multiple choice (Dutch -> Spanish)
  const mcItems = shuffleArray([...vocabItems]).slice(0, Math.min(3, vocabItems.length));
  for (const item of mcItems) {
    const distractors = generateDistractors(item);
    const options = shuffleArray([
      { text: item.spanish, correct: true },
      ...distractors.map(d => ({ text: d.spanish, correct: false }))
    ]);
    exercises.push({
      type: 'multichoice',
      item,
      prompt: `Hoe zeg je "${item.dutch}" in het Spaans?`,
      options,
      correctAnswer: item.spanish
    });
  }

  // Phase 3: Matching (if enough items)
  if (vocabItems.length >= 4) {
    const matchItems = shuffleArray([...vocabItems]).slice(0, Math.min(5, vocabItems.length));
    exercises.push({
      type: 'matching',
      items: matchItems,
      pairs: matchItems.map(item => ({
        id: item.id,
        left: item.dutch,
        right: item.spanish
      }))
    });
  }

  // Phase 4: Fill-in-the-blank
  const fillinItems = vocabItems.filter(v => v.exampleSentence);
  const fillinPick = shuffleArray([...fillinItems]).slice(0, Math.min(2, fillinItems.length));
  for (const item of fillinPick) {
    if (item.exampleSentence) {
      const sentence = item.exampleSentence.spanish;
      const blank = sentence.replace(
        new RegExp(escapeRegex(item.spanish), 'i'),
        '____'
      );
      if (blank !== sentence) {
        exercises.push({
          type: 'fillin',
          item,
          sentence: blank,
          translation: item.exampleSentence.dutch,
          correctAnswer: item.spanish,
          hint: `Het Spaanse woord voor "${item.dutch}"`
        });
      }
    }
  }

  // Phase 5: Listening exercise
  const listenItems = shuffleArray([...vocabItems]).slice(0, Math.min(2, vocabItems.length));
  for (const item of listenItems) {
    const distractors = generateDistractors(item);
    const options = shuffleArray([
      { text: item.dutch, correct: true },
      ...distractors.map(d => ({ text: d.dutch, correct: false }))
    ]);
    exercises.push({
      type: 'listening',
      item,
      spokenText: item.spanish,
      options,
      correctAnswer: item.dutch
    });
  }

  // Phase 6: Multiple choice reverse (Spanish -> Dutch)
  const mcRevItems = shuffleArray([...vocabItems]).slice(0, Math.min(2, vocabItems.length));
  for (const item of mcRevItems) {
    const distractors = generateDistractors(item);
    const options = shuffleArray([
      { text: item.dutch, correct: true },
      ...distractors.map(d => ({ text: d.dutch, correct: false }))
    ]);
    exercises.push({
      type: 'multichoice',
      item,
      prompt: `Wat betekent "${item.spanish}"?`,
      options,
      correctAnswer: item.dutch
    });
  }

  return exercises;
}

/**
 * Generate review exercises from SRS due items
 */
export function generateReviewExercises(dueItems, maxCount = 20) {
  const items = dueItems.slice(0, maxCount);
  const exercises = [];

  for (const dueItem of items) {
    const vocabItem = VOCABULARY.find(v => v.id === dueItem.id);
    if (!vocabItem) continue;

    // Choose exercise type based on mastery level
    if (dueItem.repetitions <= 1) {
      // Low mastery: flashcard
      exercises.push({
        type: 'flashcard',
        item: vocabItem,
        prompt: vocabItem.dutch,
        answer: vocabItem.spanish,
        isReview: true
      });
    } else if (dueItem.repetitions <= 3) {
      // Medium mastery: multiple choice
      const distractors = generateDistractors(vocabItem);
      const options = shuffleArray([
        { text: vocabItem.spanish, correct: true },
        ...distractors.map(d => ({ text: d.spanish, correct: false }))
      ]);
      exercises.push({
        type: 'multichoice',
        item: vocabItem,
        prompt: `Hoe zeg je "${vocabItem.dutch}" in het Spaans?`,
        options,
        correctAnswer: vocabItem.spanish,
        isReview: true
      });
    } else {
      // High mastery: fill-in
      if (vocabItem.exampleSentence) {
        const sentence = vocabItem.exampleSentence.spanish;
        const blank = sentence.replace(
          new RegExp(escapeRegex(vocabItem.spanish), 'i'),
          '____'
        );
        if (blank !== sentence) {
          exercises.push({
            type: 'fillin',
            item: vocabItem,
            sentence: blank,
            translation: vocabItem.exampleSentence.dutch,
            correctAnswer: vocabItem.spanish,
            hint: `Het Spaanse woord voor "${vocabItem.dutch}"`,
            isReview: true
          });
        } else {
          // Fallback to multichoice
          const distractors = generateDistractors(vocabItem);
          const options = shuffleArray([
            { text: vocabItem.spanish, correct: true },
            ...distractors.map(d => ({ text: d.spanish, correct: false }))
          ]);
          exercises.push({
            type: 'multichoice',
            item: vocabItem,
            prompt: `Hoe zeg je "${vocabItem.dutch}" in het Spaans?`,
            options,
            correctAnswer: vocabItem.spanish,
            isReview: true
          });
        }
      } else {
        const distractors = generateDistractors(vocabItem);
        const options = shuffleArray([
          { text: vocabItem.spanish, correct: true },
          ...distractors.map(d => ({ text: d.spanish, correct: false }))
        ]);
        exercises.push({
          type: 'multichoice',
          item: vocabItem,
          prompt: `Hoe zeg je "${vocabItem.dutch}" in het Spaans?`,
          options,
          correctAnswer: vocabItem.spanish,
          isReview: true
        });
      }
    }
  }

  return shuffleArray(exercises);
}

// Helpers
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
