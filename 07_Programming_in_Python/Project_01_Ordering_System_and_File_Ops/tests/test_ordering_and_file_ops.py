from pathlib import Path
import pytest

from src.ordering_system import (
    build_order_from_ids,
    calculate_subtotal,
    calculate_tax,
    generate_menu_comprehensions,
    summarize_order,
)
from src.file_ops import (
    read_even_numbered_lines,
    read_file,
    read_file_in_reverse,
    read_file_into_list,
    write_first_line_to_file,
)


def test_ordering_calculations():
    order = build_order_from_ids([1, 2, 5])
    subtotal = calculate_subtotal(order)
    assert subtotal == 9.48
    assert calculate_tax(subtotal) == 1.42
    names, total = summarize_order(order)
    assert names == ["espresso", "coffee", "sandwich"]
    assert total == 10.90


def test_ordering_invalid_inputs():
    with pytest.raises(KeyError):
        build_order_from_ids([99])
    with pytest.raises(ValueError):
        calculate_tax(-5)


def test_comprehensions():
    comp = generate_menu_comprehensions()
    assert comp["price_lookup"]["cake"] == 2.79
    assert comp["premium_items"] == ["soup", "sandwich"]
    assert comp["price_tiers"] == {"budget", "entree"}


def test_file_operations(tmp_path: Path):
    sample = Path(__file__).resolve().parent.parent / "data" / "sample_text.txt"
    content = read_file(sample)
    assert "Little Lemon" in content

    lines = read_file_into_list(sample)
    assert len(lines) == 4

    evens = read_even_numbered_lines(sample)
    assert len(evens) == 2
    assert evens[0].startswith("Line 2:")

    reversed_lines = read_file_in_reverse(sample)
    assert reversed_lines[0].startswith("Line 4:")

    out_file = tmp_path / "first_line.txt"
    first = write_first_line_to_file(content, out_file)
    assert out_file.read_text(encoding="utf-8") == first
    assert first.startswith("Line 1:")
