//Завдання 5

const users = [
  {
    name: "Olga",
    email: "olga@example.com",
    age: 25
  },
  {
    name: "Anna",
    email: "anna@example.com",
    age: 30
  },
  {
    name: "Ivan",
    email: "ivan@example.com",
    age: 28
  }
];

for (const { name, email, age } of users) {
  console.log(`Name: ${name}, Email: ${email}, Age: ${age}`);
}