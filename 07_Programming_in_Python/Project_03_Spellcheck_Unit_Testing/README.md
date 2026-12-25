# Writing Tests — Spellcheck Unit Testing

## 1. Project Title
Spellcheck Utility & Pytest Suite (`test_spellcheck`)

## 2. Original Coursera Course
**Course 07:** Programming in Python (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Writing Tests (`test_spellcheck`)* (Verified Lab)

## 4. Project Objective
Implement string inspection functions (`word_count`, `char_count`, `first_char`, `last_char`) with input validation and test both length and structure rules using `pytest`.

## 5. Concepts Learned
- Writing clean `pytest` test functions (`test_length`, `test_struc`).
- Validating string types and empty/whitespace inputs (`ValueError`, `TypeError`).
- Separating testable utility modules from `__main__` execution blocks.

## 6. Technology Stack
- Python 3
- `pytest`

## 7. Features
- Word counting via `.split()`, character counting, and trimmed first/last character extraction.
- Comprehensive edge-case tests for blank strings and non-string types.

## 8. Folder Structure
```text
Project_03_Spellcheck_Unit_Testing/
├── src/
│   ├── __init__.py
│   └── spellcheck.py
├── tests/
│   └── test_spellcheck.py
├── requirements.txt
├── .gitignore
└── README.md
```

## 9. Installation Instructions
```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## 10. Execution Instructions
```bash
python -m src.spellcheck
```

## 11. Testing Instructions
```bash
pytest -v
```

## 12. Screenshots
CLI/pytest output documented below.

## 13. Example Inputs and Outputs
```text
Words: 8
Chars: 48
First: C Last: .
```

## 14. Implementation Explanation
`first_char` and `last_char` strip surrounding whitespace before indexing so trailing spaces do not hide punctuation or capitalization checks.

## 15. Challenges Encountered
Preventing `IndexError` on empty or whitespace-only strings; solved with an explicit `if not stripped: raise ValueError(...)` guard.

## 16. Possible Future Improvements
- Integrate `difflib` dictionary suggestions for actual word-level spelling corrections.
