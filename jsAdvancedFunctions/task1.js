// Завдання 1: handleNum with callbacks

function handleEven() {
    console.log("Number is even");
}

function handleOdd() {
    console.log("Number is odd");
}

function handleNum(number, evenCallback, oddCallback) {
    if (number % 2 === 0) {
        evenCallback();
    } else {
        oddCallback();
    }
}

handleNum(4, handleEven, handleOdd);
handleNum(7, handleEven, handleOdd);