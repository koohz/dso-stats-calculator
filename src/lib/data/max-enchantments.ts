import { StatType } from "../types/builder.types";

export const skillBonusData: Record<StatType, number[]> = {
  damage: [
    38.634, 39.479, 40.077, 40.576, 41.478, 42.290, 43.008, 43.651, 44.229,
    44.776,
  ],
  criticalValue: [
    22.72, 22.917, 22.985, 23.077, 23.386, 23.672, 23.932, 24.167, 24.377,
    24.563,
  ],
  healthPoints: [
    39.038, 40.214, 40.537, 40.807, 41.693, 42.453, 43.084, 43.624, 44.099,
    44.537,
  ],
  armorValue: [
    24.283, 24.507, 24.773, 25.001, 25.431, 25.828, 26.188, 26.513, 26.802,
    27.058,
  ],
  allResistance: [
    24.78, 24.993, 25.254, 25.47, 25.892, 26.281, 26.635, 26.954, 27.238,
    27.489,
  ],
  iceResistance: [
    24.303, 24.513, 24.769, 24.98, 25.394, 25.776, 26.123, 26.435, 26.714,
    26.961,
  ],
  fireResistance: [
    24.303, 24.513, 24.769, 24.98, 25.394, 25.776, 26.123, 26.435, 26.714,
    26.961,
  ],
  poisonResistance: [
    24.303, 24.513, 24.769, 24.98, 25.394, 25.776, 26.123, 26.435, 26.714,
    26.961,
  ],
  lightningResistance: [
    24.303, 24.513, 24.769, 24.98, 25.394, 25.776, 26.123, 26.435, 26.714,
    26.961,
  ],
  andermagicResistance: [
    24.303, 24.513, 24.769, 24.98, 25.394, 25.776, 26.123, 26.435, 26.714,
    26.961,
  ],

  blockValue: [
    22.528, 22.72, 22.786, 22.876, 23.177, 23.455, 23.709, 23.938, 24.142,
    24.323,
  ],
  attackSpeed: [
    43.322, 43.716, 44.012, 44.317, 45.013, 45.606, 46.088, 46.489, 46.817,
    47.122,
  ],
  movementSpeed: [
    21.717, 21.798, 21.888, 21.969, 22.058, 22.143, 22.225, 22.303, 22.378,
    22.450,
  ],
};

export const getEnchantmentsAtLevel = (level: number) => {
  const index = (level - 100) / 5;

  const {
    damage,
    criticalValue,
    healthPoints,
    armorValue,
    allResistance,
    iceResistance,
    fireResistance,
    poisonResistance,
    lightningResistance,
    andermagicResistance,
    blockValue,
    attackSpeed,
    movementSpeed,
  } = skillBonusData;

  return {
    damage: damage[index],
    criticalValue: criticalValue[index],
    healthPoints: healthPoints[index],
    armorValue: armorValue[index],
    allResistance: allResistance[index],
    iceResistance: iceResistance[index],
    fireResistance: fireResistance[index],
    poisonResistance: poisonResistance[index],
    lightningResistance: lightningResistance[index],
    andermagicResistance: andermagicResistance[index],
    blockValue: blockValue[index],
    attackSpeed: attackSpeed[index],
    movementSpeed: movementSpeed[index],
  };
};
