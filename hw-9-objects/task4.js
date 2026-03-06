//Завдання 4

const person = {
  firstName: "Anna",
  lastName: "Savchenko",
  age: 25
};

person.email = "anna@hillel.com";

delete person.age;

console.log(person);