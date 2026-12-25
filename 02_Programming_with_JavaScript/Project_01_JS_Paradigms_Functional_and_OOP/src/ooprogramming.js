class Person {
  constructor(name = 'Tom', age = 20, energy = 100) {
    this.name = name;
    this.age = age;
    this.energy = energy;
  }

  sleep() {
    this.energy += 10;
    return this.energy;
  }

  doSomethingFun() {
    this.energy = Math.max(0, this.energy - 10);
    return this.energy;
  }
}

class Worker extends Person {
  constructor(name = 'Tom', age = 20, energy = 100, xp = 0, hourlyWage = 10) {
    super(name, age, energy);
    this.xp = xp;
    this.hourlyWage = hourlyWage;
  }

  goToWork() {
    this.xp += 10;
    return this.xp;
  }
}

function intern() {
  const internObj = new Worker('Bob', 21, 110, 0, 10);
  internObj.goToWork();
  return internObj;
}

function manager() {
  const managerObj = new Worker('Alice', 30, 120, 100, 30);
  managerObj.doSomethingFun();
  return managerObj;
}

module.exports = { Person, Worker, intern, manager };
