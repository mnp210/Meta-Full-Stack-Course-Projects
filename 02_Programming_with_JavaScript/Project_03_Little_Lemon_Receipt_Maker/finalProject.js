const dishData = [
  { name: 'Italian pasta', price: 9.55 },
  { name: 'Rice with veggies', price: 8.65 },
  { name: 'Chicken with potatoes', price: 15.55 },
  { name: 'Vegetarian Pizza', price: 6.45 },
];

const TAX_RATE = 1.2;

function getPrices(taxBoolean, dishes = dishData) {
  if (typeof taxBoolean !== 'boolean') {
    console.log('You need to pass a boolean to the getPrices call!');
    return null;
  }

  const lines = [];
  for (const dish of dishes) {
    let finalPrice;
    if (taxBoolean === true) {
      finalPrice = Number((dish.price * TAX_RATE).toFixed(2));
    } else {
      finalPrice = Number(dish.price.toFixed(2));
    }
    const output = `Dish: ${dish.name} Price: $${finalPrice}`;
    console.log(output);
    lines.push({ name: dish.name, finalPrice, output });
  }
  return lines;
}

function getDiscount(taxBoolean, guests) {
  const priced = getPrices(taxBoolean);
  if (priced === null) {
    return null;
  }

  if (typeof guests === 'number' && Number.isFinite(guests) && guests > 0 && guests < 30) {
    const discount = guests < 5 ? 5 : 10;
    const msg = `Discount is: $${discount}`;
    console.log(msg);
    return discount;
  }

  console.log('The second argument must be a number between 0 and 30');
  return null;
}

if (require.main === module) {
  console.log('--- Receipt With Tax (2 guests) ---');
  getDiscount(true, 2);
  console.log('\n--- Receipt Without Tax (10 guests) ---');
  getDiscount(false, 10);
}

module.exports = { dishData, TAX_RATE, getPrices, getDiscount };
