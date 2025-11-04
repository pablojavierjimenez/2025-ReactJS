import type { Person } from "./04-interfase";

const ironMan: Person = {
  firstName: "Clark",
  lastName: "Kent",
  age: 60,
  address: {
    city: "Metropolis",
    zip: "12345",
  },
};

const spiderMan = { ...ironMan };

spiderMan.firstName = "Peter";
spiderMan.lastName = "Parker";
spiderMan.age = 16;
/**
 * in JS or TS even if we use the spread operator,
 * the nested objects are still passed by referenced, because always objects are passed by reference.
 * thats why when we change the city of spiderMan, the city of ironMan also changes.
 */
spiderMan.address.city = "New York";

ironMan.age = 26;
ironMan.firstName = "Bruce";

console.log(ironMan);
console.log(spiderMan);
