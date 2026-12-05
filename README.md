Завдання 1. Проєктування бібліотеки
Створіть клас Book для опису книги. Книга має такі властивості:
- автор;
- назва;
- рік написання;
- кількість сторінок;
- номер полиці;
- ID користувача, який узяв книгу.
Книга може перебувати на полиці або бути виданою користувачеві. Якщо книгу видано, її номер полиці має дорівнювати null, а властивість ID користувача має містити ID читача. Якщо книга вільна, вона має мати цілий номер полиці, а ID користувача має дорівнювати null.

Передбачте два методи екземпляра класу Book:
- isVacant() — повертає true, якщо книга стоїть на полиці й доступна для видачі.
- getRent(id) — приймає ID користувача та видає йому книгу: встановлює номер полиці в null, а ID користувача — у значення переданого аргументу.
Також створіть клас User для опису користувача бібліотеки. Він має такі властивості:
- ID;
- ім’я;
- прізвище;
- адреса проживання.
Завдання 2. Наслідування та перевизначення методів
Створіть батьківський клас для опису абстрактної тварини, а також класи Tiger і Wolf, які його розширюють.

Батьківський клас має містити методи:
- hunting() — виводить у консоль повідомлення про полювання, наприклад: «Зараз дожену здобич».
- growl() — виводить у консоль звук гарчання, наприклад: «Гр-р-р-р».
У класах Tiger і Wolf реалізуйте однойменні методи по-своєму, щоб їхні повідомлення відрізнялися від повідомлень батьківського класу. Наприклад, метод hunting() класу Tiger може виводити: «Тигр з’їсть тебе».

Створіть кілька екземплярів класів Tiger і Wolf та викличте їхні методи. Перевірте, чи викликаються перевизначені методи класів-нащадків або методи батьківського класу.
EN
Task 1. Library Design
Create a Book class to represent a book. Each book should have the following properties:
- author;
- title;
- year written;
- number of pages;
- shelf number;
- ID of the user who borrowed the book.
A book can either be on a shelf or be checked out to a user. If it has been checked out, its shelf number must be null, and the user ID property must contain the reader’s ID. If the book is available, it must have an integer shelf number, and the user ID must be null.

Add the following instance methods to the Book class:
- isVacant() — returns true if the book is on a shelf and available to borrow.
- getRent(id) — accepts a user ID and checks out the book to that user by setting the shelf number to null and the user ID to the value passed as an argument.
Also create a User class to represent a library user. It should have the following properties:
- ID;
- first name;
- last name;
- residential address.
Task 2. Inheritance and Method Overriding
Create a parent class to represent an abstract animal, along with Tiger and Wolf classes that extend it.

The parent class should have the following methods:
- hunting() — prints a hunting-related message to the console, such as: “I’m going to catch my prey.”
- growl() — prints a growling sound to the console, such as: “Grrrr.”
Implement the same methods in the Tiger and Wolf classes, with behavior specific to each animal. For example, the Tiger class’s hunting() method could print: “The tiger will eat you.”

Create several instances of Tiger and Wolf, then call their methods. Check whether the overridden methods in the child classes or the methods in the parent class are called.
