from django.urls import path
from rest_framework.authtoken.views import obtain_auth_token

from . import views

urlpatterns = [
    path("users/", views.UserRegistrationOrProfileView.as_view(), name="users"),
    path("token/login/", obtain_auth_token, name="token-login"),
    path("categories/", views.CategoryListCreateView.as_view(), name="categories"),
    path("menu-items/", views.MenuItemListCreateView.as_view(), name="menu-items"),
    path("menu-items/<int:pk>/", views.MenuItemDetailView.as_view(), name="menu-item-detail"),
    path("groups/manager/users/", views.ManagerGroupView.as_view(), name="manager-users"),
    path("groups/manager/users/<int:user_id>/", views.ManagerGroupView.as_view(), name="manager-user-detail"),
    path("groups/delivery-crew/users/", views.DeliveryCrewGroupView.as_view(), name="delivery-users"),
    path("groups/delivery-crew/users/<int:user_id>/", views.DeliveryCrewGroupView.as_view(), name="delivery-user-detail"),
    path("cart/menu-items/", views.CartView.as_view(), name="cart"),
    path("orders/", views.OrderListCreateView.as_view(), name="orders"),
    path("orders/<int:pk>/", views.OrderDetailView.as_view(), name="order-detail"),
]
