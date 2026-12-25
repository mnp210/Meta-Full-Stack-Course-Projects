import pytest
from src import spellcheck

ALPHA = "Checking the length & structure of the sentence."
BETA = "This sentence should fail the length check"


def test_length():
    assert spellcheck.word_count(ALPHA) < 10
    assert spellcheck.char_count(ALPHA) < 50


def test_struc():
    assert spellcheck.first_char(ALPHA).isupper()
    assert spellcheck.last_char(ALPHA) == "."


def test_edge_cases():
    assert spellcheck.word_count("   ") == 0
    assert spellcheck.char_count("") == 0
    assert spellcheck.word_count(BETA) == 7
    with pytest.raises(ValueError):
        spellcheck.first_char("   ")
    with pytest.raises(TypeError):
        spellcheck.word_count(123)
