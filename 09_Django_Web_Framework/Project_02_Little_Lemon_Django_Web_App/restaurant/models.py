from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Booking(models.Model):
    first_name = models.CharField(max_length=200)
    last_name = models.CharField(max_length=200)
    guest_number = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(20)]
    )
    comment = models.CharField(max_length=1000, blank=True)

    def __str__(self) -> str:
        return f"{self.first_name} {self.last_name} ({self.guest_number} guests)"


class Menu(models.Model):
    name = models.CharField(max_length=200, unique=True)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    menu_item_description = models.TextField(max_length=1000, default="")

    class Meta:
        ordering = ["name"]

    def __str__(self) -> str:
        return f"{self.name} (${self.price})"
