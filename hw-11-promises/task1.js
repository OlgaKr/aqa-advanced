function printTextWithDelay(text, delay) {
  setTimeout(() => {
    console.log(text);
  }, delay);
}

printTextWithDelay("Some text after 2 seconds", 2000);