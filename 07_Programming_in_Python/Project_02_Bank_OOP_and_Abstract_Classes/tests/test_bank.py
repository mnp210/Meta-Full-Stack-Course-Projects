import pytest
from src.bank import Bank, Swiss


def test_bank_cannot_be_instantiated_directly():
    with pytest.raises(TypeError):
        Bank()


def test_swiss_initial_state_and_basicinfo():
    swiss = Swiss()
    assert swiss.basicinfo() == "Swiss Bank: 1000.00"


def test_swiss_withdraw_and_insufficient_funds():
    swiss = Swiss()
    assert swiss.withdraw(30) == 970.0
    assert swiss.withdraw(1000) == 970.0


def test_swiss_deposit_and_invalid_amounts():
    swiss = Swiss(500)
    assert swiss.deposit(125.5) == 625.5
    with pytest.raises(ValueError):
        swiss.deposit(0)
    with pytest.raises(ValueError):
        swiss.withdraw(-10)
    with pytest.raises(ValueError):
        Swiss(-1)
