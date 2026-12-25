# Improve Your Bio Page with Bootstrap

## 1. Project Title
Improve Your Bio Page with Bootstrap 5

## 2. Original Coursera Course
**Course 01:** Introduction to Front-End Development (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Improve your Bio page* / *Improve a Webpage using Bootstrap* (Verified Week 4 Graded Assignment)

## 4. Project Objective
Refactor a static bio page into a responsive, mobile-first layout using Bootstrap 5's 12-column grid system, responsive utility classes, navbar, cards, badges, list groups, and button components.

## 5. Concepts Learned
- Bootstrap 5 grid architecture (`container`, `row`, `col-12 col-lg-6`, `col-md-6`).
- Responsive image sizing (`img-fluid`, `rounded-circle`).
- Bootstrap UI components: `navbar`, `alert`, `badge`, `card`, `list-group`, and `btn`.
- Combining custom CSS focus rules with Bootstrap utility classes.

## 6. Technology Stack
- HTML5
- CSS3
- Bootstrap 5.3.3 (CDN)
- Node.js built-in test runner (`node --test`)

## 7. Features
- Collapsible responsive navigation bar for mobile viewports.
- Two-column desktop layout (`col-lg-6`) that stacks gracefully on tablets and phones.
- Accessible status banner, skill pills, ordered/unordered Bootstrap list groups, and CTA card.

## 8. Folder Structure
```text
Project_02_Improve_Your_Bio_Page_with_Bootstrap/
├── index.html
├── styles.css
├── photo.svg
├── screenshots/
│   └── README.md
├── tests/
│   └── bootstrap_bio.test.mjs
├── .gitignore
└── README.md
```

## 9. Installation Instructions
No local build tools are required. Internet access loads Bootstrap 5.3.3 from jsDelivr CDN; Node.js 18+ runs the structural test suite.

## 10. Execution Instructions
Open `index.html` in a browser or serve locally:
```bash
npx --yes serve .
```

## 11. Testing Instructions
```bash
node --test tests/bootstrap_bio.test.mjs
```

## 12. Screenshots
See `screenshots/README.md`.

## 13. Example Inputs and Outputs
- **Input:** Viewport width resized from `1280px` (desktop) to `768px` (tablet) and `375px` (mobile).
- **Output:** Two side-by-side cards (`col-lg-6`) on desktop transition to full-width stacked cards with a collapsible hamburger menu on mobile.

## 14. Implementation Explanation
The layout nests a secondary `row` inside the right `col-lg-6` column so *Favorite Music Artists* and *Favorite Films* display side-by-side on medium screens (`col-md-6`) and vertically on desktop/mobile (`col-lg-12`, `col-12`).

## 15. Challenges Encountered
Balancing Bootstrap utility spacing (`g-4`, `p-4`) with accessible keyboard focus states (`:focus-visible`), resolved via targeted rules in `styles.css`.

## 16. Possible Future Improvements
- Bundle Bootstrap locally via npm for completely offline styling.
- Add a dark/light theme toggle using Bootstrap 5.3 `data-bs-theme`.
