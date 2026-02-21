// Matching pairs exercise component
// Two columns — Dutch on left, Spanish on right (shuffled).
// User taps one from each column to match. Correct pairs fade out, wrong pairs flash red.

/**
 * Render a matching pairs exercise into the given container.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {object} exercise - { pairs: [{ id, left, right }] }
 * @param {function} onComplete - Callback receiving { correct: true, quality: number (1-5), mistakes: number }
 */
export function renderMatching(container, exercise, onComplete) {
  const pairs = exercise.pairs;
  let selectedLeft = null;
  let selectedRight = null;
  let matchedCount = 0;
  let mistakes = 0;
  let processing = false;

  container.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'exercise-container';

  // Prompt
  const prompt = document.createElement('div');
  prompt.className = 'exercise-prompt';
  prompt.textContent = 'Verbind de paren';
  wrapper.appendChild(prompt);

  // Matching container with two columns
  const matchingContainer = document.createElement('div');
  matchingContainer.className = 'matching-container';

  // Left column — Dutch (original order)
  const leftColumn = document.createElement('div');
  leftColumn.className = 'matching-column';

  // Right column — Spanish (shuffled)
  const rightColumn = document.createElement('div');
  rightColumn.className = 'matching-column';

  // Shuffled indices for the right column
  const shuffledPairs = [...pairs];
  shuffleArray(shuffledPairs);

  // Create left items
  pairs.forEach((pair) => {
    const item = document.createElement('div');
    item.className = 'matching-item';
    item.textContent = pair.left;
    item.dataset.pairId = pair.id;
    item.dataset.side = 'left';

    item.addEventListener('click', () => handleItemClick(item, 'left'));
    leftColumn.appendChild(item);
  });

  // Create right items (shuffled)
  shuffledPairs.forEach((pair) => {
    const item = document.createElement('div');
    item.className = 'matching-item';
    item.textContent = pair.right;
    item.dataset.pairId = pair.id;
    item.dataset.side = 'right';

    item.addEventListener('click', () => handleItemClick(item, 'right'));
    rightColumn.appendChild(item);
  });

  matchingContainer.appendChild(leftColumn);
  matchingContainer.appendChild(rightColumn);
  wrapper.appendChild(matchingContainer);
  container.appendChild(wrapper);

  function handleItemClick(item, side) {
    if (processing) return;
    if (item.classList.contains('matched')) return;

    if (side === 'left') {
      // Deselect previous left selection
      if (selectedLeft) {
        selectedLeft.classList.remove('selected');
      }
      if (selectedLeft === item) {
        selectedLeft = null;
        return;
      }
      selectedLeft = item;
      item.classList.add('selected');
    } else {
      // Deselect previous right selection
      if (selectedRight) {
        selectedRight.classList.remove('selected');
      }
      if (selectedRight === item) {
        selectedRight = null;
        return;
      }
      selectedRight = item;
      item.classList.add('selected');
    }

    // Check if we have a pair selected
    if (selectedLeft && selectedRight) {
      processing = true;
      checkMatch();
    }
  }

  function checkMatch() {
    const leftId = selectedLeft.dataset.pairId;
    const rightId = selectedRight.dataset.pairId;

    if (leftId === rightId) {
      // Correct match
      selectedLeft.classList.remove('selected');
      selectedRight.classList.remove('selected');
      selectedLeft.classList.add('matched');
      selectedRight.classList.add('matched');
      matchedCount++;

      selectedLeft = null;
      selectedRight = null;
      processing = false;

      // Check if all matched
      if (matchedCount === pairs.length) {
        // Calculate quality based on mistakes
        let quality;
        if (mistakes === 0) quality = 5;
        else if (mistakes === 1) quality = 4;
        else if (mistakes <= 3) quality = 3;
        else quality = 2;

        // Small delay so the last match animation can play
        setTimeout(() => {
          onComplete({ correct: true, quality, mistakes });
        }, 400);
      }
    } else {
      // Wrong match
      mistakes++;
      selectedLeft.classList.add('wrong');
      selectedRight.classList.add('wrong');

      const prevLeft = selectedLeft;
      const prevRight = selectedRight;

      setTimeout(() => {
        prevLeft.classList.remove('selected', 'wrong');
        prevRight.classList.remove('selected', 'wrong');
        selectedLeft = null;
        selectedRight = null;
        processing = false;
      }, 500);
    }
  }
}

/**
 * Fisher-Yates shuffle of an array (in place).
 * @param {Array} array
 */
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
