// localStorage abstraction for HorecaSpaans
const STORAGE_KEY = 'horecaspaans_progress';
const SCHEMA_VERSION = 1;

function createDefaultProgress() {
  return {
    version: SCHEMA_VERSION,
    userName: '',
    createdAt: new Date().toISOString(),
    totalXP: 0,
    currentLevel: 1,
    currentWeek: 1,
    currentLesson: 1,
    currentStreak: 0,
    longestStreak: 0,
    lastActivityDate: null,
    streakFreezeAvailable: false,
    lessonsCompleted: {},
    vocabulary: {},
    achievements: {},
    stats: {
      totalLessonsCompleted: 0,
      totalReviewSessions: 0,
      totalExercisesCompleted: 0,
      totalCorrectAnswers: 0,
      totalWordsLearned: 0,
      perfectLessons: 0
    },
    settings: {
      soundEnabled: true,
      speechEnabled: true
    }
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data.version !== SCHEMA_VERSION) {
      return migrateData(data);
    }
    return data;
  } catch (e) {
    console.error('Failed to load progress:', e);
    return null;
  }
}

export function saveProgress(data) {
  try {
    data.version = SCHEMA_VERSION;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
}

export function initProgress(userName) {
  const data = createDefaultProgress();
  data.userName = userName || 'Student';
  saveProgress(data);
  return data;
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

export function hasExistingProgress() {
  return localStorage.getItem(STORAGE_KEY) !== null;
}

function migrateData(data) {
  // Future migrations can be added here
  data.version = SCHEMA_VERSION;
  saveProgress(data);
  return data;
}
