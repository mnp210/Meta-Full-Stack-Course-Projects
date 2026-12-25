# Writing a Unit Test

## 1. Project Title
Writing a Unit Test with Jest (`timesTwo`)

## 2. Original Coursera Course
**Course 02:** Programming with JavaScript (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Writing a Unit Test* (Verified Lab)

## 4. Project Objective
Implement a reusable `timesTwo` function with input validation and verify its behavior across normal, boundary, and invalid inputs using the Jest testing framework.

## 5. Concepts Learned
- Exporting and importing CommonJS modules (`module.exports`, `require`).
- Writing `describe` / `test` / `expect` assertions in Jest.
- Testing error paths with `expect(() => ...).toThrow(TypeError)`.
- Defensive type checking against `NaN` and non-number arguments.

## 6. Technology Stack
- JavaScript (ES6+)
- Node.js
- Jest 29

## 7. Features
- Validated `timesTwo(num)` helper function.
- Automated unit tests for integers, zero, negative numbers, floats, and invalid inputs.

## 8. Folder Structure
```text
Project_02_Writing_a_Unit_Test/
├── index.js
├── timesTwo.js
├── timesTwo.test.js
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
CLI/Jest runner project; see Example Inputs and Outputs below.

## 13. Example Inputs and Outputs
- `timesTwo(10)` → `20`
- `timesTwo(-7)` → `-14`
- `timesTwo("10")` → throws `TypeError: Input must be a valid number`

## 14. Implementation Explanation
`typeof num !== 'number' || Number.isNaN(num)` prevents JavaScript's silent string-to-number coercion (`"10" * 2 === 20`) and rejects `NaN`, enforcing strict numeric contracts.

## 15. Challenges Encountered
Recognizing that `typeof NaN === 'number'` in JavaScript, requiring an explicit `Number.isNaN(num)` guard.

## 16. Possible Future Improvements
- Add Jest coverage thresholds in `package.json`.
