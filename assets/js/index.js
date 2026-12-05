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
         return this._shelfNumber !== null && this._borrowedByUserId === null; 
         
    }

    getRent(id){
        this._shelfNumber = null;
        this._borrowedByUserId = id;
        
    }
}


class User {
  constructor(id, name, surname, address) {
    this._id = id;
    this._name = name;
    this._surname = surname;
    this._address = address;
  }

  getFullName() {
    return `ID: ${this._id} — ${this._name} ${this._surname}`;
  }
}
const book = new Book("Автор", "Название", 2024, 300, 12);
const user = new User(42, "Анна", "Иванова", "Киев");

console.log(book.isVacant()); // true
console.log(book.getRent(user._id)); // true
console.log(book.isVacant()); // false
console.log(user.getFullName()); // ID: 42 — Анна Иванова
class Animal {
  hunting() {
    console.log("Зараз дожену здобич");
  }

  growl() {
    console.log("Грррррр");
  }
}

class Tiger extends Animal {
  hunting() {
    console.log("Тигр з’їсть тебе");
  }

  growl() {
    console.log("Тигр гарчить: Р-р-р!");
  }
}

class Wolf extends Animal {
  hunting() {
    console.log("Вовк наздожене здобич");
  }

  growl() {
    console.log("Вовк виє: Ау-у-у!");
  }
}

const tiger1 = new Tiger();
const tiger2 = new Tiger();
const wolf1 = new Wolf();
const wolf2 = new Wolf();

tiger1.hunting(); // Метод Tiger
tiger2.growl(); // Метод Tiger
wolf1.hunting(); // Метод Wolf
wolf2.growl(); // Метод Wolf

