from django.contrib import admin
from .models import Cart, Category, MenuItem, Order, OrderItem

admin.site.register([Category, MenuItem, Cart, Order, OrderItem])
