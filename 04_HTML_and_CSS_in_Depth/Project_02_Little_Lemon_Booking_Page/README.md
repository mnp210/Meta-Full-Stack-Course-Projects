# Little Lemon Booking Page

## 1. Project Title
Little Lemon Table Reservation Page

## 2. Original Coursera Course
**Course 04:** HTML and CSS in Depth (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Create a booking form (Little Lemon)* (Verified Lab)

## 4. Project Objective
Create an accessible, responsive HTML5 reservation page for Little Lemon featuring date, guest range slider, datalist location picker, email validation, and CSS Grid layout.

## 5. Concepts Learned
- `<input type="date">`, `<input type="range">`, `<datalist>`, and `<dl>` definition lists.
- Responsive CSS Grid (`1.4fr 1fr` collapsing to `1fr` below `768px`).
- Preventing past-date bookings via dynamic `min` attribute and pure validation logic.

## 6. Technology Stack
- HTML5
- CSS3
- JavaScript (ES6+)
- Node.js built-in test runner (`node --test`)

## 7. Features
- Live guest count `<output>` synced with slider input.
- Past-date guard and email validation.
- Responsive dining hours sidebar.

## 8. Folder Structure
```text
Project_02_Little_Lemon_Booking_Page/
├── index.html
├── styles.css
├── booking.js
├── screenshots/
│   └── README.md
├── tests/
│   └── booking.test.mjs
├── .gitignore
└── README.md
```

## 9. Installation Instructions
No npm dependencies required; Node.js 18+ runs the automated tests.

## 10. Execution Instructions
Open `index.html` in a browser or serve with `npx --yes serve .`.

## 11. Testing Instructions
```bash
node --test tests/booking.test.mjs
```

## 12. Screenshots
See `screenshots/README.md`.

## 13. Example Inputs and Outputs
- **Input:** `date: "2026-12-20"`, `people: 4`, `location: "Outdoor Patio"`, `email: "guest@example.com"`
- **Output:** `"Table reserved for 4 guest(s) in Outdoor Patio on 2026-12-20."`

## 14. Implementation Explanation
`booking.js` separates `validateBooking(payload, todayStr)` from DOM handlers so unit tests can pass deterministic reference dates without mutating global clocks.

## 15. Challenges Encountered
Preventing timezone drift when computing ISO `YYYY-MM-DD` dates in tests; solved by parameterizing `todayStr` in `validateBooking`.

## 16. Possible Future Improvements
- Connect submission to a Django REST API booking endpoint (Course 10).
