import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App.jsx';

describe('Simple Calculator App', () => {
  test('performs add, subtract, multiply, and divide operations', () => {
    render(<App />);
    const input = screen.getByLabelText(/Operand Value/i);
    const result = screen.getByTestId('result-value');

    fireEvent.change(input, { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: 'add' }));
    expect(result).toHaveTextContent('10');

    fireEvent.change(input, { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: 'subtract' }));
    expect(result).toHaveTextContent('6');

    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'multiply' }));
    expect(result).toHaveTextContent('18');

    fireEvent.change(input, { target: { value: '6' } });
    fireEvent.click(screen.getByRole('button', { name: 'divide' }));
    expect(result).toHaveTextContent('3');
  });

  test('guards against division by zero and empty input', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'add' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Enter a numeric value/i);

    const input = screen.getByLabelText(/Operand Value/i);
    fireEvent.change(input, { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: 'divide' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Cannot divide by zero/i);
  });

  test('resets input and result independently', () => {
    render(<App />);
    const input = screen.getByLabelText(/Operand Value/i);
    const result = screen.getByTestId('result-value');

    fireEvent.change(input, { target: { value: '25' } });
    fireEvent.click(screen.getByRole('button', { name: 'add' }));
    expect(result).toHaveTextContent('25');

    fireEvent.click(screen.getByRole('button', { name: 'reset input' }));
    expect(input.value).toBe('');
    expect(result).toHaveTextContent('25');

    fireEvent.click(screen.getByRole('button', { name: 'reset result' }));
    expect(result).toHaveTextContent('0');
  });
});
