# Component Composition & Props

## 1. Project Title
React Component Composition & Props Lab

## 2. Original Coursera Course
**Course 05:** React Basics (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
- *Creating and importing components* (Verified Lab)
- *Passing props* (Verified Lab)

## 4. Project Objective
Practice modular React functional components (`Heading`, `Card`), ES module imports/exports, unidirectional data flow via props, and interactive callback props tested with Vitest and React Testing Library.

## 5. Concepts Learned
- Extracting reusable components under `src/components/`.
- Passing primitive props (`firstName`, `h2`, `h3`, `tag`) and callback props (`onToggleFavorite`).
- Lifting shared state (`favorites`) into the parent `App` component.

## 6. Technology Stack
- React 18 & JSX
- Vite 5
- CSS3
- Vitest & React Testing Library

## 7. Features
- Live greeting prop editor (`Hello, {firstName}`).
- Interactive favorite toggle on every card with live counter.
- Responsive card grid layout.

## 8. Folder Structure
```text
Project_01_Component_Composition_and_Props/
├── src/
│   ├── components/
│   │   ├── Card.jsx
│   │   └── Heading.jsx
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
- **Input:** Type `"Amina"` into the greeting input and click `Save` on the first card.
- **Output:** Heading updates to `Hello, Amina` and status reads `Saved Cards: 1 / 3`.

## 14. Implementation Explanation
`App.jsx` owns `name` and `favorites` state via `useState` and passes derived props (`isFavorite`) and event callbacks (`onToggleFavorite`) down to `Card`.

## 15. Challenges Encountered
Handling empty input gracefully without leaving a trailing comma (`Hello, `); solved with `e.target.value || 'Learner'`.

## 16. Possible Future Improvements
- Persist saved cards in `localStorage`.
