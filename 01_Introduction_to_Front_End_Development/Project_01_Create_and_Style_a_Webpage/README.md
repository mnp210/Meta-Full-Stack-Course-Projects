# Create and Style a Webpage

## 1. Project Title
Create and Style a Webpage — Personal Bio Page

## 2. Original Coursera Course
**Course 01:** Introduction to Front-End Development (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Create and style a webpage* (Verified Week 2 Programming Assignment)

## 4. Project Objective
Build an accessible, well-structured personal bio webpage using semantic HTML5 elements (`header`, `main`, `section`, `footer`, lists, images, and links) paired with an external CSS3 stylesheet implementing clean typography, spacing, and responsive layout rules.

## 5. Concepts Learned
- Semantic HTML5 landmarks and heading hierarchy (`<h1>`–`<h2>`).
- Linking external stylesheets (`<link rel="stylesheet">`).
- Unordered (`<ul>`) and ordered (`<ol>`) lists with meaningful content.
- CSS custom properties (`:root`), Flexbox, CSS Grid, and accessible focus indicators (`:focus-visible`).
- Skip-navigation links and image `alt` attributes for screen-reader accessibility.

## 6. Technology Stack
- HTML5
- CSS3
- SVG (local offline avatar asset)
- Node.js built-in test runner (`node --test`) for structural verification

## 7. Features
- Responsive header, profile card, two-column list grid, developer profile CTA, and footer.
- Accessible skip link and keyboard `:focus-visible` outlines.
- Local SVG avatar so the page works 100% offline with no broken external image links.

## 8. Folder Structure
```text
Project_01_Create_and_Style_a_Webpage/
├── index.html
├── styles.css
├── photo.svg
├── screenshots/
│   └── README.md
├── tests/
│   └── webpage.test.mjs
├── .gitignore
└── README.md
```

## 9. Installation Instructions
No external packages are required. Node.js 18+ is only needed if you want to run the automated HTML/CSS verification tests.

## 10. Execution Instructions
Open `index.html` directly in any web browser, or serve it locally:
```bash
npx --yes serve .
```

## 11. Testing Instructions
Run the automated verification suite:
```bash
node --test tests/webpage.test.mjs
```

## 12. Screenshots
See `screenshots/README.md` for viewport capture guidelines.

## 13. Example Inputs and Outputs
- **Input:** Opening `index.html` in a desktop (`1280px`) or mobile (`375px`) viewport.
- **Output:** Two-column card grid for *Favorite Music Artists* and *Favorite Films* on desktop, collapsing cleanly to a single stacked column on mobile.

## 14. Implementation Explanation
`index.html` separates document structure into `<header>`, `<main>`, `<section>`, and `<footer>`. In `styles.css`, `.two-column-grid` uses `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` so columns adapt smoothly without brittle media-query breakpoints. CSS custom properties keep palette tokens centralized.

## 15. Challenges Encountered
Ensuring offline reliability without broken third-party image URLs; solved by providing a lightweight inline-compatible `photo.svg` avatar asset.

## 16. Possible Future Improvements
- Add dark mode support via `prefers-color-scheme`.
- Expand the bio with an interactive project timeline.
