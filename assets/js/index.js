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

