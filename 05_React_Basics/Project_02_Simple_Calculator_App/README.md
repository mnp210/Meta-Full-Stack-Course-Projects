# Simplest Working Calculator

## 1. Project Title
Simplest Working Calculator (React Basics)

## 2. Original Coursera Course
**Course 05:** React Basics (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Build a calculator app* (Verified Final Graded Assignment)

## 4. Project Objective
Build an interactive React calculator supporting running arithmetic totals (`add`, `subtract`, `multiply`, `divide`), independent `reset input` and `reset result` controls, and safe validation against empty inputs and division by zero.

## 5. Concepts Learned
- Reading uncontrolled DOM numeric values via `useRef`.
- Updating running totals reliably using functional `useState` updates (`setResult(prev => ...)`).
- Accessible `role="alert"` error banners and `aria-live="polite"` result announcements.
- Component interaction testing with Vitest and React Testing Library.

## 6. Technology Stack
- React 18 & JSX
- Vite 5
- CSS3
- Vitest & React Testing Library

## 7. Features
- Four core arithmetic operations against a persistent running total.
- Division-by-zero and empty-input error handling.
- Separate `reset input` and `reset result` actions.

## 8. Folder Structure
```text
Project_02_Simple_Calculator_App/
├── src/
│   ├── test/
│   │   ├── App.test.jsx
│   │   └── setup.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── screenshots/
│   └── README.md
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## 9. Installation Instructions
```bash
npm install
```

## 10. Execution Instructions
```bash
npm run dev
```

## 11. Testing Instructions
```bash
npm test
npm run build
```

## 12. Screenshots
See `screenshots/README.md`.

## 13. Example Inputs and Outputs
- Start at `0`, enter `10`, click `add` → `10`.
- Enter `4`, click `subtract` → `6`.
- Enter `0`, click `divide` → displays error alert `"Cannot divide by zero."` and preserves `6`.

## 14. Implementation Explanation
`applyOperation` reads and validates the operand from `inputRef.current.value` before invoking `setResult(prev => ...)`, avoiding `NaN` or `Infinity` corruption of the running result.

## 15. Challenges Encountered
Preventing floating-point noise on repeated division (`Number((prev / val).toFixed(6))`) and ensuring empty input doesn't coerce to `0`.

## 16. Possible Future Improvements
- Add operation history log with undo support.
- Add keyboard shortcuts (`+`, `-`, `*`, `/`, `Escape`).
