import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../context/ThemeContext.jsx';
import App from '../App.jsx';

const renderWithTheme = () =>
  render(
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );

describe('Registration Form & Theme Switcher', () => {
  test('toggles between light and dark themes via Context API', () => {
    const { container } = renderWithTheme();
    expect(container.querySelector('.theme-light')).toBeInTheDocument();

    const toggle = screen.getByLabelText(/Toggle dark theme/i);
    fireEvent.click(toggle);
    expect(container.querySelector('.theme-dark')).toBeInTheDocument();
    expect(screen.getByText('Dark Mode')).toBeInTheDocument();
  });

  test('validates touched password length and enables submit only when form is valid', () => {
    renderWithTheme();
    const submitBtn = screen.getByRole('button', { name: /Create account/i });
    expect(submitBtn).toBeDisabled();

    const passwordInput = screen.getByLabelText(/Password/i);
    fireEvent.change(passwordInput, { target: { value: '12345' } });
    fireEvent.blur(passwordInput);
    expect(screen.getByRole('alert')).toHaveTextContent(/at least 8 characters/i);

    fireEvent.change(screen.getByLabelText(/First name/i), { target: { value: 'Amina' } });
    fireEvent.change(screen.getByLabelText(/Email address/i), { target: { value: 'amina@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'SecurePass123' } });
    fireEvent.change(screen.getByLabelText(/Role/i), { target: { value: 'individual' } });

    expect(submitBtn).toBeEnabled();
    fireEvent.click(submitBtn);
    expect(screen.getByRole('status')).toHaveTextContent('Account created for Amina (individual)!');
  });
});
