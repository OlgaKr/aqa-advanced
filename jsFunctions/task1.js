// Завдання 1

// Function Declaration
function calcArea(width, height) {
    return width * height;
}

const result1 = calcArea(5, 10);
console.log("Function Declaration:", result1);

// Function Expression
const calcArea2 = function (width, height) {
    return width * height;
};

const result2 = calcArea2(5, 10);
console.log("Function Expression:", result2);

// Arrow Function
const calcArea3 = (width, height) => {
    return width * height;
};

const result3 = calcArea3(5, 10);
console.log("Arrow Function:", result3);