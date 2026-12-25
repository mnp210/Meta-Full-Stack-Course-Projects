from rest_framework import permissions


def is_manager(user) -> bool:
    return bool(user and user.is_authenticated and (user.is_superuser or user.groups.filter(name="Manager").exists()))


def is_delivery_crew(user) -> bool:
    return bool(user and user.is_authenticated and user.groups.filter(name="Delivery crew").exists())


class IsManagerOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return is_manager(request.user)


class IsManager(permissions.BasePermission):
    def has_permission(self, request, view):
        return is_manager(request.user)
