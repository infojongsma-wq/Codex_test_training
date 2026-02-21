// Lesson runner - orchestrates exercise sequence, tracks score, awards XP
import { generateExercises } from '../engine/exercise-generator.js';
import { awardXP, XP_REWARDS } from '../engine/xp.js';
import { updateSRS, mapResultToQuality, createSRSEntry } from '../engine/spaced-repetition.js';
import { completeLesson } from '../engine/progress.js';
import { recordActivity } from '../engine/streak.js';
import { saveProgress } from '../storage.js';
import { getLesson, CURRICULUM } from '../data/curriculum.js';
import { KUDOS_CORRECT, KUDOS_INCORRECT, KUDOS_LESSON_COMPLETE } from '../data/achievements-data.js';
import { renderFlashcard } from './exercise-flashcard.js';
import { renderMultichoice } from './exercise-multichoice.js';
import { renderFillin } from './exercise-fillin.js';
import { renderMatching } from './exercise-matching.js';
import { renderListening } from './exercise-listening.js';
import { renderDialogue } from './exercise-dialogue.js';
import { showToast } from './toast.js';
import { renderHeader, updateHeaderXP, updateHeaderProgress } from './header.js';

export function startLesson(progress, weekId, lessonId, onComplete) {
  const lessonData = getLesson(weekId, lessonId);
  if (!lessonData) {
    console.error('Lesson not found:', weekId, lessonId);
    onComplete();
    return;
  }

  const exercises = generateExercises(lessonData, weekId);
  if (exercises.length === 0) {
    showToast('Deze les heeft nog geen oefeningen.', 'error');
    onComplete();
    return;
  }

  const state = {
    exercises,
    currentIndex: 0,
    correctCount: 0,
    totalCount: exercises.length,
    xpEarned: 0,
    startTime: Date.now(),
    mistakes: 0
  };

  // Initialize SRS for new vocabulary
  if (lessonData.vocabularyIds) {
    for (const vocabId of lessonData.vocabularyIds) {
      if (!progress.vocabulary[vocabId]) {
        progress.vocabulary[vocabId] = createSRSEntry();
      }
    }
  }

  renderExercise(state, progress, weekId, lessonId, onComplete);
}

function renderExercise(state, progress, weekId, lessonId, onComplete) {
  const content = document.getElementById('app-content');
  const exercise = state.exercises[state.currentIndex];

  // Render lesson progress
  const progressPct = ((state.currentIndex) / state.totalCount) * 100;

  let html = `
    <div class="lesson-progress">
      <button class="lesson-close" id="lesson-close" title="Les verlaten">✕</button>
      <div class="lesson-progress-bar">
        <div class="lesson-progress-fill" style="width: ${progressPct}%"></div>
      </div>
      <div class="lesson-progress-text">${state.currentIndex + 1}/${state.totalCount}</div>
    </div>
    <div id="exercise-area" class="exercise-container"></div>
  `;

  content.innerHTML = html;

  // Close button
  document.getElementById('lesson-close').addEventListener('click', () => {
    if (confirm('Weet je zeker dat je de les wilt verlaten? Je voortgang in deze les gaat verloren.')) {
      onComplete();
    }
  });

  const exerciseArea = document.getElementById('exercise-area');

  const handleExerciseComplete = (result) => {
    // Update stats
    if (result.correct) {
      state.correctCount++;
      progress.stats.totalCorrectAnswers++;

      // Show kudos
      const kudos = KUDOS_CORRECT[Math.floor(Math.random() * KUDOS_CORRECT.length)];
      showToast(kudos, 'kudos');

      // Award XP based on exercise type
      const xpType = getXPType(exercise.type);
      const xpResult = awardXP(progress, xpType, progress.currentStreak);
      state.xpEarned += xpResult.xpGained;
      updateHeaderXP(progress);
    } else {
      state.mistakes++;
      const msg = KUDOS_INCORRECT[Math.floor(Math.random() * KUDOS_INCORRECT.length)];
      showToast(msg, 'error');
    }

    progress.stats.totalExercisesCompleted++;

    // Update SRS for the vocabulary item
    if (exercise.item && exercise.item.id) {
      const quality = result.quality || mapResultToQuality(exercise.type, result.correct, true);
      if (progress.vocabulary[exercise.item.id]) {
        progress.vocabulary[exercise.item.id] = updateSRS(progress.vocabulary[exercise.item.id], quality);
      }
    }

    // Save after each exercise
    saveProgress(progress);

    // Advance to next exercise
    state.currentIndex++;

    if (state.currentIndex < state.totalCount) {
      // Short delay before next exercise
      setTimeout(() => {
        renderExercise(state, progress, weekId, lessonId, onComplete);
      }, 800);
    } else {
      // Lesson complete!
      finishLesson(state, progress, weekId, lessonId, onComplete);
    }
  };

  // Render the appropriate exercise type
  switch (exercise.type) {
    case 'flashcard':
      renderFlashcard(exerciseArea, exercise, handleExerciseComplete);
      break;
    case 'multichoice':
      renderMultichoice(exerciseArea, exercise, handleExerciseComplete);
      break;
    case 'fillin':
      renderFillin(exerciseArea, exercise, handleExerciseComplete);
      break;
    case 'matching':
      renderMatching(exerciseArea, exercise, handleExerciseComplete);
      break;
    case 'listening':
      renderListening(exerciseArea, exercise, handleExerciseComplete);
      break;
    case 'dialogue':
      renderDialogue(exerciseArea, exercise, handleExerciseComplete);
      break;
    default:
      renderMultichoice(exerciseArea, exercise, handleExerciseComplete);
  }
}

function finishLesson(state, progress, weekId, lessonId, onComplete) {
  const elapsed = Math.round((Date.now() - state.startTime) / 1000);
  const score = Math.round((state.correctCount / state.totalCount) * 100);
  const isPerfect = state.mistakes === 0;

  // Award lesson completion XP
  const lessonXP = awardXP(progress, 'lesson_complete', progress.currentStreak);
  state.xpEarned += lessonXP.xpGained;

  if (isPerfect) {
    const perfectXP = awardXP(progress, 'perfect_lesson', progress.currentStreak);
    state.xpEarned += perfectXP.xpGained;
  }

  // Record lesson completion
  completeLesson(progress, weekId, lessonId, score, isPerfect);

  // Record daily activity for streak
  recordActivity(progress);

  // Update words learned count
  progress.stats.totalWordsLearned = countWordsLearned(progress);

  // Check for week completion bonus
  const weekComplete = checkWeekComplete(progress, weekId);
  if (weekComplete) {
    const weekXP = awardXP(progress, 'week_complete', progress.currentStreak);
    state.xpEarned += weekXP.xpGained;
  }

  // Save everything
  saveProgress(progress);

  // Show lesson summary with confetti
  showLessonSummary(state, progress, score, isPerfect, elapsed, weekComplete, onComplete);
}

function showLessonSummary(state, progress, score, isPerfect, elapsed, weekComplete, onComplete) {
  const content = document.getElementById('app-content');
  const kudos = KUDOS_LESSON_COMPLETE[Math.floor(Math.random() * KUDOS_LESSON_COMPLETE.length)];

  // Trigger confetti
  if (window.triggerConfetti) {
    window.triggerConfetti();
  }

  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  const timeStr = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

  content.innerHTML = `
    <div class="lesson-summary">
      <div class="summary-icon">${isPerfect ? '🌟' : '🎉'}</div>
      <div class="summary-title">${isPerfect ? 'Perfecte les!' : 'Les afgerond!'}</div>
      <div class="summary-stats">
        <div class="summary-stat">
          <div class="summary-stat-value">${score}%</div>
          <div class="summary-stat-label">Score</div>
        </div>
        <div class="summary-stat">
          <div class="summary-stat-value">+${state.xpEarned}</div>
          <div class="summary-stat-label">XP</div>
        </div>
        <div class="summary-stat">
          <div class="summary-stat-value">${timeStr}</div>
          <div class="summary-stat-label">Tijd</div>
        </div>
      </div>
      <div class="summary-kudos">${kudos}</div>
      ${weekComplete ? '<div class="card" style="text-align:center; margin-bottom:16px;"><div style="font-size:2rem;">🏆</div><div style="font-weight:700;">Week voltooid!</div><div style="color:var(--text-light);">+200 bonus XP!</div></div>' : ''}
      <button class="btn btn-primary btn-block" id="btn-continue">
        Doorgaan
      </button>
      <button class="btn btn-outline btn-block mt-8" id="btn-next-lesson">
        Volgende les starten
      </button>
    </div>
  `;

  document.getElementById('btn-continue').addEventListener('click', onComplete);
  document.getElementById('btn-next-lesson').addEventListener('click', () => {
    onComplete('next');
  });

  // Update header
  renderHeader(progress);
}

function getXPType(exerciseType) {
  switch (exerciseType) {
    case 'flashcard': return 'flashcard_correct';
    case 'multichoice': return 'multichoice_correct';
    case 'fillin': return 'fillin_correct';
    case 'matching': return 'matching_correct';
    case 'listening': return 'listening_correct';
    case 'dialogue': return 'dialogue_correct';
    default: return 'multichoice_correct';
  }
}

function countWordsLearned(progress) {
  let count = 0;
  for (const entry of Object.values(progress.vocabulary)) {
    if (entry.repetitions >= 2) count++;
  }
  return count;
}

function checkWeekComplete(progress, weekId) {
  const week = CURRICULUM.find(w => w.id === weekId);
  if (!week) return false;
  return week.lessons.every(l => {
    const key = `${weekId}:${l.id}`;
    return !!progress.lessonsCompleted[key];
  });
}
