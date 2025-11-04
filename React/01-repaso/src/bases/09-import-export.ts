import { heroes, Owner, type Hero } from "../data/heroes.data";

const getHeroById = (id: number): Hero => {
  const hero = heroes.find((hero) => {
    return hero.id === id;
  });

  if (!hero) {
    throw new Error(`No exist un hero con ${id}`);
  }

  return hero;
};

console.log(getHeroById(2));

export const getHeroByOwner = (owner: Owner): Hero[] => {
  const heroesList = heroes.filter((item) => {
    return item.owner === owner;
  });

  return heroesList;
};
