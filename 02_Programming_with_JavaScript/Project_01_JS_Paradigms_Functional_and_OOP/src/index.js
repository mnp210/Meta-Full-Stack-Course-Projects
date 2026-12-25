const { styleAndCelebrate } = require('./functionalProgramming');
const { intern, manager } = require('./ooprogramming');
const { logDairy, birdCan, animalCan } = require('./iteration');

console.log('=== 1. Functional Programming ===');
styleAndCelebrate('#1d5c63', '#ede6db', '30px', 'Congrats!', 'champions');

console.log('\n=== 2. Object-Oriented Programming ===');
console.log('Intern:', intern());
console.log('Manager:', manager());

console.log('\n=== 3. Array & Object Iteration ===');
logDairy();
birdCan();
animalCan();
