// Lesson and week completion tracking
import { CURRICULUM } from '../data/curriculum.js';

export function isLessonCompleted(progress, weekId, lessonId) {
  const key = `${weekId}:${lessonId}`;
  return !!progress.lessonsCompleted[key];
}

export function getLessonResult(progress, weekId, lessonId) {
  const key = `${weekId}:${lessonId}`;
  return progress.lessonsCompleted[key] || null;
}

export function completeLesson(progress, weekId, lessonId, score, isPerfect) {
  const key = `${weekId}:${lessonId}`;
  progress.lessonsCompleted[key] = {
    completedAt: new Date().toISOString(),
    score,
    perfectScore: isPerfect
  };

  progress.stats.totalLessonsCompleted += 1;
  if (isPerfect) {
    progress.stats.perfectLessons += 1;
  }

  // Check if we should advance currentWeek/currentLesson
  advanceCurrent(progress);
}

function advanceCurrent(progress) {
  const week = CURRICULUM.find(w => w.id === progress.currentWeek);
  if (!week) return;

  // Check if current lesson is done - advance to next
  const currentKey = `${progress.currentWeek}:${progress.currentLesson}`;
  if (progress.lessonsCompleted[currentKey]) {
    if (progress.currentLesson < week.lessons.length) {
      progress.currentLesson += 1;
    } else {
      // Week complete, move to next week
      const nextWeek = CURRICULUM.find(w => w.id === progress.currentWeek + 1);
      if (nextWeek) {
        progress.currentWeek += 1;
        progress.currentLesson = 1;
      }
    }
  }
}

export function isWeekCompleted(progress, weekId) {
  const week = CURRICULUM.find(w => w.id === weekId);
  if (!week) return false;

  return week.lessons.every(lesson => {
    const key = `${weekId}:${lesson.id}`;
    return !!progress.lessonsCompleted[key];
  });
}

export function isWeekUnlocked(progress, weekId) {
  if (weekId === 1) return true;
  // A week is unlocked if the previous week is completed
  return isWeekCompleted(progress, weekId - 1);
}

export function getWeekProgress(progress, weekId) {
  const week = CURRICULUM.find(w => w.id === weekId);
  if (!week) return { completed: 0, total: 0, percentage: 0 };

  const total = week.lessons.length;
  let completed = 0;

  for (const lesson of week.lessons) {
    if (isLessonCompleted(progress, weekId, lesson.id)) {
      completed++;
    }
  }

  return {
    completed,
    total,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0
  };
}

export function getOverallProgress(progress) {
  let totalLessons = 0;
  let completedLessons = 0;

  for (const week of CURRICULUM) {
    for (const lesson of week.lessons) {
      totalLessons++;
      if (isLessonCompleted(progress, week.id, lesson.id)) {
        completedLessons++;
      }
    }
  }

  return {
    completed: completedLessons,
    total: totalLessons,
    percentage: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0
  };
}

export function getWordsLearned(progress) {
  let count = 0;
  for (const entry of Object.values(progress.vocabulary)) {
    if (entry.repetitions >= 2) {
      count++;
    }
  }
  return count;
}
