export interface Hero {
  name: string;
  id: number;
  owner: Owner;
}

// type Owner = 'Marvel' | 'DC';
export enum Owner {
  // en default the value will be numeric ordinal:
  DC = "DC", // 0
  Marvel = "Marvel", // 1
}

export const heroes = [
  {
    id: 1,
    name: "Superman",
    owner: Owner.DC,
  },
  {
    id: 2,
    name: "Bataman",
    owner: Owner.DC,
  },
  {
    id: 3,
    name: "Acuaman",
    owner: Owner.DC,
  },
  {
    id: 4,
    name: "Spiderman",
    owner: Owner.Marvel,
  },
  {
    id: 5,
    name: "Ironman",
    owner: Owner.Marvel,
  },
  {
    id: 6,
    name: "Iceman",
    owner: Owner.Marvel,
  },
];
