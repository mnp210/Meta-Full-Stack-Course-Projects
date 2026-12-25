# Lucky Shrub — Garden Design & Nursery Homepage

## 1. Project Title
Lucky Shrub Portfolio Homepage

## 2. Original Coursera Course
**Course 04:** HTML and CSS in Depth (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Home page portfolio project (Lucky Shrub)* (Verified Final Graded Project)

## 4. Project Objective
Design and build a complete, responsive client homepage for Lucky Shrub using semantic HTML5 (`header`, `nav`, `main`, `article`, `footer`), CSS Grid, Flexbox, smooth hover transitions, and accessible contrast.

## 5. Concepts Learned
- Multi-column CSS Grid (`repeat(3, minmax(0, 1fr))`) with responsive media queries (`900px`, `620px`).
- Semantic `<article>` cards inside Flexbox containers so card links align consistently.
- `prefers-reduced-motion` accessibility support for hover animations.

## 6. Technology Stack
- HTML5
- CSS3 (Grid, Flexbox, Custom Properties, Transitions)
- Local SVG graphics
- Node.js built-in test runner (`node --test`)

## 7. Features
- Branded header and pill navigation bar.
- Full-width hero banner with call-to-action.
- Three-column service & nursery card grid that adapts to 2 columns on tablet and 1 column on mobile.
- Two-column footer with brand emblem and copyright notice.

## 8. Folder Structure
```text
Project_03_Lucky_Shrub_Portfolio_Homepage/
├── assets/
│   ├── logo.svg
│   ├── card-design.svg
│   ├── card-nursery.svg
│   └── card-care.svg
├── screenshots/
│   └── README.md
├── tests/
│   └── portfolio.test.mjs
├── index.html
├── styles.css
├── .gitignore
└── README.md
```

## 9. Installation Instructions
No npm packages required; Node.js 18+ runs the structural test suite.

## 10. Execution Instructions
Open `index.html` in a browser or serve with `npx --yes serve .`.

## 11. Testing Instructions
```bash
node --test tests/portfolio.test.mjs
```

## 12. Screenshots
See `screenshots/README.md`.

## 13. Example Inputs and Outputs
- **Input:** Viewport resized across `1280px` → `768px` → `375px`.
- **Output:** `.cards-grid` transitions from 3 columns → 2 columns → 1 column cleanly with zero horizontal overflow.

## 14. Implementation Explanation
Each `.feature-card` uses `display: flex; flex-direction: column;` and `.card-body p { flex: 1; }` so every card's bottom action link stays aligned regardless of paragraph length.

## 15. Challenges Encountered
Ensuring local image assets render reliably offline; solved with crisp custom SVG illustrations in `assets/`.

## 16. Possible Future Improvements
- Add an interactive plant catalog filter and inquiry modal.
