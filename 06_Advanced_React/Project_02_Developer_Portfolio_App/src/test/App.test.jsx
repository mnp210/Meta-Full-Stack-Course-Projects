import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App.jsx';

describe('Developer Portfolio App', () => {
  test('renders header, landing bio, 4 featured projects, and contact form', () => {
    render(<App />);
    expect(screen.getByText(/Hello, I am Amina!/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Featured Projects/i })).toBeInTheDocument();
    expect(screen.getByText('Little Lemon Restaurant UI')).toBeInTheDocument();
    expect(screen.getByText('Little Lemon REST API')).toBeInTheDocument();
  });

  test('shows validation errors on empty or short submit and succeeds with valid message', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Submit/i }));
    expect(screen.getAllByText('Required').length).toBe(3);

    fireEvent.change(screen.getByLabelText(/Your message/i), { target: { value: 'Too short' } });
    expect(screen.getByText('Must be at least 25 characters')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Amina' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'amina@example.com' } });
    fireEvent.change(screen.getByLabelText(/Your message/i), {
      target: { value: 'Interested in collaborating on a Django and React full-stack project.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Submit/i }));
    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText(/Thanks for your submission Amina/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Close/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
