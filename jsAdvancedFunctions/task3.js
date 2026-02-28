// Завдання 3: divide function with validation

function divide(numerator, denominator) {

    if (typeof numerator !== "number" || typeof denominator !== "number") {
        throw new Error("Обидва аргументи повинні бути числа");
    }

    if (denominator === 0) {
        throw new Error("Не можна ділити на нуль");
    }

    return numerator / denominator;
}

// Тести

try {
    console.log(divide(10, 2));
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Робота завершена");
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Робота завершена");
}

try {
    console.log(divide(10, "a"));
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Робота завершена");
}