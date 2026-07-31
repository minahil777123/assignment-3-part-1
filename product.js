// Product Names Array
const products = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Monitor"
];
// Readonly Prices Array
const prices = [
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
const item = [
    "Laptop",
    1200,
    true
];
// Print Tuple Values
console.log("Name: " + item[0] +
    " | Price: " + item[1] +
    " | In Stock: " + item[2]);
export {};
