from decimal import Decimal
from django.contrib.auth.models import Group, User
from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Cart, Category, MenuItem, Order, OrderItem
from .permissions import IsManager, IsManagerOrReadOnly, is_delivery_crew, is_manager
from .serializers import (
    CartSerializer,
    CategorySerializer,
    MenuItemSerializer,
    OrderSerializer,
    UserSerializer,
)


class UserRegistrationOrProfileView(APIView):
    def get_permissions(self):
        if self.request.method == "POST":
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def get(self, request):
        return Response(
            {"id": request.user.id, "username": request.user.username, "email": request.user.email}
        )

    def post(self, request):
        serializer = UserSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(
            {"id": user.id, "username": user.username, "email": user.email},
            status=status.HTTP_201_CREATED,
        )


class CategoryListCreateView(generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsManagerOrReadOnly]


class MenuItemListCreateView(generics.ListCreateAPIView):
    serializer_class = MenuItemSerializer
    permission_classes = [IsManagerOrReadOnly]
    search_fields = ["title", "category__title"]
    ordering_fields = ["price", "title", "id"]

    def get_queryset(self):
        qs = MenuItem.objects.select_related("category").all()
        category_slug = self.request.query_params.get("category")
        if category_slug:
            qs = qs.filter(category__slug=category_slug)
        featured = self.request.query_params.get("featured")
        if featured in ("true", "false"):
            qs = qs.filter(featured=(featured == "true"))
        return qs


class MenuItemDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = MenuItem.objects.select_related("category").all()
    serializer_class = MenuItemSerializer
    permission_classes = [IsManagerOrReadOnly]


class GroupUserManagementView(APIView):
    permission_classes = [IsManager]
    group_name = ""

    def _get_group(self):
        group, _ = Group.objects.get_or_create(name=self.group_name)
        return group

    def get(self, request):
        group = self._get_group()
        users = group.user_set.all().values("id", "username", "email")
        return Response(list(users))

    def post(self, request):
        username = request.data.get("username")
        if not username:
            return Response({"detail": "username is required."}, status=status.HTTP_400_BAD_REQUEST)
        user = get_object_or_404(User, username=username)
        self._get_group().user_set.add(user)
        return Response({"detail": f"{user.username} added to {self.group_name}."}, status=status.HTTP_201_CREATED)

    def delete(self, request, user_id=None):
        user = get_object_or_404(User, pk=user_id)
        self._get_group().user_set.remove(user)
        return Response(status=status.HTTP_200_OK)


class ManagerGroupView(GroupUserManagementView):
    group_name = "Manager"


class DeliveryCrewGroupView(GroupUserManagementView):
    group_name = "Delivery crew"


class CartView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        items = Cart.objects.select_related("menuitem").filter(user=request.user)
        return Response(CartSerializer(items, many=True).data)

    def post(self, request):
        serializer = CartSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        menuitem = serializer.validated_data["menuitem"]
        quantity = serializer.validated_data["quantity"]
        unit_price = menuitem.price
        line_price = (unit_price * Decimal(quantity)).quantize(Decimal("0.01"))

        cart_item, created = Cart.objects.update_or_create(
            user=request.user,
            menuitem=menuitem,
            defaults={"quantity": quantity, "unit_price": unit_price, "price": line_price},
        )
        code = status.HTTP_201_CREATED if created else status.HTTP_200_OK
        return Response(CartSerializer(cart_item).data, status=code)

    def delete(self, request):
        Cart.objects.filter(user=request.user).delete()
        return Response(status=status.HTTP_200_OK)


class OrderListCreateView(generics.ListCreateAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]
    ordering_fields = ["date", "total", "status"]

    def get_queryset(self):
        user = self.request.user
        base = Order.objects.prefetch_related("items__menuitem").select_related("user", "delivery_crew")
        if is_manager(user):
            return base.all()
        if is_delivery_crew(user):
            return base.filter(delivery_crew=user)
        return base.filter(user=user)

    @transaction.atomic
    def create(self, request, *args, **kwargs):
        cart_items = list(Cart.objects.select_related("menuitem").filter(user=request.user))
        if not cart_items:
            return Response(
                {"detail": "Cannot place an order with an empty cart."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        total = sum((item.price for item in cart_items), Decimal("0.00"))
        order = Order.objects.create(user=request.user, total=total, status=False)
        OrderItem.objects.bulk_create(
            [
                OrderItem(
                    order=order,
                    menuitem=item.menuitem,
                    quantity=item.quantity,
                    unit_price=item.unit_price,
                    price=item.price,
                )
                for item in cart_items
            ]
        )
        Cart.objects.filter(user=request.user).delete()
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class OrderDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk):
        order = get_object_or_404(Order.objects.prefetch_related("items__menuitem"), pk=pk)
        if not (is_manager(request.user) or order.user_id == request.user.id or order.delivery_crew_id == request.user.id):
            return Response(status=status.HTTP_403_FORBIDDEN)
        return Response(OrderSerializer(order).data)

    def patch(self, request, pk):
        order = get_object_or_404(Order, pk=pk)
        if is_manager(request.user):
            allowed = {"delivery_crew", "status"}
            payload = {k: v for k, v in request.data.items() if k in allowed}
            serializer = OrderSerializer(order, data=payload, partial=True)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data)

        if is_delivery_crew(request.user) and order.delivery_crew_id == request.user.id:
            if set(request.data.keys()) - {"status"}:
                return Response(
                    {"detail": "Delivery crew may only update order status."},
                    status=status.HTTP_403_FORBIDDEN,
                )
            serializer = OrderSerializer(order, data={"status": request.data.get("status")}, partial=True)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data)

        return Response(status=status.HTTP_403_FORBIDDEN)

    def delete(self, request, pk):
        if not is_manager(request.user):
            return Response(status=status.HTTP_403_FORBIDDEN)
        order = get_object_or_404(Order, pk=pk)
        order.delete()
        return Response(status=status.HTTP_200_OK)
