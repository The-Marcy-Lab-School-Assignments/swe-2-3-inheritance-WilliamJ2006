class Quadrilateral {
  constructor(side1, side2, side3, side4) {
    this.side1 = side1;
    this.side2 = side2;
    this.side3 = side3;
    this.side4 = side4;
  }
  getPerimeter() {
    return (this.side1 + this.side2 + this.side3 + this.side4);
  }
}

class Rectangle extends Quadrilateral {
  constructor(length, width) {
    super(length, width, length, width);
    this.length = length;
    this.width = width;
  }
  getArea() {
    return this.length * this.width;
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
    this.side = side;
  }
  getDiagonal() {
    return this.side * Math.sqrt(2);
  }
}

/* Be creative with this one! */
class Person {
  #friends = [];
  static #people = [];
  constructor(name, age, isWorking, school, job) {
    this.name = name[0].toUpperCase() + name.slice(1).toLowerCase();
    this.age = age;
    isWorking ? this.isWorking = isWorking : this.isWorking = false;
    this.school = school;
    this.job = job;
    Person.#people.push(this);
  }
  addFriends(...names) {
    for (let name of names) {
      name = name[0].toUpperCase() + name.slice(1).toLowerCase();
      if (this.#friends.includes(name)) {
        console.log(`${this.name} is already friends with ${name}!`)
      } else {
        this.#friends.push(name);
        console.log(`${this.name} is now friends with ${name}!`);
      }
    }
  }
  removeFriends(...names) {
    for (let name of names) {
      name = name[0].toUpperCase() + name.slice(1).toLowerCase();
      if (this.#friends.includes(name)) {
        this.#friends.splice(this.#friends.indexOf(name), 1)
        console.log(`${this.name} is no longer friends with ${name}!`);
      } else {
        console.log(`${this.name} isn't friends with ${name} yet!`);
      }
    }
  }
  changeJob(jobName) {
    if (!jobName) {
      this.isWorking = false;
    } else {
      this.job = jobName;
      this.isWorking = true;
    }
  }
  static find(...attributes) {
    return Person.#people.filter(person => attributes.every(attribute => Object.values(person).includes(attribute)));
  }
  // static find(property, value) {
  //   return Person.#people.filter(person => person[property] === value);
  // }
  static list() {
    return [...Person.#people];
  }
};

module.exports = {
  Quadrilateral,
  Rectangle,
  Square,
  Person,
};
