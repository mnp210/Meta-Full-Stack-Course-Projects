# BookList DRF API

## 1. Project Title
BookList RESTful API with Django REST Framework

## 2. Original Coursera Course
**Course 10:** APIs (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*BookList API* (Verified Lab)

## 4. Project Objective
Build a RESTful CRUD API for managing a book inventory using Django REST Framework (`ModelSerializer`, generic class-based views, pagination, search, ordering, and input validation) verified via `APITestCase`.

## 5. Concepts Learned
- `generics.ListCreateAPIView` and `generics.RetrieveUpdateDestroyAPIView`.
- `ModelSerializer` field-level validation (`validate_price`).
- DRF `SearchFilter`, `OrderingFilter`, and `PageNumberPagination`.
- Testing JSON APIs with `APITestCase`.

## 6. Technology Stack
- Python 3
- Django 5
- Django REST Framework 3.15+
- SQLite

## 7. Features
- `GET/POST /api/books/` with `?search=` and `?ordering=` query parameters.
- `GET/PUT/PATCH/DELETE /api/books/<id>/`.
- Validation rejecting negative prices and non-integer inventory.

## 8. Folder Structure
```text
Project_01_BookList_DRF_API/
├── booklist_project/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── BookListAPI/
│   ├── migrations/
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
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
JSON API endpoints browsable at `http://127.0.0.1:8000/api/books/`.

## 13. Example Inputs and Outputs
- `POST /api/books/` `{"title":"Two Scoops of Django","author":"Daniel Feldroy","price":"39.99","inventory":7}` → `201 Created`
- `GET /api/books/?ordering=-price` → returns paginated JSON sorted highest price first.

## 14. Implementation Explanation
DRF generic views eliminate boilerplate CRUD code while enforcing `BookSerializer` validation across `POST`, `PUT`, and `PATCH`.

## 15. Challenges Encountered
Recognizing that `DEFAULT_PAGINATION_CLASS` wraps list responses under `{"count", "results"}`; updated client consumers and test assertions accordingly.

## 16. Possible Future Improvements
- Add Token Authentication and Manager-only write permissions (implemented in Project 02).
