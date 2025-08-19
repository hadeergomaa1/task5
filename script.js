let cart = ["Shoes", "Bag"];
cart.push("Watch");
console.log(cart);

cart = [...cart, "DISCOUNT10"]; 
console.log(cart);

const fixedCart = ["Shoes", "Bag"];
fixedCart.push("Watch");
console.log(fixedCart);

const calculateTax = (price) => price + price * 0.15;
console.log(calculateTax(100));
console.log(calculateTax(250));
console.log(calculateTax(500));

function studentResult(name, grade) {
  console.log(`Student ${name} has scored ${grade}% in the final exam.`);
}
studentResult("Sara", 90);

function applyDiscount(price, discount = 0.1) {
  return price - price * discount;
}
console.log(applyDiscount(200));
console.log(applyDiscount(200, 0.2));

const book = { title: "Book", author: "John Doe", price: 200 };
const { title, price } = book;
console.log(`The book "${title}" costs ${price} EGP`);

const arr1 = ["Math", "English"];
const arr2 = ["Science", "History"];
const subjects = [...arr1, ...arr2, "PE"];
console.log(subjects);

function maxNumber(...nums) {
  return Math.max(...nums);
}
console.log(maxNumber(5, 10, 3, 20, 15));

const student = {
  name: "Omar",
  grade: "A",
  introduce() {
    console.log(`Hi, I'm ${this.name} and my grade is ${this.grade}`);
  }
};
student.introduce();

class BankAccount {
  constructor(balance = 0) {
    this.balance = balance;
  }
  deposit(amount) {
    this.balance += amount;
    console.log(`Deposited: ${amount}, New Balance: ${this.balance}`);
  }
  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Insufficient funds");
    } else {
      this.balance -= amount;
      console.log(`Withdrew: ${amount}, New Balance: ${this.balance}`);
    }
  }
}

const account = new BankAccount(100);
account.deposit(50);
account.withdraw(30);
account.withdraw(200);

function fetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Ali" });
    }, 1500);
  });
}

fetchUser().then((user) => {
  console.log(`User found: ${user.name}`);
});
