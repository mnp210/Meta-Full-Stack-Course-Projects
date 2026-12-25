def word_count(sentence: str) -> int:
    if not isinstance(sentence, str):
        raise TypeError("sentence must be a string")
    words = sentence.split()
    return len(words)


def char_count(sentence: str) -> int:
    if not isinstance(sentence, str):
        raise TypeError("sentence must be a string")
    return len(sentence)


def first_char(sentence: str) -> str:
    if not isinstance(sentence, str):
        raise TypeError("sentence must be a string")
    stripped = sentence.strip()
    if not stripped:
        raise ValueError("sentence cannot be empty")
    return stripped[0]


def last_char(sentence: str) -> str:
    if not isinstance(sentence, str):
        raise TypeError("sentence must be a string")
    stripped = sentence.strip()
    if not stripped:
        raise ValueError("sentence cannot be empty")
    return stripped[-1]


if __name__ == "__main__":
    alpha = "Checking the length & structure of the sentence."
    print("Words:", word_count(alpha))
    print("Chars:", char_count(alpha))
    print("First:", first_char(alpha), "Last:", last_char(alpha))
