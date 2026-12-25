import sqlite3
import unittest

from src.run_lucky_shrub_db import (
    create_lucky_shrub_db,
    get_client_spending_report,
    get_order_line_details,
)


class TestLuckyShrubRelationalDB(unittest.TestCase):
    def setUp(self):
        self.conn = create_lucky_shrub_db(":memory:")

    def tearDown(self):
        self.conn.close()

    def test_client_spending_view_and_aggregates(self):
        report = [dict(r) for r in get_client_spending_report(self.conn)]
        self.assertEqual(len(report), 3)
        # Takashi: (4 * 45) + (1 * 320) + (3 * 110) = 180 + 320 + 330 = 830.0
        self.assertEqual(report[0]["client_name"], "Takashi Ito")
        self.assertEqual(report[0]["total_orders"], 2)
        self.assertEqual(report[0]["total_spend"], 830.0)
        # Carlos has 0 orders -> LEFT JOIN preserves client with 0.0 spend
        self.assertEqual(report[2]["client_name"], "Carlos Mendez")
        self.assertEqual(report[2]["total_spend"], 0.0)

    def test_multi_table_join_details(self):
        lines = get_order_line_details(self.conn)
        self.assertEqual(len(lines), 4)
        self.assertEqual(lines[0]["handled_by"], "Jason")

    def test_referential_integrity_and_cascade_rules(self):
        # Cannot delete client with existing orders (ON DELETE RESTRICT)
        with self.assertRaises(sqlite3.IntegrityError):
            self.conn.execute("DELETE FROM Clients WHERE client_id = 1")

        # Deleting an order cascades to OrderItems (ON DELETE CASCADE)
        self.conn.execute("DELETE FROM Orders WHERE order_id = 1002")
        remaining = self.conn.execute("SELECT * FROM OrderItems WHERE order_id = 1002").fetchall()
        self.assertEqual(remaining, [])


if __name__ == "__main__":
    unittest.main()
