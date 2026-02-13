// Завдання 4: Обчислення площі та об'єму

  // Завдання 4.1

let radiusCircle = 5;
let areaCircle = Math.PI * radiusCircle ** 2;

areaCircle = areaCircle.toFixed(2);

console.log("Площа кола:", areaCircle);

  // Завдання 4.2

let length = 10;
let width = 4;
let areaRectangle = length * width;

areaRectangle = areaRectangle.toFixed(2);

console.log("Площа прямокутника:", areaRectangle);

  // Завдання 4.3

let radiusCylinder = 3;
let height = 7;
let volumeCylinder = Math.PI * radiusCylinder ** 2 * height;

volumeCylinder = volumeCylinder.toFixed(2);

console.log("Об'єм циліндра:", volumeCylinder);