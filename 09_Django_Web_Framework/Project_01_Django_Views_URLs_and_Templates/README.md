# Django Views, URLs with Parameters & Templates

## 1. Project Title
Django Views, Dynamic URL Parameters & Template Inheritance

## 2. Original Coursera Course
**Course 09:** Django Web Framework (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
- *Creating views* (Verified Lab)
- *Mapping URLs with Params* (Verified Lab)
- *Working with templates* (Verified Lab)

## 4. Project Objective
Build a modular Django project demonstrating function-based views, dynamic URL path converters (`<str:drink_name>`, `<str:category>`), Django Template Language (DTL) inheritance via `base.html`, `404` handling for unknown keys, and Django `TestCase` coverage.

## 5. Concepts Learned
- Project-level `include("myapp.urls")` and named URL patterns (`reverse`, `{% url %}`).
- Capturing URL parameters in views and raising `Http404` cleanly.
- Template inheritance (`{% extends 'base.html' %}`, `{% block content %}`).

## 6. Technology Stack
- Python 3
- Django 5
- Django Template Language (DTL)
- SQLite

## 7. Features
- Home, About, Drink Detail, and Menu Category pages.
- Named route reversing in templates and tests.
- Automated `TestCase` checks for 200 and 404 responses.

## 8. Folder Structure
```text
Project_01_Django_Views_URLs_and_Templates/
├── littlelemon_routing/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── myapp/
│   ├── __init__.py
│   ├── apps.py
│   ├── tests.py
│   ├── urls.py
│   └── views.py
├── templates/
│   ├── about.html
│   ├── base.html
│   ├── drink_detail.html
│   ├── home.html
│   └── menu_category.html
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
python manage.py migrate
python manage.py runserver
```

## 11. Testing Instructions
```bash
python manage.py test -v 2
```

## 12. Screenshots
Server-rendered Django templates accessible at `http://127.0.0.1:8000/`.

## 13. Example Inputs and Outputs
- `GET /drinks/mocha/` → `200 OK` rendering `"Mocha is a rich blend of espresso, steamed milk, and dark cocoa."`
- `GET /drinks/unknown/` → `404 Not Found`

## 14. Implementation Explanation
`myapp/urls.py` defines parameterized routes that pass `<str:drink_name>` and `<str:category>` directly into view functions, which normalize casing and raise `Http404` for missing keys.

## 15. Challenges Encountered
Avoiding hardcoded secret keys in settings; resolved by reading `DJANGO_SECRET_KEY` from the environment with a clearly marked local-dev fallback.

## 16. Possible Future Improvements
- Move static dictionaries into Django ORM models (implemented in Project 02).
