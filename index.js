'use strict';

const CHARSETS = {
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
};
const MIN_LENGTH = 8;
const MAX_LENGTH = 64;

const form = document.getElementById('generatorForm');
const output = document.getElementById('password');
const lengthInput = document.getElementById('length');
const copyButton = document.getElementById('copyButton');
const statusMessage = document.getElementById('status');

/**
 * Returns a uniformly distributed random integer in [0, max) using the
 * cryptographically secure Web Crypto API. Rejection sampling avoids the
 * small bias that a plain `random % max` would introduce.
 */
function secureRandomInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % max;
}

function randomChar(chars) {
  return chars[secureRandomInt(chars.length)];
}

/** Fisher–Yates shuffle using secure randomness. */
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/**
 * Builds a password of the given length that contains at least one
 * character from every selected character set.
 */
function generatePassword(length, sets) {
  const pool = sets.join('');
  const chars = sets.map(randomChar);
  while (chars.length < length) {
    chars.push(randomChar(pool));
  }
  return shuffle(chars).join('');
}

function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle('status--error', isError);
}

function getSelectedSets() {
  return Array.from(form.querySelectorAll('input.charset:checked'), (box) => CHARSETS[box.value]);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const length = Number(lengthInput.value);
  const sets = getSelectedSets();

  if (!Number.isInteger(length) || length < MIN_LENGTH || length > MAX_LENGTH) {
    showStatus(`Length must be a whole number between ${MIN_LENGTH} and ${MAX_LENGTH}.`, true);
    lengthInput.focus();
    return;
  }
  if (sets.length === 0) {
    showStatus('Select at least one character type.', true);
    return;
  }

  output.value = generatePassword(length, sets);
  showStatus('New password generated.');
});

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Permission denied or unsupported: fall through to the legacy method.
    }
  }
  output.select();
  if (!document.execCommand('copy')) {
    throw new Error('Copy command failed');
  }
}

copyButton.addEventListener('click', async () => {
  if (!output.value) {
    showStatus('Generate a password first.', true);
    return;
  }
  try {
    await copyToClipboard(output.value);
    showStatus('Password copied to clipboard.');
  } catch {
    showStatus('Could not copy automatically. Select the password and copy it manually.', true);
  }
});
