from decimal import Decimal
from django.test import TestCase
from django.urls import reverse

from .forms import BookingForm
from .models import Booking, Menu


class LittleLemonWebTests(TestCase):
    def setUp(self):
        self.bruschetta = Menu.objects.create(
            name="Bruschetta",
            price=Decimal("8.50"),
            menu_item_description="Grilled sourdough topped with tomatoes, basil, and garlic.",
        )
        self.salad = Menu.objects.create(
            name="Greek Salad",
            price=Decimal("12.00"),
            menu_item_description="Crisp lettuce, olives, feta cheese, and oregano dressing.",
        )

    def test_menu_list_ordered_alphabetically_and_detail_view(self):
        res = self.client.get(reverse("menu"))
        self.assertEqual(res.status_code, 200)
        items = list(res.context["menu"])
        self.assertEqual([i.name for i in items], ["Bruschetta", "Greek Salad"])

        detail = self.client.get(reverse("menu_item", kwargs={"pk": self.salad.pk}))
        self.assertEqual(detail.status_code, 200)
        self.assertContains(detail, "feta cheese")

        missing = self.client.get(reverse("menu_item", kwargs={"pk": 9999}))
        self.assertEqual(missing.status_code, 404)

    def test_booking_form_validation_and_submission(self):
        invalid_form = BookingForm(
            data={"first_name": "Amina", "last_name": "Patel", "guest_number": 25, "comment": ""}
        )
        self.assertFalse(invalid_form.is_valid())

        res = self.client.post(
            reverse("book"),
            data={
                "first_name": "Amina",
                "last_name": "Patel",
                "guest_number": 4,
                "comment": "Window table please",
            },
            follow=True,
        )
        self.assertEqual(res.status_code, 200)
        self.assertEqual(Booking.objects.count(), 1)
        self.assertContains(res, "Reservation confirmed for Amina Patel (4 guests).")
