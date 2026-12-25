# Bookstore & SQL CRUD Operations

## 1. Project Title
Bookstore Relational Tables, CRUD, Operators & Sorting/Filtering

## 2. Original Coursera Course
**Course 08:** Introduction to Databases for Back-End Development (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
- *Creating tables* (Verified Lab)
- *Record deletion* (Verified Lab)
- *Operators* (Verified Lab)
- *Sorting and filtering* (Verified Lab)

## 4. Project Objective
Practice SQL DDL table creation with primary/foreign keys and `CHECK` constraints, DML `INSERT`/`UPDATE`/`DELETE` operations, arithmetic/comparison operators, and `WHERE`/`ORDER BY` filtering using an executable SQLite database and Python `unittest` harness.

## 5. Concepts Learned
- Primary keys, foreign keys (`ON DELETE CASCADE` / `ON DELETE RESTRICT`), and `CHECK` constraints.
- Arithmetic operators inside `UPDATE` and `SELECT` (`ROUND(price * 0.90, 2)`).
- Parameterized queries (`?`) in Python `sqlite3` to prevent SQL injection.
- Filtering (`WHERE`) and multi-column sorting (`ORDER BY price DESC, title ASC`).

## 6. Technology Stack
- SQL (SQLite dialect)
- Python 3 (`sqlite3`, `unittest`)

## 7. Features
- Executable `.sql` schema and CRUD scripts.
- Automated `unittest` suite checking constraints, record deletion, discounts, and sorted query outputs.

## 8. Folder Structure
```text
Project_01_Bookstore_and_SQL_CRUD_Operations/
├── sql/
│   ├── 01_create_tables.sql
│   └── 02_crud_and_operators.sql
├── src/
│   ├── __init__.py
│   └── run_lab.py
├── tests/
│   └── test_sql_crud.py
├── .gitignore
└── README.md
```

## 9. Installation Instructions
Requires Python 3.8+ (uses built-in `sqlite3` and `unittest`).

## 10. Execution Instructions
```bash
python -m src.run_lab
```

## 11. Testing Instructions
```bash
python -m unittest discover -s tests -v
```

## 12. Screenshots
CLI/SQL execution project; output shown below.

## 13. Example Inputs and Outputs
```text
=== Bookstore Inventory (Price >= $25, Sorted DESC) ===
{'book_id': 102, 'title': 'Designing Data-Intensive Applications', 'genre': 'Databases', 'price': 48.0, 'stock': 8, 'inventory_value': 384.0}
{'book_id': 101, 'title': 'Clean Architecture', 'genre': 'Engineering', 'price': 31.05, 'stock': 12, 'inventory_value': 372.6}
```

## 14. Implementation Explanation
SQL scripts are separated cleanly under `sql/` and executed in order by `build_bookstore_db()`, ensuring `PRAGMA foreign_keys = ON` is active before any DML runs.

## 15. Challenges Encountered
SQLite disables foreign key enforcement by default per connection; solved by explicitly executing `PRAGMA foreign_keys = ON;` on connection creation.

## 16. Possible Future Improvements
- Add MySQL compatibility script variant (`AUTO_INCREMENT`, `DECIMAL(8,2)`).
