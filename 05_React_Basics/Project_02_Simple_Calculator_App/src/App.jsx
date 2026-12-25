import { useRef, useState } from 'react';

export default function App() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);
  const [error, setError] = useState('');

  const readInput = () => {
    const raw = inputRef.current?.value ?? '';
    if (raw.trim() === '') {
      setError('Enter a numeric value before applying an operation.');
      return null;
    }
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      setError('Please enter a valid finite number.');
      return null;
    }
    setError('');
    return parsed;
  };

  const applyOperation = (e, operator) => {
    e.preventDefault();
    const val = readInput();
    if (val === null) return;

    if (operator === 'divide' && val === 0) {
      setError('Cannot divide by zero.');
      return;
    }

    setResult((prev) => {
      switch (operator) {
        case 'add':
          return prev + val;
        case 'subtract':
          return prev - val;
        case 'multiply':
          return prev * val;
        case 'divide':
          return Number((prev / val).toFixed(6));
        default:
          return prev;
      }
    });
  };

  const resetInput = (e) => {
    e.preventDefault();
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    setError('');
  };

  const resetResult = (e) => {
    e.preventDefault();
    setResult(0);
    setError('');
  };

  return (
    <main className="calc-shell">
      <section className="calc-card" aria-labelledby="calc-heading">
        <p className="eyebrow">Course 05 · Graded Assignment</p>
        <h1 id="calc-heading">Simplest Working Calculator</h1>

        <form className="calc-form">
          <div className="result-display" aria-live="polite">
            <span className="result-label">Current Result</span>
            <p ref={resultRef} className="result-value" data-testid="result-value">
              {result}
            </p>
          </div>

          <label htmlFor="calc-number" className="input-label">
            Operand Value
          </label>
          <input
            id="calc-number"
            ref={inputRef}
            type="number"
            step="any"
            placeholder="Type a number"
            aria-describedby={error ? 'calc-error' : undefined}
          />

          {error && (
            <p id="calc-error" className="error-banner" role="alert">
              {error}
            </p>
          )}

          <div className="button-grid">
            <button type="button" onClick={(e) => applyOperation(e, 'add')}>
              add
            </button>
            <button type="button" onClick={(e) => applyOperation(e, 'subtract')}>
              subtract
            </button>
            <button type="button" onClick={(e) => applyOperation(e, 'multiply')}>
              multiply
            </button>
            <button type="button" onClick={(e) => applyOperation(e, 'divide')}>
              divide
            </button>
            <button type="button" className="btn-secondary" onClick={resetInput}>
              reset input
            </button>
            <button type="button" className="btn-danger" onClick={resetResult}>
              reset result
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
