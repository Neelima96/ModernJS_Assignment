const userName = "Charlie";
const userAge = 30;

const person = {
  userName,
  userAge,
  greet() {
    console.log(`Hello, my name is ${this.userName}.`);
  }
};
console.log(person);
person.greet();