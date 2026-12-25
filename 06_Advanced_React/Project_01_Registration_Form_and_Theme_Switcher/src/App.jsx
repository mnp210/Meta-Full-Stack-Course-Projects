import { useState } from 'react';
import { useTheme } from './context/ThemeContext.jsx';
import ThemeSwitch from './components/ThemeSwitch.jsx';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function App() {
  const { theme } = useTheme();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState({ value: '', isTouched: false });
  const [role, setRole] = useState('role');
  const [submittedMessage, setSubmittedMessage] = useState('');

  const isFormValid = () =>
    Boolean(firstName.trim()) &&
    EMAIL_REGEX.test(email.trim()) &&
    password.value.length >= 8 &&
    role !== 'role';

  const clearForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword({ value: '', isTouched: false });
    setRole('role');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid()) return;
    setSubmittedMessage(`Account created for ${firstName.trim()} (${role})!`);
    clearForm();
  };

  return (
    <div className={`app-shell theme-${theme}`}>
      <header className="top-bar">
        <div>
          <p className="eyebrow">Course 06 · Advanced React</p>
          <h1>Little Lemon Member Registration</h1>
        </div>
        <ThemeSwitch />
      </header>

      <main className="content-wrap">
        <form className="reg-form" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Sign Up</legend>

            <div className="field">
              <label htmlFor="first-name">
                First name <sup aria-hidden="true">*</sup>
              </label>
              <input
                id="first-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="last-name">Last name</label>
              <input
                id="last-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
              />
            </div>

            <div className="field">
              <label htmlFor="email">
                Email address <sup aria-hidden="true">*</sup>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="password">
                Password <sup aria-hidden="true">*</sup>
              </label>
              <input
                id="password"
                type="password"
                value={password.value}
                onChange={(e) => setPassword({ ...password, value: e.target.value })}
                onBlur={() => setPassword({ ...password, isTouched: true })}
                placeholder="Minimum 8 characters"
                required
              />
              {password.isTouched && password.value.length < 8 && (
                <p className="field-error" role="alert">
                  Password should have at least 8 characters
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="role">
                Role <sup aria-hidden="true">*</sup>
              </label>
              <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="role">Select a role</option>
                <option value="individual">Individual</option>
                <option value="business">Business</option>
              </select>
            </div>

            <button type="submit" disabled={!isFormValid()}>
              Create account
            </button>

            {submittedMessage && (
              <p className="success-banner" role="status">
                {submittedMessage}
              </p>
            )}
          </fieldset>
        </form>
      </main>
    </div>
  );
}
