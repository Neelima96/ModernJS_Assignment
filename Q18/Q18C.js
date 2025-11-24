const userWithoutAddress = {
  id: 101,
  name: "Jane Doe"
  // Address property is missing
};

const userWithAddress = {
  id: 102,
  name: "John Doe",
  address: {
    street: "123 Main St",
    city: "Anytown"
  }
};

const streetName = userWithoutAddress.address?.street;

console.log(streetName);
const streetNameWithAddress = userWithAddress.address?.street;
console.log(streetNameWithAddress);