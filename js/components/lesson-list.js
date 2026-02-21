// Lesson list screen - shows all weeks and lessons
import { CURRICULUM } from '../data/curriculum.js';
import { getWeekProgress, isWeekUnlocked, isLessonCompleted } from '../engine/progress.js';

export function renderLessonList(progress, onStartLesson) {
  const content = document.getElementById('app-content');

  let html = '<h2 style="font-size: 1.2rem; margin-bottom: 16px;">Lessen</h2>';

  for (const week of CURRICULUM) {
    const unlocked = isWeekUnlocked(progress, week.id);
    const wp = getWeekProgress(progress, week.id);
    const isCurrentWeek = week.id === progress.currentWeek;
    const hasContent = week.lessons.some(l => l.vocabularyIds && l.vocabularyIds.length > 0);

    html += `
      <div class="card week-card ${unlocked ? '' : 'locked'} ${isCurrentWeek ? 'expanded' : ''}" data-week="${week.id}">
        <div class="week-header">
          <div class="week-number ${wp.percentage === 100 ? 'completed' : ''}">${wp.percentage === 100 ? '✓' : week.id}</div>
          <div class="week-info">
            <div class="week-title">${week.title}</div>
            <div class="week-subtitle">${week.subtitle}${!hasContent && week.id > 4 ? ' (binnenkort)' : ''}</div>
          </div>
          ${!unlocked ? '<div class="week-lock">🔒</div>' : ''}
          ${unlocked && wp.percentage > 0 && wp.percentage < 100 ? `<div style="font-size:0.75rem; color:var(--text-muted)">${wp.percentage}%</div>` : ''}
        </div>
        <div class="week-lessons">
          ${week.lessons.map(lesson => {
            const completed = isLessonCompleted(progress, week.id, lesson.id);
            const isNext = week.id === progress.currentWeek && lesson.id === progress.currentLesson && !completed;
            return `
              <div class="lesson-item ${unlocked && hasContent ? '' : 'locked'}" data-week="${week.id}" data-lesson="${lesson.id}">
                <div class="lesson-check ${completed ? 'done' : ''}">${completed ? '✓' : lesson.id}</div>
                <div class="lesson-info">
                  <div class="lesson-title">${lesson.title} ${isNext ? '← volgende' : ''}</div>
                  <div class="lesson-meta">${lesson.estimatedMinutes} min</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  content.innerHTML = html;

  // Week card expand/collapse
  content.querySelectorAll('.week-card').forEach(card => {
    card.querySelector('.week-header').addEventListener('click', () => {
      const wasExpanded = card.classList.contains('expanded');
      // Collapse all
      content.querySelectorAll('.week-card').forEach(c => c.classList.remove('expanded'));
      // Toggle this one
      if (!wasExpanded) card.classList.add('expanded');
    });
  });

  // Lesson click
  content.querySelectorAll('.lesson-item:not(.locked)').forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const weekId = parseInt(item.dataset.week);
      const lessonId = parseInt(item.dataset.lesson);
      if (isWeekUnlocked(progress, weekId)) {
        onStartLesson(weekId, lessonId);
      }
    });
  });
}
