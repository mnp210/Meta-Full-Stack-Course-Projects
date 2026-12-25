from django.http import Http404
from django.shortcuts import render

DRINKS = {
    "mocha": "Mocha is a rich blend of espresso, steamed milk, and dark cocoa.",
    "tea": "Tea is freshly brewed from organic Mediterranean mint and chamomile leaves.",
    "lemonade": "House-pressed lemonade infused with rosemary and sparkling water.",
}

MENU_CATEGORIES = {
    "appetizers": ["Bruschetta", "Olive Tapenade", "Hummus Trio"],
    "mains": ["Grilled Sea Bass", "Lemon Herb Chicken", "Eggplant Moussaka"],
    "desserts": ["Baklava", "Lemon Sorbet", "Greek Yogurt Honey Parfait"],
}


def home(request):
    return render(request, "home.html", {"drinks": list(DRINKS.keys()), "categories": list(MENU_CATEGORIES.keys())})


def about(request):
    return render(
        request,
        "about.html",
        {
            "about_text": "Little Lemon is a family-owned Mediterranean restaurant combining traditional recipes with modern hospitality."
        },
    )


def drinks(request, drink_name):
    key = drink_name.lower()
    if key not in DRINKS:
        raise Http404(f"Drink '{drink_name}' is not on the menu.")
    return render(
        request,
        "drink_detail.html",
        {"drink_name": key.title(), "description": DRINKS[key]},
    )


def menu_by_category(request, category):
    key = category.lower()
    if key not in MENU_CATEGORIES:
        raise Http404(f"Menu category '{category}' not found.")
    return render(
        request,
        "menu_category.html",
        {"category": key.title(), "items": MENU_CATEGORIES[key]},
    )
