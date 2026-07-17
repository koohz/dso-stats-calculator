import { FieldPathValue } from "react-hook-form";
import { GemData } from "./data/gem-data";
import { DSOBuilderFormSchemaType } from "./schema/builder.schema";
import {
  EquipmentSlot,
  GEM_TIERS,
  GemTier,
  STAT_TYPES,
  StatType,
} from "./types/builder.types";

const gemMap = Object.fromEntries(GemData.map((g) => [g.target, g]));

export function getGemValue(
  type: StatType,
  tier: GemTier,
  isOpal = false
): number | undefined {
  const index = GEM_TIERS.indexOf(tier);
  return gemMap[type]?.[isOpal ? "opalValues" : "values"]?.[index];
}

type CalculatedItem = Record<
  StatType,
  {
    absolute: number;
    relative: number;
    total: number;
  }
>;

export function calcEquipStats<S extends EquipmentSlot>(
  slot: S,
  equip: FieldPathValue<DSOBuilderFormSchemaType, `equip.${S}`>
): CalculatedItem {
  const equipItem = equip;

  const result = Object.fromEntries(
    STAT_TYPES.map((slot) => [slot, { absolute: 0, relative: 0, total: 0 }])
  ) as CalculatedItem;

  const addAbsolute = (type: StatType, value: number) => {
    result[type].absolute += Number(value);
  };

  const addRelative = (type: StatType, value: number) => {
    result[type].relative += Number(value);
  };

  if(!equip) return result;
  if( !("base" in equipItem) || !("gems" in equipItem) || !("enchantments" in equipItem) || !("uniqueValues" in equipItem)  ) return result;
  
  // Base values are always absolute
  for (const base of equipItem.base) {

    addAbsolute(base.type, base.value);
  }

  // Enchantments are always relative
  for (const enchantment of equipItem.enchantments) {
    addRelative(enchantment.type, enchantment.value);
  }

  // Gems are always absolute
  for (const gem of equipItem.gems) {
    const tier = gem.value;

    for (const subGem of gem.type) {
      const value = getGemValue(subGem, tier, gem.type.length > 3) || 0;
      addAbsolute(subGem, value);
    }
  }

  // Unique values
  for (const unique of equipItem.uniqueValues) {
    if (!unique.onItem) continue;

    if (unique.percent) {
      addRelative(unique.type, unique.value);
    } else {
      addAbsolute(unique.type, unique.value);
    }
  }

  for (const stat of STAT_TYPES) {
    if (!Object.hasOwn(result, stat)) continue;

    result[stat].total =
      result[stat].absolute * (1 + result[stat].relative / 100);
  }
  return result;
}

export const handleNumericInputChange = (
  e: React.ChangeEvent<HTMLInputElement>,
  callback: (val: string) => void
) => {
  const value = e.currentTarget.value
    .replace(/[^0-9.]/g, "")
    .replace(/(\..*)\./g, "$1");

  callback(value);
};
