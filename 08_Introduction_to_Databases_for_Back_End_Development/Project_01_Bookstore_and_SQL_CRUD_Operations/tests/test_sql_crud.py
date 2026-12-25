import sqlite3
import unittest

from src.run_lab import build_bookstore_db, query_sorted_books


class TestBookstoreSQL(unittest.TestCase):
    def setUp(self):
        self.conn = build_bookstore_db(":memory:")

    def tearDown(self):
        self.conn.close()

    def test_record_deletion_and_discount_update(self):
        deleted = self.conn.execute("SELECT * FROM Books WHERE book_id = 104").fetchone()
        self.assertIsNone(deleted)

        discounted = self.conn.execute("SELECT price FROM Books WHERE book_id = 101").fetchone()
        self.assertEqual(discounted["price"], 31.05)

    def test_filtering_and_sorting_operators(self):
        rows = query_sorted_books(self.conn, min_price=30.0)
        titles = [r["title"] for r in rows]
        self.assertEqual(titles, ["Designing Data-Intensive Applications", "Clean Architecture"])
        self.assertEqual(rows[0]["inventory_value"], 384.0)

    def test_constraints_reject_invalid_data(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.conn.execute(
                "INSERT INTO Books (book_id, title, author, genre, price, stock) VALUES (200, 'Bad', 'X', 'Test', -5.0, 1)"
            )
        with self.assertRaises(sqlite3.IntegrityError):
            self.conn.execute(
                "INSERT INTO BookOrders (order_id, customer_id, book_id, quantity, order_date) VALUES (99, 999, 101, 1, '2026-12-01')"
            )


if __name__ == "__main__":
    unittest.main()
