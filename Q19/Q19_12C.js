const personWithContact = {
  name: "Alice",
  contact: {
    phone: "123-4567"
  }
};
const personWithoutContact = {
  name: "Bob"
};
console.log("Alice's phone:", personWithContact.contact?.phone);
console.log("Bob's phone:", personWithoutContact.contact?.phone);