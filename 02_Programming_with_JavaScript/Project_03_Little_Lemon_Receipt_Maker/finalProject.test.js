const { dishData, getPrices, getDiscount } = require('./finalProject');

describe('Little Lemon Receipt Maker', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('getPrices applies 20% tax when taxBoolean is true', () => {
    const results = getPrices(true);
    expect(results).toHaveLength(dishData.length);
    expect(results[0].finalPrice).toBe(11.46);
    expect(logSpy).toHaveBeenCalledWith('Dish: Italian pasta Price: $11.46');
  });

  test('getPrices omits tax when taxBoolean is false', () => {
    const results = getPrices(false);
    expect(results[0].finalPrice).toBe(9.55);
    expect(logSpy).toHaveBeenCalledWith('Dish: Vegetarian Pizza Price: $6.45');
  });

  test('getPrices logs validation message and returns null when taxBoolean is invalid', () => {
    expect(getPrices('yes')).toBeNull();
    expect(getPrices()).toBeNull();
    expect(logSpy).toHaveBeenCalledWith('You need to pass a boolean to the getPrices call!');
  });

  test('getDiscount calculates $5 discount for fewer than 5 guests', () => {
    const discount = getDiscount(true, 2);
    expect(discount).toBe(5);
    expect(logSpy).toHaveBeenCalledWith('Discount is: $5');
  });

  test('getDiscount calculates $10 discount for 5 to 29 guests', () => {
    const discount = getDiscount(false, 10);
    expect(discount).toBe(10);
    expect(logSpy).toHaveBeenCalledWith('Discount is: $10');
  });

  test('getDiscount validates guest bounds (1 to 29)', () => {
    expect(getDiscount(true, 0)).toBeNull();
    expect(getDiscount(true, 30)).toBeNull();
    expect(getDiscount(true, 'five')).toBeNull();
    expect(logSpy).toHaveBeenCalledWith('The second argument must be a number between 0 and 30');
  });
});
