// Toast/Kudos notification component

export function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  // Remove after animation
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 1500);
}

export function showBadgePopup(badge) {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal badge-popup">
      <div class="badge-popup-icon">${badge.icon}</div>
      <div class="badge-popup-title">Nieuwe Badge!</div>
      <div class="badge-popup-name">${badge.name}</div>
      <div class="badge-popup-desc">${badge.description}</div>
      <div class="modal-actions mt-16">
        <button class="btn btn-primary btn-block" id="badge-close">Geweldig!</button>
      </div>
    </div>
  `;

  document.getElementById('badge-close').addEventListener('click', () => {
    overlay.className = 'modal-overlay hidden';
  });

  // Trigger confetti for badge
  if (window.triggerConfetti) {
    window.triggerConfetti();
  }
}

export function showLevelUpPopup(level) {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal badge-popup">
      <div class="badge-popup-icon">🎉</div>
      <div class="badge-popup-title">Level Up!</div>
      <div class="badge-popup-name">Level ${level.level}: ${level.title}</div>
      <div class="badge-popup-desc">Je bent gepromoveerd! Ga zo door!</div>
      <div class="modal-actions mt-16">
        <button class="btn btn-primary btn-block" id="levelup-close">Fantastisch!</button>
      </div>
    </div>
  `;

  document.getElementById('levelup-close').addEventListener('click', () => {
    overlay.className = 'modal-overlay hidden';
  });

  if (window.triggerConfetti) {
    window.triggerConfetti();
  }
}
