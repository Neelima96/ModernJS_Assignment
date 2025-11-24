
const obj = {
  value: 50,
  test: () => console.log(this.value)
};
obj.test();

//The code logs undefined because arrow functions do not have their own this binding.