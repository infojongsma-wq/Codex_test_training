// XP calculation and level management

export const LEVELS = [
  { level: 1, title: 'Nieuweling', xpRequired: 0 },
  { level: 2, title: 'Leerling', xpRequired: 300 },
  { level: 3, title: 'Hulpkelner', xpRequired: 800 },
  { level: 4, title: 'Kelner', xpRequired: 1500 },
  { level: 5, title: 'Ervaren Kelner', xpRequired: 2500 },
  { level: 6, title: 'Barkeeper', xpRequired: 4000 },
  { level: 7, title: 'Sommelier', xpRequired: 6000 },
  { level: 8, title: 'Sous-chef', xpRequired: 8500 },
  { level: 9, title: 'Chef-kok', xpRequired: 12000 },
  { level: 10, title: 'Maître', xpRequired: 16000 },
  { level: 11, title: 'Restaurantmanager', xpRequired: 21000 },
  { level: 12, title: 'Meesterkok', xpRequired: 27000 }
];

export const XP_REWARDS = {
  flashcard_correct: 5,
  multichoice_correct: 10,
  fillin_correct: 15,
  matching_correct: 15,
  listening_correct: 15,
  dialogue_correct: 20,
  lesson_complete: 50,
  perfect_lesson: 30,
  week_complete: 200,
  review_complete: 40
};

export function calculateLevel(totalXP) {
  let level = LEVELS[0];
  for (const l of LEVELS) {
    if (totalXP >= l.xpRequired) {
      level = l;
    } else {
      break;
    }
  }
  return level;
}

export function getNextLevel(currentLevel) {
  const idx = LEVELS.findIndex(l => l.level === currentLevel);
  if (idx < LEVELS.length - 1) {
    return LEVELS[idx + 1];
  }
  return null;
}

export function getLevelProgress(totalXP) {
  const current = calculateLevel(totalXP);
  const next = getNextLevel(current.level);
  if (!next) return { current, next: null, progress: 1 };
  const xpInLevel = totalXP - current.xpRequired;
  const xpNeeded = next.xpRequired - current.xpRequired;
  return {
    current,
    next,
    progress: Math.min(1, xpInLevel / xpNeeded)
  };
}

export function awardXP(progress, type, streakLength) {
  const base = XP_REWARDS[type] || 0;
  progress.totalXP += base;

  // Streak bonus on lesson complete
  if (type === 'lesson_complete' && streakLength > 0) {
    const streakBonus = Math.min(100, 10 * streakLength);
    progress.totalXP += streakBonus;
  }

  // Update level
  const levelInfo = calculateLevel(progress.totalXP);
  const oldLevel = progress.currentLevel;
  progress.currentLevel = levelInfo.level;

  return {
    xpGained: base,
    newTotal: progress.totalXP,
    leveledUp: levelInfo.level > oldLevel,
    newLevel: levelInfo
  };
}
