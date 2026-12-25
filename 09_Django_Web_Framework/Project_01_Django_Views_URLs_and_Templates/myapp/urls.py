from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
    path("drinks/<str:drink_name>/", views.drinks, name="drink_detail"),
    path("menu/<str:category>/", views.menu_by_category, name="menu_category"),
]
