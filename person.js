class Person {
  constructor(name) {
    this.name = name;
  }

  callMyName() {
    return `Olá ${this.name}`;
  }
}

module.exports = {
  Person,
};
