const { consoleStyler, celebrateStyler, styleAndCelebrate } = require('../src/functionalProgramming');
const { Person, Worker, intern, manager } = require('../src/ooprogramming');
const { logDairy, birdCan, animalCan } = require('../src/iteration');

describe('Functional Programming Lab', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('consoleStyler formats message and CSS string', () => {
    const res = consoleStyler('#1d5c63', '#ede6db', '40px', 'Congrats!');
    expect(res.message).toBe('%cCongrats!');
    expect(res.style).toBe('color: #1d5c63;background: #ede6db;font-size: 40px;');
  });

  test('consoleStyler rejects empty text', () => {
    expect(() => consoleStyler('#000', '#fff', '12px', '')).toThrow(TypeError);
  });

  test('celebrateStyler handles birthday, champions, and fallback reasons', () => {
    expect(celebrateStyler('birthday').message).toBe('%cHappy birthday');
    expect(celebrateStyler('champions').message).toBe('%cCongrats on the title!');
    expect(celebrateStyler('graduation').message).toBe('%cCelebrate every milestone!');
  });

  test('styleAndCelebrate composes both stylers', () => {
    const result = styleAndCelebrate('ef7c8e', 'fae8e0', '30px', 'You made it!', 'champions');
    expect(result.styled.message).toBe('%cYou made it!');
    expect(result.celebrated.message).toBe('%cCongrats on the title!');
  });
});

describe('OOP Lab', () => {
  test('Person sleep and doSomethingFun adjust energy safely', () => {
    const person = new Person('Sam', 25, 10);
    expect(person.doSomethingFun()).toBe(0);
    expect(person.doSomethingFun()).toBe(0);
    expect(person.sleep()).toBe(10);
  });

  test('intern creates Worker Bob and increments xp to 10', () => {
    const bob = intern();
    expect(bob).toBeInstanceOf(Worker);
    expect(bob.name).toBe('Bob');
    expect(bob.xp).toBe(10);
    expect(bob.hourlyWage).toBe(10);
  });

  test('manager creates Worker Alice and decrements energy to 110', () => {
    const alice = manager();
    expect(alice).toBeInstanceOf(Person);
    expect(alice.name).toBe('Alice');
    expect(alice.energy).toBe(110);
    expect(alice.hourlyWage).toBe(30);
  });
});

describe('Array and Object Iteration Lab', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('logDairy iterates all 6 dairy items', () => {
    expect(logDairy()).toHaveLength(6);
  });

  test('birdCan logs only own properties', () => {
    expect(birdCan()).toEqual(['canFly: true', 'hasFeathers: true']);
  });

  test('animalCan logs both own and prototype properties', () => {
    expect(animalCan()).toEqual(['canFly: true', 'hasFeathers: true', 'canJump: true']);
  });
});
