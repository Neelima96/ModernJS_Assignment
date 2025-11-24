const profile = {
  
  name : "Charlie",
  age:29,
  address : {
    city : "Hyderabad",
    zipcode:50090
  }
};

const updates = {
  age:30,
  address: {
    zipcode:500072,
    country: "India"
  }
};

const res = {
  ...profile,...updates,
  address : {
    ...profile.address,
    ...updates.address
    
  }

};
console.log(res);