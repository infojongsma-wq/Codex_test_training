// Achievements gallery and badge checking
import { ACHIEVEMENTS } from '../data/achievements-data.js';
import { getOverallProgress, isWeekCompleted, getWordsLearned } from '../engine/progress.js';
import { saveProgress } from '../storage.js';
import { showBadgePopup } from './toast.js';

export function renderAchievements(progress) {
  const content = document.getElementById('app-content');

  const categories = [
    { key: 'progress', title: 'Voortgang' },
    { key: 'streak', title: 'Streak' },
    { key: 'skill', title: 'Vaardigheid' },
    { key: 'topic', title: 'Thema\'s' },
    { key: 'special', title: 'Speciaal' }
  ];

  let html = '<h2 style="font-size: 1.2rem; margin-bottom: 16px;">Badges</h2>';

  // Stats overview
  html += `
    <div class="stats-row mb-16">
      <div class="stat-item">
        <div class="stat-value">${countEarned(progress)}</div>
        <div class="stat-label">Behaald</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${ACHIEVEMENTS.length}</div>
        <div class="stat-label">Totaal</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${progress.longestStreak}</div>
        <div class="stat-label">Langste streak</div>
      </div>
    </div>
  `;

  for (const cat of categories) {
    const badges = ACHIEVEMENTS.filter(a => a.category === cat.key);
    if (badges.length === 0) continue;

    html += `<div class="category-header">${cat.title}</div>`;
    html += '<div class="badge-grid">';

    for (const badge of badges) {
      const earned = progress.achievements[badge.id]?.earned;
      const earnedAt = progress.achievements[badge.id]?.earnedAt;

      html += `
        <div class="badge-item ${earned ? '' : 'locked'}" data-badge-id="${badge.id}">
          <div class="badge-icon">${badge.icon}</div>
          <div class="badge-name">${earned ? badge.name : '???'}</div>
          ${earned && earnedAt ? `<div class="badge-date">${formatDate(earnedAt)}</div>` : ''}
        </div>
      `;
    }

    html += '</div>';
  }

  content.innerHTML = html;

  // Click handlers for badge details
  content.querySelectorAll('.badge-item').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.badgeId;
      const badge = ACHIEVEMENTS.find(a => a.id === id);
      if (badge) showBadgeDetail(badge, progress);
    });
  });
}

function showBadgeDetail(badge, progress) {
  const overlay = document.getElementById('modal-overlay');
  const earned = progress.achievements[badge.id]?.earned;

  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal">
      <div style="text-align: center;">
        <div style="font-size: 3rem; margin-bottom: 8px;">${badge.icon}</div>
        <div class="modal-title">${badge.name}</div>
        <div class="modal-body">${badge.description}</div>
        ${earned
          ? `<div style="color: var(--correct); font-weight: 600;">Behaald op ${formatDate(progress.achievements[badge.id].earnedAt)}</div>`
          : `<div style="color: var(--text-muted);">Nog niet behaald</div><div style="font-size: 0.85rem; color: var(--text-light); margin-top: 4px;">${getHint(badge)}</div>`
        }
      </div>
      <div class="modal-actions mt-16">
        <button class="btn btn-primary btn-block" id="badge-detail-close">Sluiten</button>
      </div>
    </div>
  `;

  document.getElementById('badge-detail-close').addEventListener('click', () => {
    overlay.className = 'modal-overlay hidden';
  });
}

function getHint(badge) {
  const cond = badge.condition;
  switch (cond.type) {
    case 'lessons_completed': return `Rond ${cond.threshold} ${cond.threshold === 1 ? 'les' : 'lessen'} af`;
    case 'week_completed': return 'Rond alle lessen van een week af';
    case 'overall_progress': return `Bereik ${cond.threshold}% voortgang`;
    case 'streak': return `Haal een streak van ${cond.threshold} dagen`;
    case 'words_learned': return `Leer ${cond.threshold} woorden`;
    case 'perfect_lessons': return `Rond ${cond.threshold} lessen zonder fouten af`;
    case 'review_sessions': return `Voltooi ${cond.threshold} herhalingssessies`;
    case 'specific_week': return `Rond week ${cond.threshold} af`;
    case 'fast_lesson': return 'Rond een les af in minder dan 3 minuten';
    case 'time_of_day': return cond.threshold === 'early' ? 'Oefen vóór 8:00' : 'Oefen na 23:00';
    case 'lessons_today': return `Rond ${cond.threshold} lessen op één dag af`;
    case 'comeback': return 'Kom terug na een pauze van 3+ dagen';
    default: return '';
  }
}

/**
 * Check all achievement conditions and award any newly earned badges
 */
export function checkAchievements(progress) {
  const newBadges = [];

  for (const badge of ACHIEVEMENTS) {
    if (progress.achievements[badge.id]?.earned) continue;

    let earned = false;
    const cond = badge.condition;

    switch (cond.type) {
      case 'lessons_completed':
        earned = progress.stats.totalLessonsCompleted >= cond.threshold;
        break;
      case 'week_completed':
        earned = countWeeksCompleted(progress) >= cond.threshold;
        break;
      case 'overall_progress':
        earned = getOverallProgress(progress).percentage >= cond.threshold;
        break;
      case 'streak':
        earned = progress.currentStreak >= cond.threshold || progress.longestStreak >= cond.threshold;
        break;
      case 'words_learned':
        earned = getWordsLearned(progress) >= cond.threshold;
        break;
      case 'perfect_lessons':
        earned = progress.stats.perfectLessons >= cond.threshold;
        break;
      case 'review_sessions':
        earned = progress.stats.totalReviewSessions >= cond.threshold;
        break;
      case 'specific_week':
        earned = isWeekCompleted(progress, cond.threshold);
        break;
      case 'time_of_day': {
        const hour = new Date().getHours();
        if (cond.threshold === 'early') earned = hour < 8;
        else if (cond.threshold === 'late') earned = hour >= 23;
        break;
      }
      case 'lessons_today':
        earned = countLessonsToday(progress) >= cond.threshold;
        break;
    }

    if (earned) {
      progress.achievements[badge.id] = {
        earned: true,
        earnedAt: new Date().toISOString()
      };
      newBadges.push(badge);
    }
  }

  if (newBadges.length > 0) {
    saveProgress(progress);
    // Show the first new badge (queue others)
    setTimeout(() => showBadgePopup(newBadges[0]), 500);
  }

  return newBadges;
}

function countEarned(progress) {
  let count = 0;
  for (const data of Object.values(progress.achievements)) {
    if (data.earned) count++;
  }
  return count;
}

function countWeeksCompleted(progress) {
  let count = 0;
  for (let i = 1; i <= 30; i++) {
    if (isWeekCompleted(progress, i)) count++;
  }
  return count;
}

function countLessonsToday(progress) {
  const today = new Date().toISOString().split('T')[0];
  let count = 0;
  for (const data of Object.values(progress.lessonsCompleted)) {
    if (data.completedAt && data.completedAt.startsWith(today)) count++;
  }
  return count;
}

function formatDate(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  return d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });
}
