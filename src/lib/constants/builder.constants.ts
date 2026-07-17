import { GemTier, StatType } from "../types/builder.types";

export const BuilderConstants = Object.freeze({
  MAX_BASE_FIELDS: 3,
  MIN_BASE_FIELDS: 1,

  MAX_ENCHANTMENTS_FIELDS: 4,
  MIN_ENCHANTMENTS_FIELDS: 0,

  MIN_GEMS_FIELDS: 0,
  MAX_GEMS_FIELDS: 10,

  MIN_UNIQUEVALUES_FIELDS: 0,
  MAX_UNIQUEVALUES_FIELDS: Infinity,

  DEFAULT_ADD_GEM : {
    type : ["damage", "criticalValue", "attackSpeed"],
    value : "exquisiteImperial"
  } as {
    type : StatType[],
    value : GemTier
  },

  MIN_PET_FIELDS: 0,
  MAX_PET_FIELDS: 3,
});
