# Bank OOP & Abstract Base Classes

## 1. Project Title
Bank System with Abstract Base Classes (`Bank` & `Swiss`)

## 2. Original Coursera Course
**Course 07:** Programming in Python (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Abstract Classes and Methods (Bank)* (Verified Lab)

## 4. Project Objective
Implement an abstract base class `Bank(ABC)` enforcing an `@abstractmethod` `withdraw`, along with the concrete `Swiss` subclass supporting balance initialization, deposits, overdraft-guarded withdrawals, and transaction logging.

## 5. Concepts Learned
- Python `abc.ABC` and `@abstractmethod` contracts.
- Method overriding and encapsulation in `Swiss`.
- Validation of boundary conditions (negative deposits/withdrawals and overdraft protection).

## 6. Technology Stack
- Python 3 (`abc`)
- `pytest`

## 7. Features
- Enforces instantiation prevention on abstract `Bank`.
- Prevents overdrafts cleanly while returning the unchanged balance.
- Tracks an audit trail in `self.transactions`.

## 8. Folder Structure
```text
Project_02_Bank_OOP_and_Abstract_Classes/
├── src/
│   ├── __init__.py
│   └── bank.py
├── tests/
│   └── test_bank.py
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
python -m src.bank
```

## 11. Testing Instructions
```bash
pytest -v
```

## 12. Screenshots
CLI-based OOP project; sample output shown below.

## 13. Example Inputs and Outputs
```text
This is the Swiss Bank
Swiss Bank: 1000.00
Withdrawn amount: 30
New Balance: 970.0
Insufficient funds
Transactions: ['WITHDRAW -30.00 -> 970.00', 'DEPOSIT +250.00 -> 1220.00']
```

## 14. Implementation Explanation
Inheriting from `abc.ABC` ensures Python raises `TypeError` if `Bank()` is instantiated directly or if a subclass omits `withdraw()`.

## 15. Challenges Encountered
Avoiding floating-point drift on decimal deposits/withdrawals; solved by `round(..., 2)` on balance updates.

## 16. Possible Future Improvements
- Add currency conversion and `Decimal` precision for production finance.
