# Little Lemon Receipt Maker

## 1. Project Title
Little Lemon Receipt Maker

## 2. Original Coursera Course
**Course 02:** Programming with JavaScript (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Little Lemon Receipt Maker* (Verified Final Graded Assignment)

## 4. Project Objective
Build a defensive JavaScript billing utility for the Little Lemon restaurant that calculates dish prices with or without a 20% tax and applies guest-count-based discounts with strict parameter validation.

## 5. Concepts Learned
- Iterating arrays of objects with `for...of`.
- Defensive parameter validation (`typeof`, `Number.isFinite`, boundary checks).
- Floating-point rounding (`toFixed(2)`) to avoid IEEE-754 display artifacts.
- Unit testing console output and return values with Jest spies (`jest.spyOn`).

## 6. Technology Stack
- JavaScript (ES6+)
- Node.js
- Jest 29

## 7. Features
- `getPrices(taxBoolean)` formats dish prices with or without 20% tax.
- `getDiscount(taxBoolean, guests)` validates `guests` (`0 < guests < 30`) and applies a `$5` or `$10` discount.
- CLI execution guard (`require.main === module`) so importing in tests has no side effects.

## 8. Folder Structure
```text
Project_03_Little_Lemon_Receipt_Maker/
├── finalProject.js
├── finalProject.test.js
├── package.json
├── .gitignore
└── README.md
```

## 9. Installation Instructions
```bash
npm install
```

## 10. Execution Instructions
```bash
npm start
```

## 11. Testing Instructions
```bash
npm test
```

## 12. Screenshots
CLI-based application; see Example Inputs and Outputs below.

## 13. Example Inputs and Outputs
```text
--- Receipt With Tax (2 guests) ---
Dish: Italian pasta Price: $11.46
Dish: Rice with veggies Price: $10.38
Dish: Chicken with potatoes Price: $18.66
Dish: Vegetarian Pizza Price: $7.74
Discount is: $5
```

## 14. Implementation Explanation
`getPrices` checks `typeof taxBoolean !== 'boolean'` before looping `dishData` and returns `null` early on invalid input. `getDiscount` reuses `getPrices(taxBoolean)` and returns early if pricing failed, then checks `0 < guests < 30` before computing the `$5` (`< 5`) or `$10` (`>= 5`) discount.

## 15. Challenges Encountered
JavaScript binary floating-point multiplication (`8.65 * 1.2 === 10.379999999999999`) produces unrounded decimals; fixed via `Number((dish.price * TAX_RATE).toFixed(2))`.

## 16. Possible Future Improvements
- Support per-item quantities and interactive readline CLI orders.
- Export receipt summaries as JSON or formatted text files.
