// Streak tracking logic

function getToday() {
  const now = new Date();
  // Day boundary at 04:00 local time
  if (now.getHours() < 4) {
    now.setDate(now.getDate() - 1);
  }
  return now.toISOString().split('T')[0];
}

function getYesterday() {
  const today = new Date();
  if (today.getHours() < 4) {
    today.setDate(today.getDate() - 1);
  }
  today.setDate(today.getDate() - 1);
  return today.toISOString().split('T')[0];
}

export function checkAndUpdateStreak(progress) {
  const today = getToday();
  const yesterday = getYesterday();
  const lastActive = progress.lastActivityDate;

  if (!lastActive) {
    // First time ever
    return;
  }

  if (lastActive === today) {
    // Already active today, nothing to do
    return;
  }

  if (lastActive === yesterday) {
    // Streak continues naturally when they do an activity
    return;
  }

  // Missed at least one day
  if (progress.streakFreezeAvailable) {
    // Use freeze
    progress.streakFreezeAvailable = false;
    // Streak survives
  } else {
    // Streak broken
    progress.currentStreak = 0;
  }
}

export function recordActivity(progress) {
  const today = getToday();

  if (progress.lastActivityDate === today) {
    // Already recorded today
    return false;
  }

  const yesterday = getYesterday();

  if (progress.lastActivityDate === yesterday || progress.lastActivityDate === null) {
    progress.currentStreak += 1;
  } else if (progress.lastActivityDate !== today) {
    // Gap, but streak may have been saved by freeze in checkAndUpdateStreak
    if (progress.currentStreak === 0) {
      progress.currentStreak = 1;
    } else {
      progress.currentStreak += 1;
    }
  }

  progress.lastActivityDate = today;

  if (progress.currentStreak > progress.longestStreak) {
    progress.longestStreak = progress.currentStreak;
  }

  // Award streak freeze every 7 days
  if (progress.currentStreak > 0 && progress.currentStreak % 7 === 0) {
    progress.streakFreezeAvailable = true;
  }

  return true; // new day activity
}

export function getStreakInfo(progress) {
  return {
    current: progress.currentStreak,
    longest: progress.longestStreak,
    hasFreezeAvailable: progress.streakFreezeAvailable,
    isActiveToday: progress.lastActivityDate === getToday()
  };
}
