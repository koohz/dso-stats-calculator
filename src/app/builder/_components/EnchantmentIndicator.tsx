import { colorVariants } from "@/lib/data/stats-colors";
import { StatType } from "@/lib/types/builder.types";
import { cn } from "@/lib/utils";

function EnchantmentIndicator({ enchantment } : { enchantment : StatType}) {
  return (
    <span aria-hidden="true"
      className={cn("size-1.5 rounded-full shrink-0 inline-flex", colorVariants[enchantment])}></span>
  );
}

export default EnchantmentIndicator;
