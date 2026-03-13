const Book = require("./Book");
const EBook = require("./EBook");

const book1 = new Book("Тіні забутих предків", "Михайло Коцюбинський", 1911);
const book2 = new Book("Кайдашева сім'я", "Іван Нечуй-Левицький", 1879);

const ebook1 = new EBook("Лісова пісня", "Леся Українка", 1911, "PDF");

book1.printInfo();
book2.printInfo();
ebook1.printInfo();

book1.title = "Тіні забутих предків (оновлене видання)";
console.log("Updated title:", book1.title);

const books = [book1, book2, ebook1];

const oldestBook = Book.findOldestBook(books);
console.log("Oldest book:");
oldestBook.printInfo();

const ebookFromBook = EBook.createFromBook(book2, "EPUB");
ebookFromBook.printInfo();