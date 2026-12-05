class Book {
    constructor(author, title, yearWritten, pageCount, shelfNumber, borrowedByUserId = null){
        this._author = author;
        this._title = title;
        this._yearWritten = yearWritten;
        this._pageCount = pageCount;
        this._shelfNumber = shelfNumber;
        this._borrowedByUserId = borrowedByUserId;
    }
    isVacant() {
        console.log(`Book is on ${this._shelfNumber}`);
         return this._shelfNumber !== null && this._borrowedByUserId === null; 
         
    }

    getRent(id){
        this._shelfNumber = null;
        this._borrowedByUserId = id;
        console.log(`Book is reading by ${this.borrowedByUserId}`);
    }
}

const book = new Book("Автор", "Название", 2024, 300, 12);

console.log(book.isVacant()); // true

book.getRent(42);

console.log(book._shelfNumber);       // null
console.log(book._borrowedByUserId);  // 42
console.log(book.isVacant());         // false
