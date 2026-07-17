import { StatType } from "../types/builder.types";

export type GemData = {
  type: string;
  values: number[];
  opalValues: number[];
  target: StatType;
  name: string;
};

export const GemData: GemData[] = [
  {
    type: "ruby",
    name: "Ruby",
    target: "damage",
    values: [
      700, 600, 500, 400, 300, 200, 145, 113, 80, 54, 36, 24, 15, 10, 6, 3, 2,
    ],
    opalValues: [525, 400, 375, 300, 225, 150, 109, 85, 60],
  },
  {
    type: "onyx",
    name: "Onyx",
    target: "criticalValue",
    values: [
      2520, 2250, 1980, 1710, 1440, 1170, 900, 750, 600, 480, 345, 225, 150,
      100, 60, 30, 15,
    ],
    opalValues: [1890, 1688, 1485, 1283, 1080, 878, 675, 563, 450],
  },
  {
    type: "zircon",
    name: "Zircon",
    target: "attackSpeed",
    values: [
      0.017, 0.016, 0.015, 0.014, 0.013, 0.012, 0.011, 0.01, 0.009, 0.008,
      0.007, 0.006, 0.005, 0.004, 0.003, 0.002, 0.001,
    ],
    opalValues: [
      0.01275, 0.012, 0.01125, 0.0105, 0.00975, 0.009, 0.00825, 0.0075, 0.00675,
    ],
  },
  {
    type: "rhodolite",
    name: "Rhodolite",
    target: "movementSpeed",
    values: [
      0.17, 0.16, 0.15, 0.14, 0.13, 0.12, 0.11, 0.1, 0.09, 0.08, 0.07, 0.06,
      0.05, 0.04, 0.03, 0.02, 0.01,
    ],
    opalValues: [
      0.1275, 0.12, 0.1125, 0.105, 0.0975, 0.09, 0.0825, 0.075, 0.0675,
    ],
  },
  {
    type: "amethyst",
    name: "Amethyst",
    target: "healthPoints",
    values: [
      5500, 4900, 4300, 3700, 3100, 2500, 1900, 1280, 1000, 700, 480, 305, 170,
      105, 45, 20, 10,
    ],
    opalValues: [4125, 3675, 3225, 2775, 2325, 1875, 1425, 960, 750],
  },
  {
    type: "cyanite",
    name: "Cyanite",
    target: "armorValue",
    values: [
      1110, 990, 870, 750, 630, 510, 390, 330, 250, 200, 135, 90, 60, 40, 24,
      12, 6,
    ],
    opalValues: [833, 743, 653, 563, 473, 383, 293, 248, 188],
  },
  {
    type: "emerald",
    name: "Emerald",
    target: "blockValue",
    values: [
      2520, 2250, 1980, 1710, 1440, 1170, 900, 750, 600, 480, 345, 225, 150,
      100, 60, 30, 15,
    ],
    opalValues: [1890, 1688, 1485, 1283, 1080, 878, 675, 563, 450],
  },
  {
    type: "diamond",
    name: "Diamond",
    target: "allResistance",
    values: [
      1110, 990, 870, 750, 630, 510, 390, 330, 250, 200, 135, 90, 60, 40, 24,
      12, 6,
    ],
    opalValues: [833, 743, 653, 563, 473, 383, 293, 248, 188],
  },
  {
    type: "iceDiamond",
    name: "Diamond Ice",
    target: "iceResistance",
    values: [
      1110, 990, 870, 750, 630, 510, 390, 330, 250, 200, 135, 90, 60, 40, 24,
      12, 6,
    ],
    opalValues: [3330, 2970, 2610, 2250, 1890, 1530, 1170, 990, 750],
  },
  {
    type: "fireDiamond",
    name: "Diamond Fire",
    target: "fireResistance",
    values: [
      1110, 990, 870, 750, 630, 510, 390, 330, 250, 200, 135, 90, 60, 40, 24,
      12, 6,
    ],
    opalValues: [3330, 2970, 2610, 2250, 1890, 1530, 1170, 990, 750],
  },
  {
    type: "poisonDiamond",
    name: "Diamond Poison",
    target: "poisonResistance",
    values: [
      1110, 990, 870, 750, 630, 510, 390, 330, 250, 200, 135, 90, 60, 40, 24,
      12, 6,
    ],
    opalValues: [3330, 2970, 2610, 2250, 1890, 1530, 1170, 990, 750],
  },
  {
    type: "lightningDiamond",
    name: "Diamond Lightning",
    target: "lightningResistance",
    values: [
      1110, 990, 870, 750, 630, 510, 390, 330, 250, 200, 135, 90, 60, 40, 24,
      12, 6,
    ],
    opalValues: [3330, 2970, 2610, 2250, 1890, 1530, 1170, 990, 750],
  },
  {
    type: "andermagicDiamond",
    name: "Diamond Andermagic",
    target: "andermagicResistance",
    values: [
      1110, 990, 870, 750, 630, 510, 390, 330, 250, 200, 135, 90, 60, 40, 24,
      12, 6,
    ],
    opalValues: [3330, 2970, 2610, 2250, 1890, 1530, 1170, 990, 750],
  },
];
