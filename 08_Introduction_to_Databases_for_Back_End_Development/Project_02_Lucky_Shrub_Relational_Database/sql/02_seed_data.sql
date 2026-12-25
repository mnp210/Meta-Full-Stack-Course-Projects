INSERT INTO Clients (client_id, full_name, contact_number, email) VALUES
(1, 'Takashi Ito', '555-0101', 'takashi@example.com'),
(2, 'Jane Doe', '555-0102', 'jane@example.com'),
(3, 'Carlos Mendez', '555-0103', 'carlos@example.com');

INSERT INTO Employees (employee_id, full_name, role, annual_salary) VALUES
(10, 'Jason', 'Landscape Architect', 78000.00),
(11, 'Maria', 'Nursery Manager', 72000.00);

INSERT INTO Products (product_id, product_name, category, unit_price) VALUES
(1, 'Blue Agave', 'Succulents', 45.00),
(2, 'Stone Water Fountain', 'Hardscape', 320.00),
(3, 'Terracotta Planter Set', 'Containers', 65.00),
(4, 'Drip Irrigation Kit', 'Supplies', 110.00);

INSERT INTO Orders (order_id, client_id, employee_id, order_date) VALUES
(1001, 1, 10, '2026-10-12'),
(1002, 2, 11, '2026-10-15'),
(1003, 1, 11, '2026-10-20');

INSERT INTO OrderItems (order_item_id, order_id, product_id, quantity) VALUES
(1, 1001, 1, 4),
(2, 1001, 2, 1),
(3, 1002, 3, 2),
(4, 1003, 4, 3);
