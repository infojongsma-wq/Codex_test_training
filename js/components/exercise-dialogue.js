// Dialogue ordering exercise component
// Shows context in Dutch, then scrambled dialogue lines.
// User taps lines to place them in the correct order.

/**
 * Render a dialogue ordering exercise into the given container.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {object} exercise - { context, lines: [{ speaker, spanish, dutch }] }
 *   lines are in correct order; this component shuffles them for display.
 * @param {function} onComplete - Callback receiving { correct: bool, quality: number (1-5) }
 */
export function renderDialogue(container, exercise, onComplete) {
  const correctOrder = exercise.lines.map((_, i) => i);
  const totalSlots = exercise.lines.length;
  let placedLines = []; // indices into exercise.lines, in the order the user placed them
  let completed = false;

  // Build a shuffled copy of indices
  const shuffledIndices = [...correctOrder];
  shuffleArray(shuffledIndices);

  container.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'exercise-container';

  // Prompt
  const prompt = document.createElement('div');
  prompt.className = 'exercise-prompt';
  prompt.textContent = 'Zet het gesprek in de juiste volgorde';
  wrapper.appendChild(prompt);

  // Context
  const context = document.createElement('div');
  context.className = 'dialogue-context';
  context.textContent = exercise.context;
  wrapper.appendChild(context);

  // Slots area — where placed lines appear
  const slotsContainer = document.createElement('div');
  slotsContainer.className = 'dialogue-slots';

  // Create empty slots
  for (let i = 0; i < totalSlots; i++) {
    const slot = document.createElement('div');
    slot.className = 'dialogue-slot';
    slot.dataset.slotIndex = i;

    const slotNumber = document.createElement('span');
    slotNumber.className = 'text-muted';
    slotNumber.style.fontSize = '0.8rem';
    slotNumber.style.minWidth = '20px';
    slotNumber.textContent = `${i + 1}.`;
    slot.appendChild(slotNumber);

    // Clicking a filled slot removes the line and returns it to available
    slot.addEventListener('click', () => {
      if (completed) return;
      if (!slot.classList.contains('filled')) return;
      // Find which line is in this slot
      const lineIndex = parseInt(slot.dataset.lineIndex, 10);
      if (isNaN(lineIndex)) return;
      removeLine(i, lineIndex);
    });

    slotsContainer.appendChild(slot);
  }
  wrapper.appendChild(slotsContainer);

  // Available lines area — scrambled lines to choose from
  const availableContainer = document.createElement('div');
  availableContainer.className = 'dialogue-available';

  shuffledIndices.forEach((lineIndex) => {
    const line = exercise.lines[lineIndex];
    const lineEl = createLineElement(line, lineIndex);
    availableContainer.appendChild(lineEl);
  });

  wrapper.appendChild(availableContainer);
  container.appendChild(wrapper);

  /**
   * Create a dialogue line element for the available pool.
   */
  function createLineElement(line, lineIndex) {
    const lineEl = document.createElement('div');
    lineEl.className = 'dialogue-line';
    lineEl.dataset.lineIndex = lineIndex;

    const speaker = document.createElement('span');
    speaker.className = 'dialogue-speaker';
    if (line.speaker === 'cliente') {
      speaker.classList.add('guest');
    }
    speaker.textContent = line.speaker;
    lineEl.appendChild(speaker);

    const text = document.createElement('span');
    text.textContent = line.spanish;
    lineEl.appendChild(text);

    lineEl.addEventListener('click', () => {
      if (completed) return;
      if (lineEl.classList.contains('used')) return;
      placeLine(lineIndex, lineEl);
    });

    return lineEl;
  }

  /**
   * Place a line into the next available slot.
   */
  function placeLine(lineIndex, lineEl) {
    const slotIndex = placedLines.length;
    if (slotIndex >= totalSlots) return;

    placedLines.push(lineIndex);
    lineEl.classList.add('used');

    // Fill the slot
    const slot = slotsContainer.children[slotIndex];
    slot.classList.add('filled');
    slot.dataset.lineIndex = lineIndex;

    const line = exercise.lines[lineIndex];

    const speaker = document.createElement('span');
    speaker.className = 'dialogue-speaker';
    if (line.speaker === 'cliente') {
      speaker.classList.add('guest');
    }
    speaker.textContent = line.speaker;
    slot.appendChild(speaker);

    const text = document.createElement('span');
    text.textContent = line.spanish;
    slot.appendChild(text);

    // Check if all slots are filled
    if (placedLines.length === totalSlots) {
      checkOrder();
    }
  }

  /**
   * Remove a line from a slot and return it to available.
   */
  function removeLine(slotIndex, lineIndex) {
    // Remove from placedLines and shift subsequent slots
    placedLines.splice(slotIndex, 1);

    // Re-enable the line in the available pool
    const lineEls = availableContainer.querySelectorAll('.dialogue-line');
    lineEls.forEach((el) => {
      if (parseInt(el.dataset.lineIndex, 10) === lineIndex) {
        el.classList.remove('used');
      }
    });

    // Rebuild all slots to reflect current placedLines
    rebuildSlots();
  }

  /**
   * Rebuild slot display from placedLines state.
   */
  function rebuildSlots() {
    for (let i = 0; i < totalSlots; i++) {
      const slot = slotsContainer.children[i];
      // Remove all children except the slot number
      while (slot.children.length > 1) {
        slot.removeChild(slot.lastChild);
      }
      slot.classList.remove('filled', 'correct', 'incorrect');
      delete slot.dataset.lineIndex;

      if (i < placedLines.length) {
        const lineIndex = placedLines[i];
        const line = exercise.lines[lineIndex];
        slot.classList.add('filled');
        slot.dataset.lineIndex = lineIndex;

        const speaker = document.createElement('span');
        speaker.className = 'dialogue-speaker';
        if (line.speaker === 'cliente') {
          speaker.classList.add('guest');
        }
        speaker.textContent = line.speaker;
        slot.appendChild(speaker);

        const text = document.createElement('span');
        text.textContent = line.spanish;
        slot.appendChild(text);
      }
    }
  }

  /**
   * Check if the placed order matches the correct order.
   */
  function checkOrder() {
    completed = true;
    let allCorrect = true;
    let incorrectCount = 0;

    for (let i = 0; i < totalSlots; i++) {
      const slot = slotsContainer.children[i];
      if (placedLines[i] === correctOrder[i]) {
        slot.classList.add('correct');
      } else {
        slot.classList.add('incorrect');
        allCorrect = false;
        incorrectCount++;
      }
    }

    // Disable available lines
    const lineEls = availableContainer.querySelectorAll('.dialogue-line');
    lineEls.forEach((el) => el.classList.add('used'));

    // Calculate quality
    let quality;
    if (allCorrect) {
      quality = 5;
    } else if (incorrectCount === 1) {
      quality = 3;
    } else {
      quality = 2;
    }

    setTimeout(() => {
      onComplete({ correct: allCorrect, quality });
    }, 600);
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
