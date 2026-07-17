import React from "react";
import { Button } from "@/components/ui/button";
import { STAT_TYPES, StatType } from "@/lib/types/builder.types";
import { PaintBucketIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import EnchantmentIndicator from "./EnchantmentIndicator";
import { getEnchantmentsAtLevel } from "@/lib/data/max-enchantments";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  BaseItemSchemaType
} from "@/lib/schema/builder.schema";

const FILL_SLOTS = 4;

function EnchantmentFillSelector({
  onSelect,
}: {
  onSelect: (value: BaseItemSchemaType[]) => void;
}) {
  const t = useTranslations("builder.enchantments");
  const [open, setOpen] = React.useState(false);
  const [level, setLevel] = React.useState(145);

  const enchantmentsAtLevel = React.useMemo(
    () => getEnchantmentsAtLevel(level),
    [level]
  );

  const onFillSelected = React.useCallback(
    (selected: StatType) => {
      onSelect(
        Array.from({ length: FILL_SLOTS }, () => ({
          type: selected,
          value: enchantmentsAtLevel[selected],
          onItem: true,
          percent: true,
        }))
      );
      setOpen(false);
    },
    [onSelect, enchantmentsAtLevel]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button size='xs' variant='secondary'>
          <PaintBucketIcon />
          Fill
        </Button>
      </PopoverTrigger>

      <PopoverContent className='p-0' align='end'>
        <Command>
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {STAT_TYPES.map((stat) => (
                <CommandItem
                  key={stat}
                  value={t(stat)}
                  onSelect={() => onFillSelected(stat)}>
                  <EnchantmentIndicator enchantment={stat} />
                  {t(stat)}
                  <CommandShortcut className='ml-auto text-xs text-muted-foreground font-mono'>
                    {enchantmentsAtLevel[stat]}%
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>

        <div className='flex items-center gap-3 p-2'>
          <Label htmlFor='slider-fill-level'>Level</Label>
          <Slider
            id='slider-fill-level'
            value={[level]}
            onValueChange={([v]) => setLevel(v)}
            min={100}
            max={145}
            step={5}
          />
          <span className='text-muted-foreground text-sm'>{level}</span>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default EnchantmentFillSelector;
