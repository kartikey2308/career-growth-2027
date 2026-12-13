// Predict outputs before running: node exercises.js
// 1. Hoisting
console.log(a);
var a = 10;

// 2. Function call stack
function outer() {
  console.log("outer start");
  inner();
  console.log("outer end");
}
function inner() { console.log("inner"); }
outer();

// 3. Lexical scope
const value = "global";
function read() { return value; }
function caller() {
  const value = "local";
  return read();
}
console.log(caller());

// 4. TDZ: explain why this throws.
try {
  console.log(item);
  let item = 42;
} catch (error) {
  console.log(error.name);
}

// 5. Function declaration vs expression
console.log(add(2, 3));
function add(a, b) { return a + b; }
try { multiply(2, 3); } catch (error) { console.log(error.name); }
var multiply = function(a, b) { return a * b; };
