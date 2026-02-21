// HorecaSpaans - Main Application Controller
import { Router } from './router.js';
import { loadProgress, saveProgress, initProgress, hasExistingProgress } from './storage.js';
import { checkAndUpdateStreak } from './engine/streak.js';
import { renderHeader } from './components/header.js';
import { renderDashboard } from './components/dashboard.js';
import { renderLessonList } from './components/lesson-list.js';
import { startLesson } from './components/lesson.js';
import { startReview } from './components/review.js';
import { renderAchievements, checkAchievements } from './components/achievements.js';
import { renderSettings } from './components/settings.js';
import { getDueCount } from './engine/spaced-repetition.js';
import { CURRICULUM } from './data/curriculum.js';
import { ACHIEVEMENTS } from './data/achievements-data.js';

// Module loaded successfully - remove loading screen immediately
// This runs as soon as ALL imports resolve, proving the module system works
const _loading = document.getElementById('app-loading');
if (_loading) _loading.remove();

class App {
  constructor() {
    this.router = new Router();
    this.progress = null;

    // Cache data for components that need synchronous access
    window._curriculumCache = { CURRICULUM };
    window._achievementsCache = { ACHIEVEMENTS };
  }

  init() {
    try {
      // Check for existing progress
      if (hasExistingProgress()) {
        this.progress = loadProgress();
        if (this.progress) {
          checkAndUpdateStreak(this.progress);
          saveProgress(this.progress);
          this.setupApp();
        } else {
          // Corrupted data, start fresh
          this.showOnboarding();
        }
      } else {
        this.showOnboarding();
      }
    } catch (e) {
      console.error('App init error:', e);
      this.showOnboarding();
    }
  }

  showOnboarding() {
    // Hide header and nav
    document.getElementById('app-header').innerHTML = '';
    document.getElementById('app-nav').innerHTML = '';

    const content = document.getElementById('app-content');
    content.innerHTML = `
      <div class="onboarding">
        <div style="font-size: 3rem; margin-bottom: 16px;">🇪🇸</div>
        <div class="onboarding-title">HorecaSpaans</div>
        <div class="onboarding-subtitle">Leer Spaans voor de horeca in maar 6 minuten per dag!</div>
        <input type="text" class="onboarding-input" id="name-input" placeholder="Hoe heet je?" maxlength="30" autofocus>
        <button class="btn btn-primary btn-lg" id="btn-start" disabled>
          Aan de slag!
        </button>
        <div style="margin-top: 24px; font-size: 0.8rem; color: var(--text-muted);">
          30 weken horeca-Spaans<br>
          Begroetingen · Menu · Bestellingen · Klachten · en meer
        </div>
      </div>
    `;

    const input = document.getElementById('name-input');
    const btn = document.getElementById('btn-start');

    input.addEventListener('input', () => {
      btn.disabled = !input.value.trim();
    });

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        this.startWithName(input.value.trim());
      }
    });

    btn.addEventListener('click', () => {
      if (input.value.trim()) {
        this.startWithName(input.value.trim());
      }
    });
  }

  startWithName(name) {
    this.progress = initProgress(name);
    this.setupApp();
    // Navigate to dashboard
    this.router.navigate('dashboard');
  }

  setupApp() {
    // Setup confetti
    this.setupConfetti();

    // Render header
    renderHeader(this.progress);

    // Setup navigation
    this.renderNav();

    // Setup routes
    this.router.addRoute('dashboard', () => this.showDashboard());
    this.router.addRoute('lessen', () => this.showLessons());
    this.router.addRoute('herhaling', () => this.showReview());
    this.router.addRoute('badges', () => this.showBadges());
    this.router.addRoute('instellingen', () => this.showSettings());
    this.router.addRoute('lesson', (weekId, lessonId) => this.playLesson(parseInt(weekId), parseInt(lessonId)));

    // Handle initial route
    this.router.handleRoute();

    // Check achievements on load
    checkAchievements(this.progress);
  }

  renderNav() {
    const nav = document.getElementById('app-nav');
    const dueCount = getDueCount(this.progress.vocabulary);

    nav.innerHTML = `
      <button class="nav-item" data-route="dashboard">
        <span class="nav-icon">🏠</span>
        Thuis
      </button>
      <button class="nav-item" data-route="lessen">
        <span class="nav-icon">📖</span>
        Lessen
      </button>
      <button class="nav-item" data-route="herhaling">
        <span class="nav-icon">🔄</span>
        Herhaling
        ${dueCount > 0 ? `<span class="review-badge">${dueCount}</span>` : ''}
      </button>
      <button class="nav-item" data-route="badges">
        <span class="nav-icon">🏆</span>
        Badges
      </button>
      <button class="nav-item" data-route="instellingen">
        <span class="nav-icon">⚙️</span>
        Meer
      </button>
    `;

    nav.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        this.router.navigate(item.dataset.route);
      });
    });

    this.updateActiveNav();
  }

  updateActiveNav() {
    const current = this.router.getCurrentRoute();
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.route === current);
    });
  }

  showDashboard() {
    this.updateActiveNav();
    renderHeader(this.progress);
    renderDashboard(
      this.progress,
      (weekId, lessonId) => this.playLesson(weekId, lessonId),
      () => this.router.navigate('herhaling'),
      (route) => this.router.navigate(route)
    );
  }

  showLessons() {
    this.updateActiveNav();
    renderLessonList(this.progress, (weekId, lessonId) => this.playLesson(weekId, lessonId));
  }

  showReview() {
    this.updateActiveNav();
    const dueCount = getDueCount(this.progress.vocabulary);

    if (dueCount === 0) {
      const content = document.getElementById('app-content');
      content.innerHTML = `
        <div style="text-align: center; padding: 48px 16px;">
          <div style="font-size: 3rem; margin-bottom: 16px;">✅</div>
          <div style="font-size: 1.2rem; font-weight: 700; margin-bottom: 8px;">Alles bijgewerkt!</div>
          <div style="color: var(--text-light);">Er zijn geen woorden die herhaald moeten worden. Kom later terug!</div>
          <button class="btn btn-primary mt-24" id="btn-back-home">Terug naar start</button>
        </div>
      `;
      document.getElementById('btn-back-home').addEventListener('click', () => {
        this.router.navigate('dashboard');
      });
      return;
    }

    startReview(this.progress, () => {
      checkAchievements(this.progress);
      this.renderNav();
      this.router.navigate('dashboard');
    });
  }

  showBadges() {
    this.updateActiveNav();
    renderAchievements(this.progress);
  }

  showSettings() {
    this.updateActiveNav();
    renderSettings(this.progress, () => {
      // On reset
      this.progress = null;
      this.showOnboarding();
    });
  }

  playLesson(weekId, lessonId) {
    // Hide nav during lesson
    document.getElementById('app-nav').style.display = 'none';
    document.getElementById('app-header').style.display = 'none';

    startLesson(this.progress, weekId, lessonId, (action) => {
      // Show nav again
      document.getElementById('app-nav').style.display = '';
      document.getElementById('app-header').style.display = '';

      // Check achievements after lesson
      checkAchievements(this.progress);

      // Update nav (review count may have changed)
      this.renderNav();

      if (action === 'next') {
        // Start next lesson
        this.playLesson(this.progress.currentWeek, this.progress.currentLesson);
      } else {
        this.router.navigate('dashboard');
      }
    });
  }

  setupConfetti() {
    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    document.body.appendChild(canvas);

    window.triggerConfetti = () => {
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const particles = [];
      const colors = ['#E86F2C', '#1A7A6D', '#E8B931', '#4CAF50', '#D94F4F', '#F4A261'];

      for (let i = 0; i < 80; i++) {
        particles.push({
          x: canvas.width / 2 + (Math.random() - 0.5) * 200,
          y: canvas.height / 2,
          vx: (Math.random() - 0.5) * 12,
          vy: -Math.random() * 15 - 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 8 + 4,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 10,
          gravity: 0.3
        });
      }

      let frame = 0;
      const maxFrames = 90;

      function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const p of particles) {
          p.x += p.vx;
          p.vy += p.gravity;
          p.y += p.vy;
          p.rotation += p.rotationSpeed;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, 1 - frame / maxFrames);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
          ctx.restore();
        }

        frame++;
        if (frame < maxFrames) {
          requestAnimationFrame(animate);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }

      animate();
    };
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
