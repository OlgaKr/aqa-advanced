// Завдання 3: Генерація таблиці множення

const number = 5;

// Цикл for
console.log("Цикл for:");

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

// Цикл while
console.log("\nЦикл while:");

let j = 1;

while (j <= 10) {
    console.log(`${number} x ${j} = ${number * j}`);
    j++;
}