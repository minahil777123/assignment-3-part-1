// Product Names Array
const products: string[] = [
  "Laptop",
  "Mouse",
  "Keyboard",
  "Monitor"
];

// Readonly Prices Array
const prices: ReadonlyArray<number> = [
  1200,
  25,
  50,
  300
];

// Error Example
// prices.push(500);
// Error:
// Property 'push' does not exist on type 'readonly number[]'.

// Tuple
const item: [string, number, boolean] = [
  "Laptop",
  1200,
  true
];

// Print Tuple Values
console.log(
  "Name: " + item[0] +
  " | Price: " + item[1] +
  " | In Stock: " + item[2]
);
export {};