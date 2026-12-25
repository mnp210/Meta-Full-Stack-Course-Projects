INSERT INTO Customers (customer_id, full_name, email, country) VALUES
(1, 'Amina Patel', 'amina@example.com', 'USA'),
(2, 'Liam Carter', 'liam@example.com', 'Canada'),
(3, 'Sofia Rossi', 'sofia@example.com', 'Italy');

INSERT INTO Books (book_id, title, author, genre, price, stock) VALUES
(101, 'Clean Architecture', 'Robert C. Martin', 'Engineering', 34.50, 12),
(102, 'Designing Data-Intensive Applications', 'Martin Kleppmann', 'Databases', 48.00, 8),
(103, 'Python Crash Course', 'Eric Matthes', 'Programming', 29.99, 15),
(104, 'Obsolete Manual', 'Legacy Author', 'Archive', 12.00, 1);

INSERT INTO BookOrders (order_id, customer_id, book_id, quantity, order_date) VALUES
(1, 1, 102, 2, '2026-11-01'),
(2, 2, 101, 1, '2026-11-05'),
(3, 1, 103, 3, '2026-11-10');

-- Update price using arithmetic operator (10% discount on Engineering)
UPDATE Books
SET price = ROUND(price * 0.90, 2)
WHERE genre = 'Engineering';

-- Record deletion lab: remove obsolete unreferenced book
DELETE FROM Books
WHERE book_id = 104;
