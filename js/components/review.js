// Spaced repetition review session
import { getDueItems, updateSRS, mapResultToQuality } from '../engine/spaced-repetition.js';
import { generateReviewExercises } from '../engine/exercise-generator.js';
import { awardXP } from '../engine/xp.js';
import { recordActivity } from '../engine/streak.js';
import { saveProgress } from '../storage.js';
import { KUDOS_CORRECT, KUDOS_INCORRECT } from '../data/achievements-data.js';
import { renderFlashcard } from './exercise-flashcard.js';
import { renderMultichoice } from './exercise-multichoice.js';
import { renderFillin } from './exercise-fillin.js';
import { showToast } from './toast.js';
import { renderHeader, updateHeaderXP } from './header.js';

export function startReview(progress, onComplete) {
  const dueItems = getDueItems(progress.vocabulary);

  if (dueItems.length === 0) {
    showToast('Geen woorden te herhalen!', 'success');
    onComplete();
    return;
  }

  const exercises = generateReviewExercises(dueItems, 20);

  if (exercises.length === 0) {
    showToast('Geen oefeningen beschikbaar.', 'error');
    onComplete();
    return;
  }

  const state = {
    exercises,
    currentIndex: 0,
    correctCount: 0,
    totalCount: exercises.length,
    xpEarned: 0
  };

  renderReviewExercise(state, progress, onComplete);
}

function renderReviewExercise(state, progress, onComplete) {
  const content = document.getElementById('app-content');
  const exercise = state.exercises[state.currentIndex];
  const progressPct = ((state.currentIndex) / state.totalCount) * 100;

  content.innerHTML = `
    <div class="lesson-progress">
      <button class="lesson-close" id="review-close" title="Herhaling stoppen">✕</button>
      <div class="lesson-progress-bar">
        <div class="lesson-progress-fill" style="width: ${progressPct}%; background: var(--secondary)"></div>
      </div>
      <div class="lesson-progress-text">🔄 ${state.currentIndex + 1}/${state.totalCount}</div>
    </div>
    <div style="text-align: center; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;">Herhalingssessie</div>
    <div id="exercise-area" class="exercise-container"></div>
  `;

  document.getElementById('review-close').addEventListener('click', () => {
    if (confirm('Weet je zeker dat je de herhaling wilt stoppen?')) {
      finishReview(state, progress, onComplete);
    }
  });

  const exerciseArea = document.getElementById('exercise-area');

  const handleComplete = (result) => {
    if (result.correct) {
      state.correctCount++;
      progress.stats.totalCorrectAnswers++;
      const kudos = KUDOS_CORRECT[Math.floor(Math.random() * KUDOS_CORRECT.length)];
      showToast(kudos, 'kudos');
    } else {
      const msg = KUDOS_INCORRECT[Math.floor(Math.random() * KUDOS_INCORRECT.length)];
      showToast(msg, 'error');
    }

    progress.stats.totalExercisesCompleted++;

    // Update SRS
    if (exercise.item && exercise.item.id && progress.vocabulary[exercise.item.id]) {
      const quality = result.quality || mapResultToQuality(exercise.type, result.correct, true);
      progress.vocabulary[exercise.item.id] = updateSRS(progress.vocabulary[exercise.item.id], quality);
    }

    saveProgress(progress);

    state.currentIndex++;
    if (state.currentIndex < state.totalCount) {
      setTimeout(() => {
        renderReviewExercise(state, progress, onComplete);
      }, 800);
    } else {
      finishReview(state, progress, onComplete);
    }
  };

  switch (exercise.type) {
    case 'flashcard':
      renderFlashcard(exerciseArea, exercise, handleComplete);
      break;
    case 'multichoice':
      renderMultichoice(exerciseArea, exercise, handleComplete);
      break;
    case 'fillin':
      renderFillin(exerciseArea, exercise, handleComplete);
      break;
    default:
      renderMultichoice(exerciseArea, exercise, handleComplete);
  }
}

function finishReview(state, progress, onComplete) {
  // Award review completion XP
  const xpResult = awardXP(progress, 'review_complete', progress.currentStreak);
  state.xpEarned = xpResult.xpGained;

  progress.stats.totalReviewSessions++;
  recordActivity(progress);
  saveProgress(progress);

  const content = document.getElementById('app-content');
  const score = state.totalCount > 0 ? Math.round((state.correctCount / state.totalCount) * 100) : 0;

  if (window.triggerConfetti) window.triggerConfetti();

  content.innerHTML = `
    <div class="lesson-summary">
      <div class="summary-icon">🔄</div>
      <div class="summary-title">Herhaling klaar!</div>
      <div class="summary-stats">
        <div class="summary-stat">
          <div class="summary-stat-value">${state.correctCount}/${state.totalCount}</div>
          <div class="summary-stat-label">Correct</div>
        </div>
        <div class="summary-stat">
          <div class="summary-stat-value">${score}%</div>
          <div class="summary-stat-label">Score</div>
        </div>
        <div class="summary-stat">
          <div class="summary-stat-value">+${state.xpEarned}</div>
          <div class="summary-stat-label">XP</div>
        </div>
      </div>
      <div class="summary-kudos">Goed bezig! Herhaling is de sleutel tot succes!</div>
      <button class="btn btn-primary btn-block" id="btn-review-done">Terug naar start</button>
    </div>
  `;

  document.getElementById('btn-review-done').addEventListener('click', onComplete);
  renderHeader(progress);
}
