import { SelectItem } from "@/components/ui/select";
import { STAT_TYPES, StatType } from "@/lib/types/builder.types";
import React from "react";
import EnchantmentIndicator from "./EnchantmentIndicator";
import { useTranslations } from "next-intl";

interface SelectEnchantmentsOptionsProps {
  disabledValues?: StatType[];
}

const SelectEnchantmentsOptions = React.memo(
  ({ disabledValues }: SelectEnchantmentsOptionsProps) => {
    const t = useTranslations("builder.enchantments");
    return STAT_TYPES.map((enchantment) => (
      <SelectItem key={enchantment} value={enchantment} disabled={
        disabledValues && disabledValues.includes(enchantment)
      } >
        <EnchantmentIndicator enchantment={enchantment} />
        {t(enchantment)}
      </SelectItem>
    ));
  }
);
SelectEnchantmentsOptions.displayName = "Enchantments Select Options";
export default SelectEnchantmentsOptions;
