# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. Composition - A house has a room 
2. Inheritance - A bicycle is a vehicle
3. Composition - A school has teacher
4. Inheritance - A penguin is a type of bird
5. Composition - An order has a list of items
6. Inheritance - A checking account is a type of bank account

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) The purpose of making a **property** **private** is if you don't want that property to be accessed and mutated outside of the **object** the property was made in. For example, If you had a `Students` **class** that contained student grades as a property, you'd want to make that private and make a method such as `changeGrade(number)` to change the grades yourself instead of making it accessible for users that'd want to change their grade.  

b) Having both `books` and `checkedOut` as private makes sense because we wouldn't want just anyone to be able to add their own books or remove books from the books array. You also wouldn't want anyone to be able to make it to where any book is labeled "checkedOut" without anyone paying for it.

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.#balance -= this.#balance < amount ? this.#balance : this.#balance -= amount;
    this.#transactions.push({ type: 'withdrawal', amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
account.transactions = [];   // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:
   - Private properties where appropriate
   - Getter methods to access private data
   - Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) Both balance and transacations properties should be made private because we don't want anyone giving themselves infinite wealth by changing the balance class or removing their transacations history.

b) Your rewritten class...

```js
// Write your fixed BankAccount class here
class BankAccount {
    #balance
    #transactions = []
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }
  
  get Balance() {
      return this.#balance
  }
  
  get Transactions() {
      return this.#transactions
  }

  deposit(amount) {
    this.#balance += amount;
    this.#transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.#balance -= amount;
    this.#transactions.push({ type: 'withdrawal', amount });
  }
}
```

c) The logic flaw with the withdraw code is that there was no accounting for if the person withdrawed more money then they had.
