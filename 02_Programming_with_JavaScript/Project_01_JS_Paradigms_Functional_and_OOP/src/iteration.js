const dairy = ['cheese', 'sour cream', 'milk', 'yogurt', 'ice cream', 'milkshake'];

function logDairy(items = dairy) {
  const lines = [];
  for (const item of items) {
    console.log(item);
    lines.push(item);
  }
  return lines;
}

const animal = {
  canJump: true,
};

const bird = Object.create(animal);
bird.canFly = true;
bird.hasFeathers = true;

function birdCan(target = bird) {
  const lines = [];
  for (const key of Object.keys(target)) {
    const line = `${key}: ${target[key]}`;
    console.log(line);
    lines.push(line);
  }
  return lines;
}

function animalCan(target = bird) {
  const lines = [];
  for (const key in target) {
    const line = `${key}: ${target[key]}`;
    console.log(line);
    lines.push(line);
  }
  return lines;
}

module.exports = { dairy, animal, bird, logDairy, birdCan, animalCan };
