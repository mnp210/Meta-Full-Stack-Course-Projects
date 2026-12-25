from __future__ import annotations

MENU = {
    1: {"name": "espresso", "price": 1.99},
    2: {"name": "coffee", "price": 2.50},
    3: {"name": "cake", "price": 2.79},
    4: {"name": "soup", "price": 4.50},
    5: {"name": "sandwich", "price": 4.99},
}


def calculate_subtotal(order: list[dict]) -> float:
    return round(sum(item["price"] for item in order), 2)


def calculate_tax(subtotal: float, rate: float = 0.15) -> float:
    if subtotal < 0:
        raise ValueError("Subtotal cannot be negative.")
    return round(subtotal * rate, 2)


def summarize_order(order: list[dict]) -> tuple[list[str], float]:
    subtotal = calculate_subtotal(order)
    tax = calculate_tax(subtotal)
    total = round(subtotal + tax, 2)
    names = [item["name"] for item in order]
    return names, total


def generate_menu_comprehensions(menu: dict[int, dict] = MENU) -> dict:
    """Demonstrate list, dictionary, and set comprehensions over menu items."""
    item_names = [details["name"].title() for details in menu.values()]
    price_lookup = {details["name"]: details["price"] for details in menu.values()}
    premium_items = [details["name"] for details in menu.values() if details["price"] >= 3.00]
    price_tiers = {"budget" if d["price"] < 3.0 else "entree" for d in menu.values()}
    return {
        "item_names": item_names,
        "price_lookup": price_lookup,
        "premium_items": premium_items,
        "price_tiers": price_tiers,
    }


def build_order_from_ids(item_ids: list[int], menu: dict[int, dict] = MENU) -> list[dict]:
    order = []
    for item_id in item_ids:
        if item_id not in menu:
            raise KeyError(f"Menu ID {item_id} does not exist.")
        order.append(menu[item_id])
    return order


if __name__ == "__main__":
    sample_order = build_order_from_ids([1, 3, 5])
    names, total = summarize_order(sample_order)
    print("Ordered items:", names)
    print(f"Total with 15% tax: ${total:.2f}")
    comp = generate_menu_comprehensions()
    print("Premium items (>= $3.00):", comp["premium_items"])
