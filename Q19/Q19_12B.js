const user = {
  name: "Alex",
  address: {
    city: "Bangalore"
  }
};
const jobTitle = user.job?.title;
console.log(jobTitle);