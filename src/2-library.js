// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
  constructor(title, author, isbn, isAvailable) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isAvailable = true;
  }
}

class Library {
  #books = [];
  #checkedOut = [];
  constructor(name) {
    this.name = name;
  }

  get Books() {
    return this.#books;
  }

  get CheckedOut() {
    return this.#checkedOut;
  }

  addBook(book) {
    this.#books.push(book);
  }

  checkoutBook(title) {
    let firstBook = this.#books.find((book) => book.title === title);

    if(!firstBook) {
        return false
    }

    let index = this.#books.indexOf(firstBook);
    this.#books.splice(index, 1);
    this.#checkedOut.push(firstBook);
    this.isAvailable = false
    
    return true
  }

  returnBook(title) {
    let firstBook = this.#checkedOut.find((book) => book.title === title);

    if(!firstBook) {
        return false
    }

    let index = this.#checkedOut.indexOf(firstBook);
    this.#checkedOut.splice(index, 1);
    this.#books.push(firstBook);
    this.isAvailable = true
    
    return true
  }
}

module.exports = { Book, Library };
