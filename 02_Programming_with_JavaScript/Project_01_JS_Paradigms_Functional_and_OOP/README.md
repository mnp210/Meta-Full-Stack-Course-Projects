# JavaScript Paradigms: Functional Programming, OOP, and Iteration

## 1. Project Title
JavaScript Paradigms Lab Suite (Functional, OOP, and Iteration)

## 2. Original Coursera Course
**Course 02:** Programming with JavaScript (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
- *Building a functional program* (Verified Lab)
- *Building an object-oriented program* (Verified Lab)
- *Array and object iteration* (Verified Lab)

## 4. Project Objective
Practice and unit-test core JavaScript ES6+ programming paradigms: higher-order function composition, ES6 class inheritance with `super()`, prototype chains via `Object.create()`, and distinguishing own vs inherited properties with `Object.keys()` (`for...of`) and `for...in`.

## 5. Concepts Learned
- Function composition and styled console output (`%c`).
- ES6 `class`, `constructor` default parameters, `extends`, and `super()`.
- Prototype inheritance via `Object.create(animal)`.
- Own properties (`Object.keys`) vs inherited enumerable properties (`for...in`).

## 6. Technology Stack
- JavaScript (ES6+ / CommonJS modules for Node & Jest)
- Node.js
- Jest 29

## 7. Features
- Modular files for each of the three official Course 2 labs.
- Input guard on `consoleStyler` and energy floor guard (`Math.max(0, ...)`) in `Person.doSomethingFun()`.
- Comprehensive Jest suite testing all behaviors and edge cases.

## 8. Folder Structure
```text
Project_01_JS_Paradigms_Functional_and_OOP/
├── src/
│   ├── functionalProgramming.js
│   ├── ooprogramming.js
│   ├── iteration.js
│   └── index.js
├── tests/
│   └── paradigms.test.js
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
CLI-based JavaScript project; terminal output and Jest pass results are captured in Example Inputs and Outputs below.

## 13. Example Inputs and Outputs
- **Input:** `intern()`
- **Output:** `Worker { name: 'Bob', age: 21, energy: 110, xp: 10, hourlyWage: 10 }`
- **Input:** `birdCan()` vs `animalCan()`
- **Output:** `birdCan()` returns `['canFly: true', 'hasFeathers: true']`; `animalCan()` includes `'canJump: true'` from the prototype.

## 14. Implementation Explanation
Each lab returns structured values in addition to logging to `console.log` so automated tests can assert exact outputs without brittle stdout scraping.

## 15. Challenges Encountered
Preventing negative `energy` on repeated `doSomethingFun()` calls and validating empty text arguments in `consoleStyler` while preserving original Coursera API signatures.

## 16. Possible Future Improvements
- Migrate modules to ESM (`"type": "module"`) with `@jest/globals`.
- Add CLI flags to execute individual labs selectively.
