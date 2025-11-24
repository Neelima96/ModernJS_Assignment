const user = {
  name: "Alex",
  address: {
    city: "Bangalore"
  }
};
const cityName = user.address?.city;
console.log(cityName);