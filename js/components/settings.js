// Settings screen component
import { saveProgress, resetProgress } from '../storage.js';

export function renderSettings(progress, onReset) {
  const content = document.getElementById('app-content');

  content.innerHTML = `
    <h2 style="font-size: 1.2rem; margin-bottom: 16px;">Instellingen</h2>

    <div class="settings-section">
      <div class="settings-title">Profiel</div>
      <div class="card">
        <div class="setting-row">
          <div>
            <div class="setting-label">Naam</div>
            <div class="setting-description">${progress.userName}</div>
          </div>
          <button class="btn btn-sm btn-outline" id="btn-change-name">Wijzig</button>
        </div>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-title">Geluid</div>
      <div class="card">
        <div class="setting-row">
          <div>
            <div class="setting-label">Geluidseffecten</div>
            <div class="setting-description">Geluid bij goed/fout antwoord</div>
          </div>
          <button class="toggle ${progress.settings.soundEnabled ? 'active' : ''}" id="toggle-sound"></button>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-label">Spaanse uitspraak</div>
            <div class="setting-description">Tekst-naar-spraak voor Spaans</div>
          </div>
          <button class="toggle ${progress.settings.speechEnabled ? 'active' : ''}" id="toggle-speech"></button>
        </div>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-title">Statistieken</div>
      <div class="card">
        <div class="setting-row">
          <div class="setting-label">Totaal lessen</div>
          <div>${progress.stats.totalLessonsCompleted}</div>
        </div>
        <div class="setting-row">
          <div class="setting-label">Perfecte lessen</div>
          <div>${progress.stats.perfectLessons}</div>
        </div>
        <div class="setting-row">
          <div class="setting-label">Herhalingssessies</div>
          <div>${progress.stats.totalReviewSessions}</div>
        </div>
        <div class="setting-row">
          <div class="setting-label">Oefeningen gemaakt</div>
          <div>${progress.stats.totalExercisesCompleted}</div>
        </div>
        <div class="setting-row">
          <div class="setting-label">Correcte antwoorden</div>
          <div>${progress.stats.totalCorrectAnswers}</div>
        </div>
        <div class="setting-row">
          <div class="setting-label">Woorden geleerd</div>
          <div>${progress.stats.totalWordsLearned}</div>
        </div>
        <div class="setting-row">
          <div class="setting-label">Langste streak</div>
          <div>${progress.longestStreak} dagen</div>
        </div>
        <div class="setting-row" style="border-bottom: none;">
          <div class="setting-label">Totaal XP</div>
          <div>${progress.totalXP}</div>
        </div>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-title">Gegevens</div>
      <div class="card">
        <div class="setting-row">
          <div>
            <div class="setting-label">Exporteer voortgang</div>
            <div class="setting-description">Download je voortgang als bestand</div>
          </div>
          <button class="btn btn-sm btn-outline" id="btn-export">Exporteer</button>
        </div>
        <div class="setting-row" style="border-bottom: none;">
          <div>
            <div class="setting-label" style="color: var(--error);">Reset voortgang</div>
            <div class="setting-description">Alle voortgang wissen (niet ongedaan te maken!)</div>
          </div>
          <button class="btn btn-sm btn-danger" id="btn-reset">Reset</button>
        </div>
      </div>
    </div>

    <div style="text-align: center; margin-top: 24px; font-size: 0.75rem; color: var(--text-muted);">
      HorecaSpaans v1.0<br>
      Spaans leren voor de horeca
    </div>
  `;

  // Event listeners
  document.getElementById('btn-change-name').addEventListener('click', () => {
    const newName = prompt('Voer je nieuwe naam in:', progress.userName);
    if (newName && newName.trim()) {
      progress.userName = newName.trim();
      saveProgress(progress);
      renderSettings(progress, onReset);
    }
  });

  document.getElementById('toggle-sound').addEventListener('click', (e) => {
    progress.settings.soundEnabled = !progress.settings.soundEnabled;
    e.target.classList.toggle('active');
    saveProgress(progress);
  });

  document.getElementById('toggle-speech').addEventListener('click', (e) => {
    progress.settings.speechEnabled = !progress.settings.speechEnabled;
    e.target.classList.toggle('active');
    saveProgress(progress);
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    const data = JSON.stringify(progress, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `horecaspaans-voortgang-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (confirm('Weet je ZEKER dat je al je voortgang wilt wissen?\n\nDit kan niet ongedaan worden gemaakt!')) {
      if (confirm('Echt zeker? Al je XP, badges en streaks worden verwijderd.')) {
        resetProgress();
        onReset();
      }
    }
  });
}
