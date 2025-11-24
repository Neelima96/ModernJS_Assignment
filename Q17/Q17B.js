const sum = (...nums) => {
  let count=0;
  for(const n of nums)
  {
    count += n;
  }
  return count;
};
console.log(sum(5,1,2,4,6));