/* ============================================================
   contacts.js — everything that happens on the contacts page.

   Feature 1: "Character counter" — the message field shows
   "35 / 300" while typing, turns amber near the limit and red
   when the limit is reached.

   Feature 2 (R4): form validation — the page does not reload,
   every wrong field gets its own message next to it, and a valid
   form shows a thank-you message and is cleared.
   ============================================================ */

const MESSAGE_LIMIT = 300;
const MESSAGE_WARN_FROM = 270;
const MESSAGE_MIN = 20;

const NAME_PATTERN = /^[\p{L}][\p{L}\s'’-]{1,39}$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PHONE_PATTERN = /^\+?[\d\s()-]+$/;
const PHONE_MIN_DIGITS = 10;
const PHONE_MAX_DIGITS = 15;

const messageField = document.getElementById('comment');
const messageCounter = document.getElementById('comment-counter');

const feedbackForm = document.getElementById('feedback');
const successBox = document.getElementById('feedback-success');
const errorBox = document.getElementById('feedback-error');

// ---------- Feature 1: character counter ----------

/** Rewrites the "12 / 300" text and its colour. */
function updateMessageCounter() {
  if (!messageField || !messageCounter) return;

  const length = messageField.value.length;
  const remaining = MESSAGE_LIMIT - length;

  messageCounter.textContent = length + ' / ' + MESSAGE_LIMIT;

  // one colour at a time: calm, then warning, then the limit itself
  messageCounter.classList.toggle('text-stone-500', length < MESSAGE_WARN_FROM);
  messageCounter.classList.toggle('text-amber-600', length >= MESSAGE_WARN_FROM && remaining > 0);
  messageCounter.classList.toggle('text-red-600', remaining <= 0);
}

if (messageField && messageCounter) {
  messageField.addEventListener('input', updateMessageCounter);
  updateMessageCounter();
}

// ---------- Feature 2 (R4): form validation ----------

/* One rule per field: the input, the element under it that shows the
   message, and a function that returns "" when the value is fine. */
const validationRules = [
  {
    inputId: 'first_name',
    check: (value) => {
      if (value === '') return 'Please enter your name.';
      if (value.length < 2) return 'A name needs at least 2 letters.';
      if (!NAME_PATTERN.test(value)) return 'A name can only contain letters, spaces and hyphens.';
      return '';
    },
  },
  {
    inputId: 'last_name',
    check: (value) => {
      if (value === '') return 'Please enter your surname.';
      if (value.length < 2) return 'A surname needs at least 2 letters.';
      if (!NAME_PATTERN.test(value)) return 'A surname can only contain letters, spaces and hyphens.';
      return '';
    },
  },
  {
    inputId: 'email',
    check: (value) => {
      if (value === '') return 'Please enter your e-mail.';
      if (!EMAIL_PATTERN.test(value)) return 'Enter an e-mail like name@mail.kz.';
      return '';
    },
  },
  {
    inputId: 'phone',
    check: (value) => {
      if (value === '') return 'Please enter your phone number.';
      if (!PHONE_PATTERN.test(value)) return 'Use only digits, spaces, +, - and brackets.';
      const digits = value.replace(/\D/g, '');
      if (digits.length < PHONE_MIN_DIGITS || digits.length > PHONE_MAX_DIGITS) {
        return 'A phone number needs ' + PHONE_MIN_DIGITS + ' to ' + PHONE_MAX_DIGITS + ' digits.';
      }
      return '';
    },
  },
  {
    inputId: 'subject',
    check: (value) => (value === '' ? 'Please choose a subject.' : ''),
  },
  {
    inputId: 'comment',
    check: (value) => {
      if (value === '') return 'Please write a message.';
      if (value.length < MESSAGE_MIN) return 'Please write at least ' + MESSAGE_MIN + ' characters.';
      return '';
    },
  },
].map((rule) => ({
  input: document.getElementById(rule.inputId),
  errorBox: document.getElementById(rule.inputId + '-error'),
  check: rule.check,
}));

/** Shows or clears the message under one field ("" clears it). */
function showFieldError(rule, message) {
  const hasError = message !== '';

  rule.errorBox.textContent = message;
  rule.errorBox.classList.toggle('hidden', !hasError);
  rule.input.classList.toggle('is-invalid', hasError);
  rule.input.setAttribute('aria-invalid', hasError ? 'true' : 'false');
}

/** Checks every field and returns true when the form can be sent. */
function validateForm() {
  let isValid = true;
  let firstInvalidInput = null;

  validationRules.forEach((rule) => {
    const message = rule.check(rule.input.value.trim());
    showFieldError(rule, message);

    if (message !== '') {
      isValid = false;
      if (!firstInvalidInput) {
        firstInvalidInput = rule.input;
      }
    }
  });

  if (firstInvalidInput) {
    firstInvalidInput.focus();
  }

  return isValid;
}

/** Clears every red border and every message. */
function clearValidationErrors() {
  validationRules.forEach((rule) => showFieldError(rule, ''));
}

if (feedbackForm && successBox) {
  // 1. the browser must not reload the page; our checks decide instead
  feedbackForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    successBox.classList.add('hidden');
    errorBox.classList.add('hidden');

    if (!validateForm()) {
      return;
    }

    const payload = {
      first_name: document.getElementById('first_name').value.trim(),
      last_name: document.getElementById('last_name').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      subject: document.getElementById('subject').value,
      message: document.getElementById('comment').value.trim(),
    };

    const submitButton = feedbackForm.querySelector('button[type="submit"]');
    const buttonLabel = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';

    try {
      const response = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        // the server has its own checks: show its message
        errorBox.textContent = data.error || 'Could not send the form. Please try again.';
        errorBox.classList.remove('hidden');
        return;
      }

      successBox.textContent =
        'Thank you, ' + payload.first_name +
        '! Your inquiry has been sent — we answer within one working day.';
      successBox.classList.remove('hidden');

      // 2. an accepted form is emptied and the counter goes back to 0 / 300
      feedbackForm.reset();
      clearValidationErrors();
      updateMessageCounter();
      successBox.focus();
    } catch (error) {
      errorBox.textContent = 'The server is not answering. Please try again in a minute.';
      errorBox.classList.remove('hidden');
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = buttonLabel;
    }
  });

  // 3. every field is checked while the visitor types, not only on submit
  validationRules.forEach((rule) => {
    rule.input.addEventListener('input', () => {
      showFieldError(rule, rule.check(rule.input.value.trim()));
    });
  });
}
