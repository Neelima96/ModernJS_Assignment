const defaults = {
  theme: "dark",
  fontSize: 14
};
const userPrefs = {
  fontSize: 16,
  notifications: true
};
const settings = { ...defaults, ...userPrefs };
console.log(settings);