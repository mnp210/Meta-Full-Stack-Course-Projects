# Registration Form & Light-Dark Theme Switcher

## 1. Project Title
Controlled Registration Form & Context-Based Light-Dark Theme Switcher

## 2. Original Coursera Course
**Course 06:** Advanced React (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
- *Create a registration form* (Verified Lab)
- *Create a light-dark theme switcher* (Verified Lab)

## 4. Project Objective
Combine React Context API (`ThemeProvider` + `useTheme` custom hook) with a controlled React registration form featuring touched-field validation (`isTouched`), disabled submit state until valid, and accessible live status announcements.

## 5. Concepts Learned
- Creating and consuming React Context safely (`useTheme` throws if used outside `ThemeProvider`).
- Controlled inputs with object state (`{ value, isTouched }`).
- CSS variable theming (`.theme-light` vs `.theme-dark`).
- Testing Context-wrapped components with React Testing Library.

## 6. Technology Stack
- React 18 & JSX
- Vite 5
- CSS3
- Vitest & React Testing Library

## 7. Features
- Instant light/dark theme switching via custom toggle switch.
- Password length validation triggered only after field blur (`isTouched`).
- Submit button disabled until all required fields are valid; resets cleanly upon submission.

## 8. Folder Structure
```text
Project_01_Registration_Form_and_Theme_Switcher/
├── src/
│   ├── components/
│   │   └── ThemeSwitch.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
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
- **Input:** Toggle theme switch → fill `Amina`, `amina@example.com`, `SecurePass123`, role `individual` → submit.
- **Output:** Theme switches to `Dark Mode` and confirmation banner displays `Account created for Amina (individual)!`.

## 14. Implementation Explanation
`ThemeContext` exposes `{ theme, toggleTheme }` and `useTheme()` guards against missing providers. `App.jsx` evaluates `isFormValid()` on every render so the submit button reflects live validity deterministically.

## 15. Challenges Encountered
Preventing premature error messages while the user is typing their first character; solved with `onBlur` setting `isTouched: true`.

## 16. Possible Future Improvements
- Persist selected theme in `localStorage` and sync with `prefers-color-scheme`.
