class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }

  get title() {
    return this._title;
  }

  set title(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("Назва має бути непорожнім рядком");
    }
    this._title = value;
  }

  get author() {
    return this._author;
  }

  set author(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("Автор має бути непорожнім рядком");
    }
    this._author = value;
  }

  get year() {
    return this._year;
  }

  set year(value) {
    if (typeof value !== "number" || value <= 0) {
      throw new Error("Рік має бути додатнім числом");
    }
    this._year = value;
  }

  printInfo() {
    console.log(`Title: ${this.title}, Author: ${this.author}, Year: ${this.year}`);
  }

  static findOldestBook(books) {
  return books.reduce((oldest, current) => {
    if (current.year < oldest.year) 
     return current;
    else 
     return oldest;
  });
}
}
module.exports = Book;