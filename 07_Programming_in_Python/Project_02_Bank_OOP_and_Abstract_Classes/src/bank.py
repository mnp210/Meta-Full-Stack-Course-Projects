from abc import ABC, abstractmethod


class Bank(ABC):
    """Abstract base class defining the bank contract."""

    def basicinfo(self) -> str:
        msg = "This is a generic bank"
        print(msg)
        return msg

    @abstractmethod
    def withdraw(self, amount: float) -> float:
        pass


class Swiss(Bank):
    """Concrete Swiss Bank implementation."""

    def __init__(self, bal: float = 1000.0):
        if bal < 0:
            raise ValueError("Initial balance cannot be negative.")
        self.bal = float(bal)
        self.transactions: list[str] = []

    def basicinfo(self) -> str:
        msg = f"This is the Swiss Bank\nSwiss Bank: {self.bal:.2f}"
        print("This is the Swiss Bank")
        return f"Swiss Bank: {self.bal:.2f}"

    def deposit(self, amount: float) -> float:
        if amount <= 0:
            raise ValueError("Deposit amount must be positive.")
        self.bal = round(self.bal + amount, 2)
        self.transactions.append(f"DEPOSIT +{amount:.2f} -> {self.bal:.2f}")
        return self.bal

    def withdraw(self, amount: float) -> float:
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive.")
        if amount > self.bal:
            print("Insufficient funds")
            return self.bal
        self.bal = round(self.bal - amount, 2)
        self.transactions.append(f"WITHDRAW -{amount:.2f} -> {self.bal:.2f}")
        print(f"Withdrawn amount: {amount}")
        print(f"New Balance: {self.bal}")
        return self.bal


if __name__ == "__main__":
    s = Swiss()
    print(s.basicinfo())
    s.withdraw(30)
    s.withdraw(1000)
    s.deposit(250)
    print("Transactions:", s.transactions)
