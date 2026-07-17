export const CHARACTER_CLASSES = [
  "dragonknight",
  "ranger",
  "dwarf",
  "mage",
] as const;

export type CharacterClass = (typeof CHARACTER_CLASSES)[number];

export const STAT_TYPES = [
  "damage",
  "criticalValue",
  "attackSpeed",
  "healthPoints",
  "blockValue",
  "armorValue",
  "movementSpeed",
  "allResistance",
  "iceResistance",
  "fireResistance",
  "poisonResistance",
  "lightningResistance",
  "andermagicResistance",
] as const;

export type StatType = (typeof STAT_TYPES)[number];

export const EQUIPMENT_SLOTS = [
  "amulet",
  "cloak",
  "belt",
  "ring1",
  "ring2",
  "adornment",
  "weapon",
  "helmet",
  "pauldrons",
  "armor",
  "gloves",
  "boots",
] as const;

export type EquipmentSlot = (typeof EQUIPMENT_SLOTS)[number];


export const EQUIPMENT_SECTIONS = [
  "base", "gems", "enchantments", "uniqueValues"
] as const;

export type EquipmentSection = (typeof EQUIPMENT_SECTIONS)[number];


export const GEM_TIERS = [
  "exquisiteImperial",
  "brilliantImperial",
  "refinedImperial",
  "imperial",
  "exquisiteTrapezoid",
  "brilliantTrapezoid",
  "refinedTrapezoid",
  "trapezoid",
  "royal",
  "sacred",
  "flawless",
  "radiant",
  "polished",
  "default",
  "simple",
  "splintered",
  "flawed",
] as const;

export type GemTier = (typeof GEM_TIERS)[number];