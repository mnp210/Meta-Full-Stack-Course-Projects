from decimal import Decimal
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Book


class BookListAPITests(APITestCase):
    def setUp(self):
        self.book1 = Book.objects.create(
            title="Clean Code",
            author="Robert Martin",
            price=Decimal("32.50"),
            inventory=10,
        )
        self.book2 = Book.objects.create(
            title="Fluent Python",
            author="Luciano Ramalho",
            price=Decimal("45.00"),
            inventory=5,
        )

    def test_list_search_and_ordering(self):
        url = reverse("book-list")
        res = self.client.get(url)
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data["count"], 2)

        search_res = self.client.get(url, {"search": "Python"})
        self.assertEqual(len(search_res.data["results"]), 1)
        self.assertEqual(search_res.data["results"][0]["title"], "Fluent Python")

        ordered = self.client.get(url, {"ordering": "-price"})
        self.assertEqual(ordered.data["results"][0]["title"], "Fluent Python")

    def test_create_update_delete_and_validation(self):
        url = reverse("book-list")
        bad = self.client.post(
            url,
            {"title": "Bad Book", "author": "Anon", "price": "-5.00", "inventory": 1},
            format="json",
        )
        self.assertEqual(bad.status_code, status.HTTP_400_BAD_REQUEST)

        created = self.client.post(
            url,
            {"title": "Two Scoops of Django", "author": "Daniel Feldroy", "price": "39.99", "inventory": 7},
            format="json",
        )
        self.assertEqual(created.status_code, status.HTTP_201_CREATED)
        book_id = created.data["id"]

        detail_url = reverse("book-detail", kwargs={"pk": book_id})
        patch_res = self.client.patch(detail_url, {"inventory": 12}, format="json")
        self.assertEqual(patch_res.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_res.data["inventory"], 12)

        del_res = self.client.delete(detail_url)
        self.assertEqual(del_res.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(self.client.get(detail_url).status_code, status.HTTP_404_NOT_FOUND)
