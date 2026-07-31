// ==========================
// Task 3 - The Type Detective
// ==========================
// Part 1: any Type
let riskyData;
riskyData = 123;
riskyData = "Hello TypeScript";
console.log(riskyData.toUpperCase());
// Using 'any' is dangerous because TypeScript does not check its type.
// It allows any operation, which may cause runtime errors.
// Part 2: unknown Type
let safeData;
safeData = "Hello World";
// console.log(safeData.toUpperCase());
// Error:
// Object is of type 'unknown'.
if (typeof safeData === "string") {
    console.log(safeData.toUpperCase());
}
let move;
move = "north";
console.log("Direction:", move);
export {};
