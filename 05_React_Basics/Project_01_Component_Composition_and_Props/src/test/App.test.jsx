import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App.jsx';

describe('Component Composition & Props App', () => {
  test('renders initial heading prop and three cards', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Hello, Bob/i })).toBeInTheDocument();
    expect(screen.getByText("First card's h2")).toBeInTheDocument();
    expect(screen.getByText("Second card's h2")).toBeInTheDocument();
    expect(screen.getByText("Third card's h2")).toBeInTheDocument();
  });

  test('updates Heading prop dynamically when name input changes', () => {
    render(<App />);
    const input = screen.getByLabelText(/Customize Greeting Prop/i);
    fireEvent.change(input, { target: { value: 'Amina' } });
    expect(screen.getByRole('heading', { name: /Hello, Amina/i })).toBeInTheDocument();
  });

  test('toggles favorite state via callback props', () => {
    render(<App />);
    const saveButtons = screen.getAllByRole('button', { name: /Save/i });
    fireEvent.click(saveButtons[0]);
    expect(screen.getByRole('status')).toHaveTextContent('Saved Cards: 1 / 3');
  });
});
