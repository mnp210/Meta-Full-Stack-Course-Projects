from decimal import Decimal
from django.contrib.auth.models import Group, User
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Category, MenuItem, Order


class LittleLemonAPITests(APITestCase):
    def setUp(self):
        self.manager_group = Group.objects.create(name="Manager")
        self.delivery_group = Group.objects.create(name="Delivery crew")

        self.manager = User.objects.create_user(username="manager1", password="Password123!")
        self.manager.groups.add(self.manager_group)

        self.delivery = User.objects.create_user(username="driver1", password="Password123!")
        self.delivery.groups.add(self.delivery_group)

        self.customer = User.objects.create_user(username="customer1", password="Password123!")
        self.other_customer = User.objects.create_user(username="customer2", password="Password123!")

        self.cat_mains = Category.objects.create(slug="mains", title="Mains")
        self.cat_desserts = Category.objects.create(slug="desserts", title="Desserts")
        self.pasta = MenuItem.objects.create(
            title="Lemon Pasta", price=Decimal("14.50"), featured=True, category=self.cat_mains
        )
        self.baklava = MenuItem.objects.create(
            title="Baklava", price=Decimal("7.00"), featured=False, category=self.cat_desserts
        )

    def test_user_registration_and_token_login(self):
        reg = self.client.post(
            reverse("users"),
            {"username": "newguest", "email": "guest@example.com", "password": "StrongPass123!"},
            format="json",
        )
        self.assertEqual(reg.status_code, status.HTTP_201_CREATED)

        tok = self.client.post(
            reverse("token-login"),
            {"username": "newguest", "password": "StrongPass123!"},
            format="json",
        )
        self.assertEqual(tok.status_code, status.HTTP_200_OK)
        self.assertIn("token", tok.data)

    def test_menu_rbac_and_filtering(self):
        # Anonymous and Customer can GET/filter, but cannot POST
        res = self.client.get(reverse("menu-items"), {"category": "mains"})
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data["count"], 1)

        self.client.force_authenticate(user=self.customer)
        forbidden = self.client.post(
            reverse("menu-items"),
            {"title": "Tacos", "price": "9.00", "featured": False, "category_id": self.cat_mains.id},
            format="json",
        )
        self.assertEqual(forbidden.status_code, status.HTTP_403_FORBIDDEN)

        # Manager can POST menu items
        self.client.force_authenticate(user=self.manager)
        created = self.client.post(
            reverse("menu-items"),
            {"title": "Grilled Salmon", "price": "21.00", "featured": True, "category_id": self.cat_mains.id},
            format="json",
        )
        self.assertEqual(created.status_code, status.HTTP_201_CREATED)

    def test_cart_to_order_flow_and_delivery_rbac(self):
        # Customer adds item to cart and checks out atomically
        self.client.force_authenticate(user=self.customer)
        cart_res = self.client.post(
            reverse("cart"),
            {"menuitem": self.pasta.id, "quantity": 2},
            format="json",
        )
        self.assertEqual(cart_res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(cart_res.data["price"], "29.00")

        order_res = self.client.post(reverse("orders"), {}, format="json")
        self.assertEqual(order_res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(order_res.data["total"], "29.00")
        order_id = order_res.data["id"]

        # Cart is now empty
        self.assertEqual(self.client.get(reverse("cart")).data, [])

        # Another customer cannot view someone else's order
        self.client.force_authenticate(user=self.other_customer)
        self.assertEqual(
            self.client.get(reverse("order-detail", kwargs={"pk": order_id})).status_code,
            status.HTTP_403_FORBIDDEN,
        )

        # Manager assigns delivery crew
        self.client.force_authenticate(user=self.manager)
        assign = self.client.patch(
            reverse("order-detail", kwargs={"pk": order_id}),
            {"delivery_crew": self.delivery.id},
            format="json",
        )
        self.assertEqual(assign.status_code, status.HTTP_200_OK)

        # Delivery crew can update status, but cannot reassign or delete
        self.client.force_authenticate(user=self.delivery)
        bad_patch = self.client.patch(
            reverse("order-detail", kwargs={"pk": order_id}),
            {"delivery_crew": None, "status": True},
            format="json",
        )
        self.assertEqual(bad_patch.status_code, status.HTTP_403_FORBIDDEN)

        mark_delivered = self.client.patch(
            reverse("order-detail", kwargs={"pk": order_id}),
            {"status": True},
            format="json",
        )
        self.assertEqual(mark_delivered.status_code, status.HTTP_200_OK)
        self.assertTrue(Order.objects.get(pk=order_id).status)
