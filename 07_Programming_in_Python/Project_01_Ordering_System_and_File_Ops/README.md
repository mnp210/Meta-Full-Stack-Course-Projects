# Ordering System, File Operations & Comprehensions

## 1. Project Title
Python Ordering System, File Operations & Comprehensions

## 2. Original Coursera Course
**Course 07:** Programming in Python (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
- *Functions, Loops and Data Structures (Ordering system)* (Verified Lab)
- *Read in data, store, manipulate and output new data to a file (File ops)* (Verified Lab)
- *Comprehensions* (Verified Lab)

## 4. Project Objective
Implement Python functions for menu ordering and tax calculation, safe file read/write utilities using `with open(...)`, and expressive list/dict/set comprehensions verified with `pytest`.

## 5. Concepts Learned
- Dictionary lookups, tuple unpacking, and rounding financial subtotals/taxes.
- Context-managed file reading (`read`, `readlines`) and slicing (`enumerate`, `reversed`).
- List, dictionary, and set comprehensions.

## 6. Technology Stack
- Python 3
- `pytest`

## 7. Features
- `calculate_subtotal`, `calculate_tax`, and `summarize_order`.
- `read_even_numbered_lines`, `read_file_in_reverse`, and `write_first_line_to_file`.
- Validation for invalid menu IDs (`KeyError`) and negative subtotals (`ValueError`).

## 8. Folder Structure
```text
Project_01_Ordering_System_and_File_Ops/
├── data/
│   └── sample_text.txt
├── src/
│   ├── __init__.py
│   ├── file_ops.py
│   └── ordering_system.py
├── tests/
│   └── test_ordering_and_file_ops.py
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
python -m src.ordering_system
```

## 11. Testing Instructions
```bash
pytest -v
```

## 12. Screenshots
CLI-based Python project; output shown below.

## 13. Example Inputs and Outputs
```text
Ordered items: ['espresso', 'cake', 'sandwich']
Total with 15% tax: $11.24
Premium items (>= $3.00): ['soup', 'sandwich']
```

## 14. Implementation Explanation
Functions stay pure and return values rather than relying on `input()`, allowing both CLI execution and deterministic `pytest` testing with `tmp_path`.

## 15. Challenges Encountered
Handling newline stripping safely when extracting the first line (`file_contents.splitlines()[0]`).

## 16. Possible Future Improvements
- Add interactive CLI loop accepting quantities and CSV receipt export.
