// Multiple choice exercise component
// Shows a prompt and 4 option buttons. Correct answer turns green, wrong turns red.

/**
 * Render a multiple choice exercise into the given container.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {object} exercise - { prompt, options: [{ text, correct }], correctAnswer }
 * @param {function} onComplete - Callback receiving { correct: bool, quality: number (1-5) }
 */
export function renderMultichoice(container, exercise, onComplete) {
  let answered = false;

  container.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'exercise-container';

  // Prompt
  const prompt = document.createElement('div');
  prompt.className = 'exercise-prompt';
  prompt.textContent = exercise.prompt;
  wrapper.appendChild(prompt);

  // Options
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
      allBtns.forEach(b => b.classList.add('disabled'));

      if (option.correct) {
        btn.classList.add('correct');
        onComplete({ correct: true, quality: 5 });
      } else {
        btn.classList.add('incorrect');
        // Also highlight the correct answer
        allBtns.forEach(b => {
          const optData = exercise.options.find(o => o.text === b.textContent);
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
}
