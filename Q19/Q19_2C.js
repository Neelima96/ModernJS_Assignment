const obj = {
  value: 50,
  test() {
    console.log(this.value); // 'this' now refers correctly to 'obj'
  }
};

obj.test(); 