function validateSignupPayload({ username, email, password, confirmPassword, location, terms }) {
  const errors = [];
  if (!username || username.trim().length < 3) {
    errors.push('Username must be at least 3 characters.');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.push('Please enter a valid email address.');
  }
  if (!password || !/(?=.*\d).{8,}/.test(password)) {
    errors.push('Password must be at least 8 characters and include a number.');
  }
  if (password !== confirmPassword) {
    errors.push('Passwords do not match.');
  }
  if (!location || !location.trim()) {
    errors.push('Preferred branch is required.');
  }
  if (!terms) {
    errors.push('You must agree to the terms.');
  }
  return { valid: errors.length === 0, errors };
}

if (typeof document !== 'undefined') {
  const ratingInput = document.getElementById('rating');
  const ratingOutput = document.getElementById('rating-output');
  const ratingForm = document.getElementById('rating-form');
  const ratingStatus = document.getElementById('rating-status');

  if (ratingInput && ratingOutput) {
    ratingInput.addEventListener('input', () => {
      ratingOutput.value = `${ratingInput.value} / 5`;
    });
  }

  if (ratingForm) {
    ratingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      ratingStatus.className = 'status-msg success';
      ratingStatus.textContent = `Thank you! Recorded a ${ratingInput.value}/5 rating.`;
    });
  }

  const signupForm = document.getElementById('signup-form');
  const signupStatus = document.getElementById('signup-status');
  if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const payload = {
        username: document.getElementById('username').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
        confirmPassword: document.getElementById('confirm-password').value,
        location: document.getElementById('location').value,
        terms: document.getElementById('terms').checked,
      };
      const result = validateSignupPayload(payload);
      if (!result.valid) {
        signupStatus.className = 'status-msg error';
        signupStatus.textContent = result.errors[0];
        return;
      }
      signupStatus.className = 'status-msg success';
      signupStatus.textContent = `Welcome, ${payload.username.trim()}! Account validated for ${payload.location.trim()}.`;
      signupForm.reset();
    });
  }
}

if (typeof module !== 'undefined') {
  module.exports = { validateSignupPayload };
}
