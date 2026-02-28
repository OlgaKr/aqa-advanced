// Завдання 2: Recursive countdown

function recursiveCounter(num) {
    if (num <= 0) {
        console.log("Done");
        return;
    }

    console.log(num);
    recursiveCounter(num - 1);
}

recursiveCounter(5);