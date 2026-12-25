function validateBooking({ date, people, location, email }, todayStr = new Date().toISOString().split('T')[0]) {
  if (!date) return { ok: false, message: 'Please choose a booking date.' };
  if (date < todayStr) return { ok: false, message: 'Booking date cannot be in the past.' };
  const guestCount = Number(people);
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10) {
    return { ok: false, message: 'Guest count must be between 1 and 10.' };
  }
  if (!location || !location.trim()) return { ok: false, message: 'Please select a dining area.' };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return { ok: false, message: 'Please enter a valid confirmation email.' };
  }
  return {
    ok: true,
    message: `Table reserved for ${guestCount} guest(s) in ${location.trim()} on ${date}.`,
  };
}

if (typeof document !== 'undefined') {
  const dateInput = document.getElementById('booking_date');
  const peopleInput = document.getElementById('booking_people');
  const peopleOut = document.getElementById('people-out');
  const form = document.getElementById('booking-form');
  const feedback = document.getElementById('booking-feedback');

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  if (peopleInput && peopleOut) {
    peopleInput.addEventListener('input', () => {
      peopleOut.value = peopleInput.value;
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const result = validateBooking({
        date: dateInput.value,
        people: peopleInput.value,
        location: document.getElementById('booking_location').value,
        email: document.getElementById('guest_email').value,
      });
      feedback.className = `feedback ${result.ok ? 'success' : 'error'}`;
      feedback.textContent = result.message;
    });
  }
}

if (typeof module !== 'undefined') {
  module.exports = { validateBooking };
}
