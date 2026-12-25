from __future__ import annotations

from pathlib import Path


def read_file(file_name: str | Path) -> str:
    with open(file_name, "r", encoding="utf-8") as file:
        return file.read()


def read_file_into_list(file_name: str | Path) -> list[str]:
    with open(file_name, "r", encoding="utf-8") as file:
        return file.readlines()


def write_first_line_to_file(file_contents: str, output_filename: str | Path) -> str:
    first_line = file_contents.splitlines()[0] if file_contents else ""
    with open(output_filename, "w", encoding="utf-8") as out_file:
        out_file.write(first_line)
    return first_line


def read_even_numbered_lines(file_name: str | Path) -> list[str]:
    lines = read_file_into_list(file_name)
    return [line for idx, line in enumerate(lines, start=1) if idx % 2 == 0]


def read_file_in_reverse(file_name: str | Path) -> list[str]:
    lines = read_file_into_list(file_name)
    return list(reversed(lines))
