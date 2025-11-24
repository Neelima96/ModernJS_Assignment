
if (true) {
  let x = 10;
  var y = 20;
}
console.log(y);
console.log(x);

/*
console.log(y); output: 20
var is function-scoped

console.log(x); output: ReferenceError: x is not defined
let is block-scoped. 
*/