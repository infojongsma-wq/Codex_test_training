// Dashboard / Home screen component
import { CURRICULUM, getWeek } from '../data/curriculum.js';
import { getWeekProgress, getOverallProgress, isWeekUnlocked, getWordsLearned } from '../engine/progress.js';
import { getStreakInfo } from '../engine/streak.js';
import { getDueCount } from '../engine/spaced-repetition.js';
import { calculateLevel } from '../engine/xp.js';
import { ACHIEVEMENTS } from '../data/achievements-data.js';

export function renderDashboard(progress, onStartLesson, onStartReview, onNavigate) {
  const content = document.getElementById('app-content');
  const streak = getStreakInfo(progress);
  const overall = getOverallProgress(progress);
  const dueCount = getDueCount(progress.vocabulary);
  const wordsLearned = getWordsLearned(progress);
  const greeting = getGreeting(progress.userName);

  const currentWeek = getWeek(progress.currentWeek);
  const weekProgress = getWeekProgress(progress, progress.currentWeek);

  let html = `
    <div class="dashboard-greeting">${greeting}</div>
    <div class="dashboard-streak-display">
      <span class="streak-flame ${streak.current > 0 ? 'active' : ''}">🔥</span>
      ${streak.current > 0
        ? `Streak: ${streak.current} ${streak.current === 1 ? 'dag' : 'dagen'}!`
        : 'Begin vandaag je streak!'}
      ${streak.hasFreezeAvailable ? ' ❄️' : ''}
    </div>
  `;

  // Current module card
  if (currentWeek) {
    html += `
      <div class="card module-card">
        <div class="module-card-header">
          <div>
            <div class="card-title">Week ${currentWeek.id}: ${currentWeek.title}</div>
            <div class="card-subtitle">${currentWeek.subtitle}</div>
          </div>
          <div class="module-icon">${currentWeek.icon}</div>
        </div>
        <div class="module-progress">
          <div class="module-progress-bar">
            <div class="module-progress-fill" style="width: ${weekProgress.percentage}%"></div>
          </div>
          <div class="module-progress-text">${weekProgress.completed}/${weekProgress.total} lessen</div>
        </div>
        <button class="btn btn-primary btn-block" id="btn-start-lesson">
          ${weekProgress.completed === 0 ? '▶ Eerste les starten' : '▶ Ga verder'}
        </button>
      </div>
    `;
  }

  // Review card
  if (dueCount > 0) {
    html += `
      <div class="card review-card">
        <div>
          <div class="card-title">🔄 Herhaling nodig</div>
          <div class="card-subtitle">${dueCount} ${dueCount === 1 ? 'woord' : 'woorden'} te herhalen</div>
        </div>
        <button class="btn btn-secondary btn-sm" id="btn-start-review">Herhalen</button>
      </div>
    `;
  }

  // Today's stats
  html += `
    <div class="stats-row mt-16">
      <div class="stat-item">
        <div class="stat-value">${overall.completed}</div>
        <div class="stat-label">Lessen</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${wordsLearned}</div>
        <div class="stat-label">Woorden</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${progress.totalXP}</div>
        <div class="stat-label">XP</div>
      </div>
    </div>
  `;

  // Recent achievement
  const recentBadge = getRecentBadge(progress);
  if (recentBadge) {
    html += `
      <div class="card mt-16" style="text-align: center; border-left: 4px solid var(--accent);">
        <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">Laatst behaald</div>
        <div style="font-size: 2rem;">${recentBadge.icon}</div>
        <div style="font-weight: 600;">${recentBadge.name}</div>
      </div>
    `;
  }

  // Motivational message based on progress
  html += `
    <div class="card mt-16" style="text-align: center; background: linear-gradient(135deg, var(--bg), var(--surface));">
      <div style="font-size: 0.9rem; color: var(--text-light);">${getMotivation(overall.percentage, streak.current)}</div>
    </div>
  `;

  content.innerHTML = html;

  // Event listeners
  const startBtn = document.getElementById('btn-start-lesson');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      onStartLesson(progress.currentWeek, progress.currentLesson);
    });
  }

  const reviewBtn = document.getElementById('btn-start-review');
  if (reviewBtn) {
    reviewBtn.addEventListener('click', onStartReview);
  }
}

function getGreeting(name) {
  const hour = new Date().getHours();
  let timeGreeting;
  if (hour < 6) timeGreeting = 'Goedenacht';
  else if (hour < 12) timeGreeting = 'Goedemorgen';
  else if (hour < 18) timeGreeting = 'Goedemiddag';
  else timeGreeting = 'Goedenavond';

  return `${timeGreeting}, ${name || 'Student'}!`;
}

function getRecentBadge(progress) {
  let recent = null;
  let recentDate = null;

  for (const [id, data] of Object.entries(progress.achievements)) {
    if (data.earned && data.earnedAt) {
      if (!recentDate || data.earnedAt > recentDate) {
        recentDate = data.earnedAt;
        const badge = ACHIEVEMENTS.find(a => a.id === id);
        if (badge) recent = badge;
      }
    }
  }
  return recent;
}

function getMotivation(progressPct, streakDays) {
  if (progressPct === 0) return '🇪🇸 Welkom! Begin je reis naar vloeiend horeca-Spaans!';
  if (streakDays >= 30) return `🔥 ${streakDays} dagen streak! Je bent niet te stoppen!`;
  if (streakDays >= 7) return `💪 Al ${streakDays} dagen op rij! Geweldige discipline!`;
  if (progressPct >= 75) return '🌟 Je bent bijna klaar voor je stage! Wat een prestatie!';
  if (progressPct >= 50) return '⭐ Halverwege! Je Spaans wordt echt goed!';
  if (progressPct >= 25) return '📚 Goed op weg! Je leert elke dag nieuwe woorden!';
  return '🚀 Elke les brengt je dichter bij je stage in Spanje!';
}
