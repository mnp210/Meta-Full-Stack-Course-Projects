import sqlite3
from pathlib import Path

SQL_DIR = Path(__file__).resolve().parent.parent / "sql"


def build_bookstore_db(db_path: str = ":memory:") -> sqlite3.Connection:
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.executescript((SQL_DIR / "01_create_tables.sql").read_text(encoding="utf-8"))
    conn.executescript((SQL_DIR / "02_crud_and_operators.sql").read_text(encoding="utf-8"))
    return conn


def query_sorted_books(conn: sqlite3.Connection, min_price: float = 25.0):
    return conn.execute(
        """
        SELECT book_id, title, genre, price, stock, ROUND(price * stock, 2) AS inventory_value
        FROM Books
        WHERE price >= ? AND stock > 0
        ORDER BY price DESC, title ASC;
        """,
        (min_price,),
    ).fetchall()


if __name__ == "__main__":
    with build_bookstore_db() as conn:
        print("=== Bookstore Inventory (Price >= $25, Sorted DESC) ===")
        for row in query_sorted_books(conn):
            print(dict(row))
