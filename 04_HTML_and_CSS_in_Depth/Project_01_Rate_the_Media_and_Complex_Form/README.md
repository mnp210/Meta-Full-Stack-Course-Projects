# Rate the Media & Complex Form

## 1. Project Title
Rate the Media & Complex Registration Form

## 2. Original Coursera Course
**Course 04:** HTML and CSS in Depth (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
- *Rate the media* (Verified Week 1 Lab)
- *Create a complex form* (Verified Week 1 Lab)

## 4. Project Objective
Implement HTML5 `<video>` and `<audio>` multimedia players paired with an accessible rating slider (`<input type="range">` + `<datalist>` + `<output>`) and a multi-fieldset complex signup form with both native HTML5 constraint attributes and JavaScript validation.

## 5. Concepts Learned
- `<video>` with `poster`, `controls`, and fallback text; `<audio>` with `preload="none"`.
- `<datalist>` autocomplete options for range ticks and branch cities.
- `<fieldset>` and `<legend>` grouping for screen readers.
- `:user-invalid`, `:focus-visible`, and `aria-live="polite"` status feedback.

## 6. Technology Stack
- HTML5
- CSS3 (CSS Grid, Flexbox)
- JavaScript (ES6+)
- Node.js built-in test runner (`node --test`)

## 7. Features
- Live range slider readout via `<output>`.
- Password pattern enforcement (`(?=.*\d).{8,}`) and confirm-password equality check.
- Accessible error and confirmation messages.

## 8. Folder Structure
```text
Project_01_Rate_the_Media_and_Complex_Form/
├── index.html
├── styles.css
├── app.js
├── poster.svg
├── screenshots/
│   └── README.md
├── tests/
│   └── form_and_media.test.mjs
├── .gitignore
└── README.md
```

## 9. Installation Instructions
No npm dependencies required; Node.js 18+ runs the automated tests.

## 10. Execution Instructions
Open `index.html` in a browser or run `npx --yes serve .`.

## 11. Testing Instructions
```bash
node --test tests/form_and_media.test.mjs
```

## 12. Screenshots
See `screenshots/README.md`.

## 13. Example Inputs and Outputs
- **Input:** `username: "amina"`, `password: "Password1"`, `confirmPassword: "Password1"`, `location: "Chicago"`, `terms: true`
- **Output:** `"Welcome, amina! Account validated for Chicago."`

## 14. Implementation Explanation
`app.js` exports `validateSignupPayload` cleanly for Node unit tests while attaching DOM event listeners only when `typeof document !== 'undefined'`.

## 15. Challenges Encountered
Keeping validation logic testable in Node without requiring JSDOM; solved by separating pure validation from DOM binding.

## 16. Possible Future Improvements
- Add inline per-field error messages next to each input control.
