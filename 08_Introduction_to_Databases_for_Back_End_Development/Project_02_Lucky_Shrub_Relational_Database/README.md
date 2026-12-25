# Lucky Shrub Relational Database Schema & Queries

## 1. Project Title
Lucky Shrub Normalized 3NF Relational Database

## 2. Original Coursera Course
**Course 08:** Introduction to Databases for Back-End Development (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Lucky Shrub Database Schema & Queries* (Verified Course Case Study)

## 4. Project Objective
Design and verify a normalized (3NF) relational schema for Lucky Shrub (`Clients`, `Employees`, `Products`, `Orders`, `OrderItems`), create a SQL `VIEW` (`v_client_order_summary`), enforce referential integrity rules (`RESTRICT` and `CASCADE`), and query multi-table joins and aggregates.

## 5. Concepts Learned
- Decomposing many-to-many order items into a junction table (`OrderItems`) for 3NF normalization.
- `LEFT JOIN` + `COALESCE` to include clients with zero orders in summary reports.
- Referential integrity actions (`ON DELETE RESTRICT` vs `ON DELETE CASCADE`).
- Reusable SQL views (`CREATE VIEW v_client_order_summary`).

## 6. Technology Stack
- SQL (SQLite dialect)
- Python 3 (`sqlite3`, `unittest`)

## 7. Features
- Normalized 5-table schema with `CHECK` and `UNIQUE` constraints.
- Multi-table `INNER JOIN` line-item report and `LEFT JOIN` aggregate summary view.
- Automated tests verifying arithmetic totals, zero-order clients, and foreign-key enforcement.

## 8. Folder Structure
```text
Project_02_Lucky_Shrub_Relational_Database/
├── sql/
│   ├── 01_schema.sql
│   └── 02_seed_data.sql
├── src/
│   ├── __init__.py
│   └── run_lucky_shrub_db.py
├── tests/
│   └── test_lucky_shrub_db.py
├── .gitignore
└── README.md
```

## 9. Installation Instructions
Requires Python 3.8+ (uses standard library `sqlite3` and `unittest`).

## 10. Execution Instructions
```bash
python -m src.run_lucky_shrub_db
```

## 11. Testing Instructions
```bash
python -m unittest discover -s tests -v
```

## 12. Screenshots
CLI/SQL execution project; output shown below.

## 13. Example Inputs and Outputs
```text
=== Lucky Shrub Client Spend Summary ===
{'client_id': 1, 'client_name': 'Takashi Ito', 'total_orders': 2, 'total_spend': 830.0}
{'client_id': 2, 'client_name': 'Jane Doe', 'total_orders': 1, 'total_spend': 130.0}
{'client_id': 3, 'client_name': 'Carlos Mendez', 'total_orders': 0, 'total_spend': 0.0}
```

## 14. Implementation Explanation
`01_schema.sql` enforces 3NF by storing unit prices on `Products` and quantities on `OrderItems`, eliminating update anomalies. `v_client_order_summary` aggregates revenue across `Orders` and `OrderItems`.

## 15. Challenges Encountered
Handling clients with no orders during aggregation; solved with `LEFT JOIN` and `COALESCE(SUM(...), 0)` instead of `INNER JOIN`.

## 16. Possible Future Improvements
- Add stored procedures / triggers in MySQL for automatic stock deduction.
