from django.test import TestCase
from django.urls import reverse


class ViewsAndRoutingTests(TestCase):
    def test_home_and_about_pages(self):
        home_res = self.client.get(reverse("home"))
        self.assertEqual(home_res.status_code, 200)
        self.assertContains(home_res, "Welcome to Little Lemon")

        about_res = self.client.get(reverse("about"))
        self.assertEqual(about_res.status_code, 200)
        self.assertContains(about_res, "family-owned Mediterranean restaurant")

    def test_dynamic_url_parameters(self):
        drink_res = self.client.get(reverse("drink_detail", kwargs={"drink_name": "mocha"}))
        self.assertEqual(drink_res.status_code, 200)
        self.assertContains(drink_res, "espresso, steamed milk, and dark cocoa")

        cat_res = self.client.get(reverse("menu_category", kwargs={"category": "desserts"}))
        self.assertEqual(cat_res.status_code, 200)
        self.assertContains(cat_res, "Baklava")

    def test_unknown_parameter_returns_404(self):
        res = self.client.get("/drinks/unknown/")
        self.assertEqual(res.status_code, 404)
