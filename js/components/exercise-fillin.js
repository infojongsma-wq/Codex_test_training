// Fill-in-the-blank exercise component
// Shows a Spanish sentence with a blank, Dutch translation above, and a text input.
// Accepts case-insensitive and accent-tolerant answers.

/**
 * Render a fill-in-the-blank exercise into the given container.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {object} exercise - { sentence, translation, correctAnswer, hint }
 * @param {function} onComplete - Callback receiving { correct: bool, quality: number (1-5) }
 */
export function renderFillin(container, exercise, onComplete) {
  let answered = false;

  container.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'exercise-container';

  // Dutch translation above
  const translation = document.createElement('div');
  translation.className = 'fillin-translation';
  translation.textContent = exercise.translation;
  wrapper.appendChild(translation);

  // Spanish sentence with blank
  const sentence = document.createElement('div');
  sentence.className = 'fillin-sentence';

  // Replace ____ or the blank marker with a styled span
  const parts = exercise.sentence.split('____');
  if (parts.length >= 2) {
    const beforeText = document.createTextNode(parts[0]);
    const blankSpan = document.createElement('span');
    blankSpan.className = 'fillin-blank';
    blankSpan.id = 'fillin-blank-display';
    blankSpan.textContent = '____';
    const afterText = document.createTextNode(parts.slice(1).join('____'));
    sentence.appendChild(beforeText);
    sentence.appendChild(blankSpan);
    sentence.appendChild(afterText);
  } else {
    sentence.textContent = exercise.sentence;
  }
  wrapper.appendChild(sentence);

  // Hint
  if (exercise.hint) {
    const hint = document.createElement('div');
    hint.className = 'exercise-hint';
    hint.textContent = exercise.hint;
    wrapper.appendChild(hint);
  }

  // Input row
  const inputRow = document.createElement('div');
  inputRow.className = 'fillin-input-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'fillin-input';
  input.placeholder = 'Typ je antwoord...';
  input.autocomplete = 'off';
  input.autocapitalize = 'off';
  input.spellcheck = false;

  const submitBtn = document.createElement('button');
  submitBtn.className = 'btn btn-primary';
  submitBtn.textContent = 'Check';

  inputRow.appendChild(input);
  inputRow.appendChild(submitBtn);
  wrapper.appendChild(inputRow);

  // Feedback area
  const feedback = document.createElement('div');
  feedback.className = 'exercise-hint mt-8';
  feedback.style.display = 'none';
  wrapper.appendChild(feedback);

  function handleSubmit() {
    if (answered) return;
    const userAnswer = input.value.trim();
    if (!userAnswer) return;

    answered = true;
    input.disabled = true;
    submitBtn.disabled = true;

    const isCorrect = compareAnswers(userAnswer, exercise.correctAnswer);

    if (isCorrect) {
      input.classList.add('correct');
      // Show the correctly accented form in the blank
      const blankDisplay = document.getElementById('fillin-blank-display');
      if (blankDisplay) {
        blankDisplay.textContent = exercise.correctAnswer;
        blankDisplay.style.color = 'var(--correct)';
      }
      onComplete({ correct: true, quality: 5 });
    } else {
      input.classList.add('incorrect');
      // Show the correct answer
      feedback.style.display = 'block';
      feedback.textContent = `Correct antwoord: ${exercise.correctAnswer}`;
      feedback.style.color = 'var(--error)';
      feedback.style.fontStyle = 'normal';
      feedback.style.fontWeight = '600';
      const blankDisplay = document.getElementById('fillin-blank-display');
      if (blankDisplay) {
        blankDisplay.textContent = exercise.correctAnswer;
        blankDisplay.style.color = 'var(--error)';
      }
      onComplete({ correct: false, quality: 1 });
    }
  }

  submitBtn.addEventListener('click', handleSubmit);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  });

  container.appendChild(wrapper);

  // Auto-focus the input
  requestAnimationFrame(() => input.focus());
}

/**
 * Compare user answer to correct answer.
 * Case-insensitive and accent-tolerant (normalizes accents for comparison).
 * @param {string} userAnswer
 * @param {string} correctAnswer
 * @returns {boolean}
 */
function compareAnswers(userAnswer, correctAnswer) {
  const normalize = (str) =>
    str
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, ''); // strip combining diacritical marks

  return normalize(userAnswer) === normalize(correctAnswer);
}
