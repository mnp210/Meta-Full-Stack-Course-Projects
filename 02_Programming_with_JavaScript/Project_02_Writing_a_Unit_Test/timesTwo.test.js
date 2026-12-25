const timesTwo = require('./timesTwo');

describe('timesTwo', () => {
  test('returns the number times 2', () => {
    expect(timesTwo(10)).toBe(20);
  });

  test('handles zero and negative numbers', () => {
    expect(timesTwo(0)).toBe(0);
    expect(timesTwo(-7)).toBe(-14);
  });

  test('handles floating point numbers accurately', () => {
    expect(timesTwo(2.25)).toBeCloseTo(4.5);
  });

  test('throws TypeError for non-numeric or NaN input', () => {
    expect(() => timesTwo('10')).toThrow(TypeError);
    expect(() => timesTwo(NaN)).toThrow(TypeError);
    expect(() => timesTwo(null)).toThrow(TypeError);
  });
});
