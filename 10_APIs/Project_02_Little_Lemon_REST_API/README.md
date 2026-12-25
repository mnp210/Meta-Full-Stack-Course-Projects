# Little Lemon REST API

## 1. Project Title
Little Lemon Full-Featured RESTful API (Django REST Framework)

## 2. Original Coursera Course
**Course 10:** APIs (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Little Lemon API* (Verified Final Graded Project)

## 4. Project Objective
Build a complete, role-based REST API for the Little Lemon restaurant covering user registration, token authentication, categories and menu items with filtering/searching/ordering/pagination, Manager & Delivery Crew group management, server-priced shopping cart endpoints, atomic checkout into orders, and rate throttling.

## 5. Concepts Learned
- DRF `TokenAuthentication` and custom group-based RBAC permissions (`Manager`, `Delivery crew`, Customer).
- Atomic cart-to-order transactions (`@transaction.atomic` + `OrderItem.objects.bulk_create`).
- Server-side price computation so clients cannot spoof `unit_price` or `total`.
- DRF throttling (`AnonRateThrottle`, `UserRateThrottle`), filtering, searching, and ordering.

## 6. Technology Stack
- Python 3
- Django 5
- Django REST Framework 3.15+ (`authtoken`)
- SQLite

## 7. Features
- `/api/users/` and `/api/token/login/` registration and token issuance.
- `/api/categories/` and `/api/menu-items/` (public read, Manager-only write, `?category=`, `?featured=`, `?search=`, `?ordering=`).
- `/api/groups/manager/users/` and `/api/groups/delivery-crew/users/` role management.
- `/api/cart/menu-items/` and `/api/orders/` end-to-end checkout and delivery status updates.

## 8. Folder Structure
```text
Project_02_Little_Lemon_REST_API/
├── LittleLemon/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── LittleLemonAPI/
│   ├── migrations/
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── permissions.py
│   ├── serializers.py
│   ├── tests.py
│   ├── urls.py
│   └── views.py
├── manage.py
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
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

## 11. Testing Instructions
```bash
python manage.py test -v 2
```

## 12. Screenshots
Browsable DRF API endpoints accessible at `http://127.0.0.1:8000/api/`.

## 13. Example Inputs and Outputs
- `POST /api/cart/menu-items/` `{"menuitem": 1, "quantity": 2}` → `201 Created` with server-calculated `unit_price` and `price`.
- `POST /api/orders/` → `201 Created` creating `Order` + `OrderItem` rows and clearing the user's cart.

## 14. Implementation Explanation
`CartSerializer` marks `unit_price` and `price` as `read_only_fields`, computing `line_price` on the server from `MenuItem.price`. `OrderListCreateView.create` wraps order creation and cart deletion inside `@transaction.atomic` so partial failures roll back cleanly.

## 15. Challenges Encountered
Enforcing fine-grained `PATCH` permissions on `/api/orders/<pk>/` where Managers can assign `delivery_crew` and `status`, Delivery Crew can only update `status` on orders assigned to them, and Customers cannot mutate orders; solved cleanly in `OrderDetailView.patch`.

## 16. Possible Future Improvements
- Add OpenAPI/Swagger schema documentation via `drf-spectacular`.
- Add PostgreSQL configuration via environment variables for production deployment.
