// Завдання 2: Конкатенація радків та шаблонний рядок

let name1 = "Olga";
let name2 = "Anna";

let greeting1 = "Hello, " + name1 + " and " + name2 + "!";

console.log("Concatenation:", greeting1);

let greeting2 = `Hello, ${name1} and ${name2}!`;

console.log("Template literal:", greeting2);