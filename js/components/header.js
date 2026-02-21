// Header component: progress bar, streak, XP, level
import { calculateLevel, getLevelProgress } from '../engine/xp.js';
import { getOverallProgress } from '../engine/progress.js';
import { getStreakInfo } from '../engine/streak.js';

export function renderHeader(progress) {
  const header = document.getElementById('app-header');
  const level = calculateLevel(progress.totalXP);
  const overall = getOverallProgress(progress);
  const streak = getStreakInfo(progress);

  header.innerHTML = `
    <div class="header-top">
      <div class="header-logo">HorecaSpaans</div>
      <div class="header-stats">
        <div class="header-streak" title="Streak: ${streak.current} dagen">
          <span class="streak-flame ${streak.current > 0 ? 'active' : ''}">🔥</span>
          <span>${streak.current}</span>
        </div>
        <div class="header-xp" title="Totaal XP: ${progress.totalXP}">
          <span>⭐</span>
          <span>${formatXP(progress.totalXP)}</span>
        </div>
        <div class="header-level" title="Level ${level.level}: ${level.title}">
          ${level.title}
        </div>
      </div>
    </div>
    <div class="progress-bar-container" title="Totale voortgang: ${overall.percentage}%">
      <div class="progress-bar-fill" style="width: ${overall.percentage}%"></div>
    </div>
    <div class="progress-bar-label">${overall.percentage}% voltooid</div>
  `;
}

function formatXP(xp) {
  if (xp >= 1000) {
    return (xp / 1000).toFixed(1).replace('.0', '') + 'k';
  }
  return xp.toString();
}

export function updateHeaderXP(progress) {
  const xpEl = document.querySelector('.header-xp span:last-child');
  if (xpEl) xpEl.textContent = formatXP(progress.totalXP);

  const level = calculateLevel(progress.totalXP);
  const levelEl = document.querySelector('.header-level');
  if (levelEl) levelEl.textContent = level.title;
}

export function updateHeaderStreak(progress) {
  const streak = getStreakInfo(progress);
  const streakEl = document.querySelector('.header-streak span:last-child');
  if (streakEl) streakEl.textContent = streak.current;
}

export function updateHeaderProgress(progress) {
  const overall = getOverallProgress(progress);
  const fill = document.querySelector('.progress-bar-fill');
  const label = document.querySelector('.progress-bar-label');
  if (fill) fill.style.width = overall.percentage + '%';
  if (label) label.textContent = overall.percentage + '% voltooid';
}
