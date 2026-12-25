# Portfolio Project Showcase

A curated overview of standout projects across the **10-course Meta Full Stack Developer** portfolio, demonstrating progression from semantic HTML/CSS to React SPAs, relational database design, Django MVT applications, and role-based Django REST Framework APIs.

---

## 1. Lucky Shrub Responsive Homepage (`04_HTML_and_CSS_in_Depth`)
- **Location:** [Project_03_Lucky_Shrub_Portfolio_Homepage](../04_HTML_and_CSS_in_Depth/Project_03_Lucky_Shrub_Portfolio_Homepage/README.md)
- **Highlights:** Semantic HTML5 architecture, 3-column CSS Grid collapsing responsively at tablet (`900px`) and mobile (`620px`) breakpoints, Flexbox card alignment, `prefers-reduced-motion` accessibility support, and local SVG assets.

## 2. Simplest Working Calculator (`05_React_Basics`)
- **Location:** [Project_02_Simple_Calculator_App](../05_React_Basics/Project_02_Simple_Calculator_App/README.md)
- **Highlights:** React 18 stateful arithmetic calculator using `useRef`, functional `useState` updates, division-by-zero and empty-input error banners (`role="alert"`), independent input/result resets, and Vitest + React Testing Library tests.

## 3. Single-Page Developer Portfolio (`06_Advanced_React`)
- **Location:** [Project_02_Developer_Portfolio_App](../06_Advanced_React/Project_02_Developer_Portfolio_App/README.md)
- **Highlights:** Scroll-aware sticky header (`useScrollVisibility`), Context API modal alerts (`AlertContext`), custom async submission hook (`useSubmit`), and multi-field contact validation tested with React Testing Library.

## 4. Lucky Shrub Normalized Relational Database (`08_Introduction_to_Databases_for_Back_End_Development`)
- **Location:** [Project_02_Lucky_Shrub_Relational_Database](../08_Introduction_to_Databases_for_Back_End_Development/Project_02_Lucky_Shrub_Relational_Database/README.md)
- **Highlights:** 5-table 3NF schema (`Clients`, `Employees`, `Products`, `Orders`, `OrderItems`), foreign-key `RESTRICT`/`CASCADE` integrity rules, `v_client_order_summary` aggregate SQL view, and automated SQLite `unittest` checks.

## 5. Little Lemon Django Web App (`09_Django_Web_Framework`)
- **Location:** [Project_02_Little_Lemon_Django_Web_App](../09_Django_Web_Framework/Project_02_Little_Lemon_Django_Web_App/README.md)
- **Highlights:** Full Django MVT architecture with `Menu` and `Booking` models, alphabetical menu views, dynamic `/menu_item/<pk>/` detail routes, `ModelForm` reservation validation, Post/Redirect/Get feedback messages, and Django `TestCase` coverage.

## 6. Little Lemon REST API (`10_APIs`)
- **Location:** [Project_02_Little_Lemon_REST_API](../10_APIs/Project_02_Little_Lemon_REST_API/README.md)
- **Highlights:** Production-structured DRF API featuring Token Authentication, Group RBAC (`Manager`, `Delivery crew`, Customer), server-computed cart pricing, `@transaction.atomic` order checkout, search/filter/ordering/pagination, rate throttling, and `APITestCase` integration tests.
