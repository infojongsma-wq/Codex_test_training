// Listening exercise component
// Plays Spanish text using SpeechSynthesis API, then shows multiple choice options (Dutch).
// Falls back to showing phonetic text if SpeechSynthesis is unavailable.

/**
 * Render a listening exercise into the given container.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {object} exercise - { spokenText, options: [{ text, correct }], correctAnswer, item }
 * @param {function} onComplete - Callback receiving { correct: bool, quality: number (1-5) }
 */
export function renderListening(container, exercise, onComplete) {
  let answered = false;
  const speechAvailable = 'speechSynthesis' in window;

  container.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'exercise-container';

  // Prompt
  const prompt = document.createElement('div');
  prompt.className = 'exercise-prompt';
  prompt.textContent = 'Wat hoor je?';
  wrapper.appendChild(prompt);

  if (speechAvailable) {
    // Play button
    const playBtn = document.createElement('button');
    playBtn.className = 'listening-play-btn';
    playBtn.setAttribute('aria-label', 'Afspelen');
    playBtn.textContent = '\u25B6'; // play triangle
    playBtn.addEventListener('click', () => {
      playAudio(exercise.spokenText, playBtn);
    });
    wrapper.appendChild(playBtn);

    // Hint to tap play
    const hint = document.createElement('div');
    hint.className = 'exercise-hint';
    hint.textContent = 'Tik op de knop om te luisteren';
    wrapper.appendChild(hint);
  } else {
    // Fallback: show phonetic text
    const fallback = document.createElement('div');
    fallback.className = 'exercise-prompt';
    fallback.style.fontSize = '1.3rem';
    fallback.style.marginBottom = '16px';

    // Use phonetic from item if available, otherwise show the spoken text directly
    const phoneticText =
      exercise.item && exercise.item.phonetic
        ? exercise.item.phonetic
        : exercise.spokenText;
    fallback.textContent = phoneticText;
    wrapper.appendChild(fallback);

    const fallbackHint = document.createElement('div');
    fallbackHint.className = 'exercise-hint';
    fallbackHint.textContent = 'Spraak niet beschikbaar — lees de uitspraak hierboven';
    wrapper.appendChild(fallbackHint);
  }

  // Spacer
  const spacer = document.createElement('div');
  spacer.style.height = '16px';
  wrapper.appendChild(spacer);

  // Multiple choice options (Dutch translations)
  const optionsContainer = document.createElement('div');
  optionsContainer.className = 'mc-options';

  exercise.options.forEach((option) => {
    const btn = document.createElement('button');
    btn.className = 'mc-option';
    btn.textContent = option.text;

    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      // Disable all buttons
      const allBtns = optionsContainer.querySelectorAll('.mc-option');
      allBtns.forEach((b) => b.classList.add('disabled'));

      if (option.correct) {
        btn.classList.add('correct');
        onComplete({ correct: true, quality: 5 });
      } else {
        btn.classList.add('incorrect');
        // Highlight the correct one
        allBtns.forEach((b) => {
          const optData = exercise.options.find((o) => o.text === b.textContent);
          if (optData && optData.correct) {
            b.classList.add('correct');
          }
        });
        onComplete({ correct: false, quality: 1 });
      }
    });

    optionsContainer.appendChild(btn);
  });

  wrapper.appendChild(optionsContainer);
  container.appendChild(wrapper);

  // Auto-play on load if speech is available
  if (speechAvailable) {
    const playBtn = wrapper.querySelector('.listening-play-btn');
    // Slight delay to let the DOM settle
    setTimeout(() => {
      playAudio(exercise.spokenText, playBtn);
    }, 500);
  }
}

/**
 * Play Spanish text using SpeechSynthesis API.
 * @param {string} text - The Spanish text to speak.
 * @param {HTMLElement} playBtn - The play button element (for playing state styling).
 */
function playAudio(text, playBtn) {
  if (!window.speechSynthesis) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = 0.85;

  // Add playing state
  if (playBtn) {
    playBtn.classList.add('playing');
    utterance.onend = () => {
      playBtn.classList.remove('playing');
    };
    utterance.onerror = () => {
      playBtn.classList.remove('playing');
    };
  }

  window.speechSynthesis.speak(utterance);
}
