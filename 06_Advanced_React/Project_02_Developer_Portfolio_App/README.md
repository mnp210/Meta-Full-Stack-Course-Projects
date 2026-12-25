# Developer Portfolio App

## 1. Project Title
Single-Page Developer Portfolio Application

## 2. Original Coursera Course
**Course 06:** Advanced React (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Create your portfolio* (Verified Final Graded Assignment)

## 4. Project Objective
Build a complete React single-page developer portfolio with a scroll-aware sticky header, hero landing section, responsive 2-column project showcase grid, validated contact form with async submission hook (`useSubmit`), and accessible modal alert notifications via Context API (`AlertContext`).

## 5. Concepts Learned
- Custom hooks (`useSubmit`, `useScrollVisibility`) with cleanup in `useEffect`.
- Global alert modal orchestration via `AlertContext` (`onOpen`, `onClose`).
- Controlled form validation with touched-state error messages (`>= 25` char message validation).
- Integration testing asynchronous submission flows with `waitFor` in React Testing Library.

## 6. Technology Stack
- React 18 & JSX
- Vite 5
- CSS3 (CSS Grid, smooth anchor scrolling, sticky transitions)
- Vitest & React Testing Library

## 7. Features
- Sticky navigation bar that hides on downward scroll and reappears on upward scroll.
- 2x2 responsive project grid collapsing to 1 column on mobile.
- Async contact form with loading state, email/length validation, and confirmation modal.

## 8. Folder Structure
```text
Project_02_Developer_Portfolio_App/
├── src/
│   ├── components/
│   │   ├── AlertDialog.jsx
│   │   ├── ContactMeSection.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── LandingSection.jsx
│   │   └── ProjectsSection.jsx
│   ├── context/
│   │   └── AlertContext.jsx
│   ├── hooks/
│   │   ├── useScrollVisibility.js
│   │   └── useSubmit.js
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
- **Input:** Submit contact form with `Amina`, `amina@example.com`, and a 25+ char message.
- **Output:** Displays loading state briefly, resets fields, and opens the `All good!` modal dialog.

## 14. Implementation Explanation
`useSubmit` encapsulates `isLoading`, `response`, and async error handling so `ContactMeSection` stays focused on field state and validation. `AlertProvider` wraps the entire app so any section can trigger accessible dialogs.

## 15. Challenges Encountered
Preventing form reset when submission returns an error; solved by only resetting `values` and `touched` when `result.type === 'success'`.

## 16. Possible Future Improvements
- Connect `ContactMeSection` to a Django REST API contact endpoint.
- Add interactive project detail modals.
