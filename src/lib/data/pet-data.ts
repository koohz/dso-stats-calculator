import { StatType } from "../types/builder.types";

export const COLLECTOR_PET_DATA: { type: StatType; value: number[] }[] = [
  { type: "healthPoints", value: [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33] },
  { type: "allResistance", value: [0, 3, 6, 9, 12, 15] },
  { type: "damage", value: [0, 2, 4, 6] },
  { type: "blockValue", value: [0, 2] },
];

type PetEffect = {
  type: StatType;
  value: number;
};

type PetRarity =
  | "improved"
  | "magic"
  | "extraordinary"
  | "legendary"
  | "unique";

type PetRarityData = {
  rarity: PetRarity;
  effects: PetEffect[];
};

export type Pet = {
  id: string;
  name: string;
  description: string;
  imagePath: string;
  rarities: PetRarityData[];
};

export const PET_DATA: Pet[] = [
  {
    id: "killerjaw",
    name: "Killerjaw",
    description:
      "Rumored to be the spirit of an ancient Dracanian loan shark, this restless spirit will squeeze his victims for all they are worth!",
    imagePath: "/images/pets/pet_shark.png",
    rarities: [
      {
        rarity: "unique",
        effects: [
          {
            type: "damage",
            value: 25,
          },
          {
            type: "allResistance",
            value: 15,
          },
        ],
      },
    ],
  },
  {
    id: "marvellous_bobr",
    name: "The Marvellous Julio Bobr",
    description:
      "This valiant bug-squasher who journeys through fantastical dreams remains children's dearest friend, now traversing the dreams of every good soul!",
    imagePath: "/images/pets/pet_marvellous_bobr.png",
    rarities: [
      {
        rarity: "unique",
        effects: [
          {
            type: "damage",
            value: 30,
          },
          {
            type: "movementSpeed",
            value: 10,
          },
          /* {
            type: "andermantStackSize",
            value: 15,
          }, */
        ],
      },
    ],
  },
];
