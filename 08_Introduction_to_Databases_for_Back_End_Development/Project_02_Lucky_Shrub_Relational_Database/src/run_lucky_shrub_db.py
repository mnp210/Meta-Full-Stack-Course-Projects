import sqlite3
from pathlib import Path

SQL_DIR = Path(__file__).resolve().parent.parent / "sql"


def create_lucky_shrub_db(db_path: str = ":memory:") -> sqlite3.Connection:
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.executescript((SQL_DIR / "01_schema.sql").read_text(encoding="utf-8"))
    conn.executescript((SQL_DIR / "02_seed_data.sql").read_text(encoding="utf-8"))
    return conn


def get_client_spending_report(conn: sqlite3.Connection):
    return conn.execute(
        """
        SELECT client_id, client_name, total_orders, ROUND(total_spend, 2) AS total_spend
        FROM v_client_order_summary
        ORDER BY total_spend DESC, client_name ASC;
        """
    ).fetchall()


def get_order_line_details(conn: sqlite3.Connection):
    return conn.execute(
        """
        SELECT
            o.order_id,
            c.full_name AS client_name,
            e.full_name AS handled_by,
            p.product_name,
            oi.quantity,
            ROUND(oi.quantity * p.unit_price, 2) AS line_total
        FROM Orders o
        INNER JOIN Clients c ON o.client_id = c.client_id
        INNER JOIN Employees e ON o.employee_id = e.employee_id
        INNER JOIN OrderItems oi ON o.order_id = oi.order_id
        INNER JOIN Products p ON oi.product_id = p.product_id
        ORDER BY o.order_id ASC, p.product_name ASC;
        """
    ).fetchall()


if __name__ == "__main__":
    with create_lucky_shrub_db() as conn:
        print("=== Lucky Shrub Client Spend Summary ===")
        for row in get_client_spending_report(conn):
            print(dict(row))
        print("\n=== Detailed Order Lines ===")
        for row in get_order_line_details(conn):
            print(dict(row))
