// Flashcard exercise component
// Shows Dutch word on front, Spanish + phonetic + example on back.
// User rates knowledge after flipping.

/**
 * Render a flashcard exercise into the given container.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {object} exercise - { item, prompt, answer }
 *   item: { spanish, dutch, phonetic, exampleSentence }
 * @param {function} onComplete - Callback receiving { correct: bool, quality: number (1-5) }
 */
export function renderFlashcard(container, exercise, onComplete) {
  const { item } = exercise;
  let flipped = false;
  let completed = false;

  // Build DOM structure
  container.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'exercise-container';

  // Prompt text
  const prompt = document.createElement('div');
  prompt.className = 'exercise-prompt';
  prompt.textContent = exercise.prompt || 'Wat is de Spaanse vertaling?';
  wrapper.appendChild(prompt);

  // Flashcard
  const flashcard = document.createElement('div');
  flashcard.className = 'flashcard';

  const inner = document.createElement('div');
  inner.className = 'flashcard-inner';

  // Front side — Dutch word
  const front = document.createElement('div');
  front.className = 'flashcard-front';

  const frontWord = document.createElement('div');
  frontWord.className = 'flashcard-word';
  frontWord.textContent = item.dutch;
  front.appendChild(frontWord);

  const tapHint = document.createElement('div');
  tapHint.className = 'flashcard-tap-hint';
  tapHint.textContent = 'Tik om te draaien';
  front.appendChild(tapHint);

  // Back side — Spanish + phonetic + example + speak button
  const back = document.createElement('div');
  back.className = 'flashcard-back';

  const backWord = document.createElement('div');
  backWord.className = 'flashcard-word';
  backWord.textContent = item.spanish;
  back.appendChild(backWord);

  const phonetic = document.createElement('div');
  phonetic.className = 'flashcard-phonetic';
  phonetic.textContent = item.phonetic || '';
  back.appendChild(phonetic);

  // Speak button
  const speakBtn = document.createElement('button');
  speakBtn.className = 'flashcard-speak-btn';
  speakBtn.setAttribute('aria-label', 'Uitspreken');
  speakBtn.textContent = '\u{1F50A}'; // speaker emoji
  speakBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    speak(item.spanish);
  });
  back.appendChild(speakBtn);

  if (item.exampleSentence) {
    const example = document.createElement('div');
    example.className = 'flashcard-example';
    const exText = typeof item.exampleSentence === 'string'
      ? item.exampleSentence
      : `${item.exampleSentence.spanish}\n${item.exampleSentence.dutch}`;
    example.textContent = exText;
    back.appendChild(example);
  }

  inner.appendChild(front);
  inner.appendChild(back);
  flashcard.appendChild(inner);
  wrapper.appendChild(flashcard);

  // Rating buttons (hidden until flip)
  const ratingContainer = document.createElement('div');
  ratingContainer.className = 'flashcard-rating';
  ratingContainer.style.display = 'none';

  const ratings = [
    { label: 'Nog niet', quality: 1, cls: 'btn btn-danger btn-sm' },
    { label: 'Twijfel', quality: 3, cls: 'btn btn-sm', style: 'background:#F4A261;color:white;' },
    { label: 'Wist ik!', quality: 5, cls: 'btn btn-success btn-sm' },
  ];

  ratings.forEach(({ label, quality, cls, style }) => {
    const btn = document.createElement('button');
    btn.className = cls;
    if (style) btn.setAttribute('style', style);
    btn.textContent = label;
    btn.style.flex = '1';
    btn.addEventListener('click', () => {
      if (completed) return;
      completed = true;
      // Disable all rating buttons
      ratingContainer.querySelectorAll('button').forEach(b => {
        b.disabled = true;
      });
      onComplete({
        correct: quality >= 4,
        quality,
      });
    });
    ratingContainer.appendChild(btn);
  });

  wrapper.appendChild(ratingContainer);

  // Flip handler
  flashcard.addEventListener('click', () => {
    if (flipped) return;
    flipped = true;
    flashcard.classList.add('flipped');
    tapHint.style.display = 'none';
    // Show rating buttons after flip animation
    setTimeout(() => {
      ratingContainer.style.display = 'flex';
    }, 350);
  });

  container.appendChild(wrapper);
}

/**
 * Use SpeechSynthesis API to speak Spanish text.
 * @param {string} text - The text to speak.
 */
function speak(text) {
  if (!window.speechSynthesis) return;
  // Cancel any ongoing speech
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}
