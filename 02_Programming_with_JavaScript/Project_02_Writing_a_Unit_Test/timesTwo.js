function timesTwo(num) {
  if (typeof num !== 'number' || Number.isNaN(num)) {
    throw new TypeError('Input must be a valid number');
  }
  return num * 2;
}

module.exports = timesTwo;
