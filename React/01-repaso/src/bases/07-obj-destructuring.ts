const person = {
  name: "Tony Stark",
  age: 45,
  key: "Ironman",
};

// const name = person.name;
// const age = person.age;
// const key = person.key;
const { key, name: ironManName, age } = person;

console.log(ironManName, age, key);

interface Hero {
  name: string;
  age: number;
  key: string;
  rank?: string;
}

const useContext = ({ name, age, key, rank = "sin rango" }: Hero) => {
  return {
    keyName: key,
    user: {
      name,
      age,
    },
    rank,
  };
};

const {
  rank,
  user: { name },
} = useContext(person);

console.log(name, rank);
