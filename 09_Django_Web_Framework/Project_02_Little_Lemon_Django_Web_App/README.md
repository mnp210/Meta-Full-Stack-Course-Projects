# Little Lemon Django Web Application

## 1. Project Title
Little Lemon Restaurant Django MVT Web Application

## 2. Original Coursera Course
**Course 09:** Django Web Framework (Meta Full Stack Developer Specialization)

## 3. Original Assignment Title
*Little Lemon Web Application* (Verified Final Graded Assignment)

## 4. Project Objective
Build a complete database-driven Django MVT application for Little Lemon featuring `Menu` and `Booking` models, alphabetical menu listing, dynamic menu item detail routes, Django Admin registration, static CSS styling, and a validated `BookingForm` reservation flow.

## 5. Concepts Learned
- Defining ORM models with `DecimalField`, `MinValueValidator`, `MaxValueValidator`, and `Meta.ordering`.
- Generating and applying migrations (`makemigrations`, `migrate`).
- Building `ModelForm` classes and handling `GET`/`POST` with PRG (Post/Redirect/Get) and `django.contrib.messages`.
- Testing models, forms, views, and redirects using Django `TestCase`.

## 6. Technology Stack
- Python 3
- Django 5
- SQLite
- HTML5 / Django Template Language / CSS3

## 7. Features
- Home, About, Menu, Menu Item Detail (`/menu_item/<pk>/`), and Book (`/book/`) pages.
- Form validation restricting guest count to `1–20`.
- Registered Admin models for `Menu` and `Booking`.

## 8. Folder Structure
```text
Project_02_Little_Lemon_Django_Web_App/
├── littlelemon/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── restaurant/
│   ├── migrations/
│   ├── admin.py
│   ├── apps.py
│   ├── forms.py
│   ├── models.py
│   ├── tests.py
│   ├── urls.py
│   └── views.py
├── static/css/styles.css
├── templates/
│   ├── about.html
│   ├── base.html
│   ├── book.html
│   ├── index.html
│   ├── menu.html
│   └── menu_item.html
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
Server-rendered Django views accessible at `http://127.0.0.1:8000/`.

## 13. Example Inputs and Outputs
- `POST /book/` with `first_name=Amina`, `last_name=Patel`, `guest_number=4` → creates `Booking` record and redirects with `"Reservation confirmed for Amina Patel (4 guests)."`.
- `GET /menu_item/9999/` → `404 Not Found`.

## 14. Implementation Explanation
`book` implements the Post/Redirect/Get pattern so browser refreshes after booking do not submit duplicate reservations. `Menu.Meta.ordering = ["name"]` guarantees alphabetical display across views and tests.

## 15. Challenges Encountered
Preventing invalid guest numbers (`<= 0` or `> 20`) at both form and model validation layers; solved by attaching `MinValueValidator(1)` and `MaxValueValidator(20)` on `Booking.guest_number`.

## 16. Possible Future Improvements
- Add user login and booking history management per account.
