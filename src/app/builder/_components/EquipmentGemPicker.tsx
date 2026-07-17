"use client";

import * as React from "react";
import {
  Check,
  ChevronDownIcon,
  ChevronLeftIcon,
  Gem,
  SearchIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { Command as CommandPrimitive } from "cmdk";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { GemData } from "@/lib/data/gem-data";
import {
  GemTier,
  StatType,
  STAT_TYPES,
  GEM_TIERS,
} from "@/lib/types/builder.types";
import EnchantmentIndicator from "@/app/builder/_components/EnchantmentIndicator";
import { useTranslations } from "next-intl";
import { getGemValue } from "@/lib/builder.utils";

const STATTYPE_GEMTYPE: Record<StatType, string> = {
  damage: "ruby",
  criticalValue: "onyx",
  attackSpeed: "zircon",
  movementSpeed: "rhodolite",
  healthPoints: "amethyst",
  armorValue: "cyanite",
  blockValue: "emerald",
  allResistance: "diamond",
  fireResistance: "iceDiamond",
  poisonResistance: "fireDiamond",
  iceResistance: "poisonDiamond",
  lightningResistance: "lightningDiamond",
  andermagicResistance: "andermagicDiamond",
} as const;

interface TwoStepCommandPopoverProps {
  typeValue: StatType[];
  onTypeChange: (value: StatType[]) => void;

  tierValue: GemTier | null;
  onTierChange: (value: GemTier | null) => void;

  invalid : boolean;
  step1Placeholder?: string;
  step2Placeholder?: string;
  buttonLabel?: string;
}

interface CommandInputProps
  extends React.ComponentProps<typeof CommandPrimitive.Input> {
  step: number;
  opal: boolean;
  setOpal: (val: boolean) => void;
  setStep: (step: 1 | 2) => void;
}

const CommandInput = ({
  step,
  setStep,
  opal,
  setOpal,
  className,
  ...props
}: CommandInputProps) => (
  <div
    data-slot='command-input-wrapper'
    className='p-1 pb-0 flex items-center gap-1'>
    {step > 1 && (
      <Button size={"icon-sm"} variant={"ghost"} onClick={() => setStep(1)}>
        <ChevronLeftIcon />
      </Button>
    )}
    <InputGroup className='bg-input/30 border-input/30 h-8! rounded-lg! shadow-none! *:data-[slot=input-group-addon]:pl-2!'>
      <CommandPrimitive.Input
        data-slot='command-input'
        className={cn(
          "w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
      <InputGroupAddon>
        <SearchIcon className='size-4 shrink-0 opacity-50' />
      </InputGroupAddon>

      <InputGroupAddon align='inline-end'>
        <Label className='text-xs flex items-center gap-2'>
          Opal
          <Switch size='sm' checked={opal} onCheckedChange={setOpal} />
        </Label>
      </InputGroupAddon>
    </InputGroup>
  </div>
);

CommandInput.displayName = "CommandInput";

const OPAL_MAX_SELECTION = 3;
const NON_OPAL_MAX_SELECTION = 1;

export function EquipmentGemPicker({
  onTierChange,
  onTypeChange,
  typeValue,
  tierValue,
  invalid = false,
  step1Placeholder = "Search gem type...",
  step2Placeholder = "Search gem tier...",
  buttonLabel = "Select gem",
}: TwoStepCommandPopoverProps) {
  const [opal, setOpal] = React.useState(
    typeValue ? typeValue.length > 1 : false
  );
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState<1 | 2>(1);

  const [search, setSearch] = React.useState("");

  const maxSelection = opal ? OPAL_MAX_SELECTION : NON_OPAL_MAX_SELECTION;

  const t = useTranslations("builder.gems");

  const handleStep1Select = React.useCallback(
    (value: StatType) => {
      let next: StatType[];

      if (typeValue.includes(value)) {
        // toggle off
        next = typeValue.filter((v) => v !== value);
      } else {
        // blocca se oltre il limite
        if (typeValue.length >= maxSelection) {
          return;
        }
        next = [...typeValue, value];
      }

      onTypeChange(next);

      if (next.length === maxSelection) {
        setStep(2);
      }
    },
    [typeValue, maxSelection, onTypeChange]
  );

  const handleStep2Select = (value: GemTier) => {
    onTierChange(value);
    setOpen(false);
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  React.useEffect(() => {
    setSearch("");
  }, [step]);

  const FILTERED_GEM_TIERS = React.useMemo(
    () => (opal ? GEM_TIERS.slice(0, 9) : GEM_TIERS),
    [opal]
  );

  const gemMap = React.useMemo(() => {
    return Object.fromEntries(GemData.map((g) => [g.target, g]));
  }, []);

  const handleOpalChange = React.useCallback(
    (newOpal: boolean) => {
      onTypeChange([]);
      onTierChange(null);
      setOpal(newOpal);
      setStep(1);
    },
    [onTypeChange, onTierChange]
  );

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          aria-invalid={invalid}
          className='flex-1 bg-transparent'>
          {typeValue.length >= 1 && tierValue ? (
            <SelectedValue
              
              typeValue={typeValue}
              tierValue={tierValue}
              opal={opal}
              t={t}
              getGemValue={getGemValue}
            />
          ) : (
            buttonLabel
          )}

          <ChevronDownIcon className='ml-auto h-4 w-4 shrink-0 opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-(--radix-popover-trigger-width) p-0'>
        <Command className='p-0'>
          <CommandInput
            step={step}
            setStep={setStep}
            opal={opal}
            setOpal={handleOpalChange}
            placeholder={step === 1 ? step1Placeholder : step2Placeholder}
            value={search}
            onValueChange={setSearch}
          />

          <CommandList aria-multiselectable={opal}>
            <CommandEmpty>No results</CommandEmpty>
            {step === 1 ? (
              <CommandGroup heading='Gem types'>
                {STAT_TYPES.map((option) => (
                  <CommandItem
                    key={option}
                    value={t(`types.${STATTYPE_GEMTYPE[option]}`)}
                    onSelect={() => handleStep1Select(option)}>
                    <Gem strokeWidth={1} />
                    {t(`types.${STATTYPE_GEMTYPE[option]}`)}
                    <CommandShortcut />
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        typeValue.includes(option) ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : (
              <CommandGroup
                heading={
                  <div className='flex'>
                    Gem tiers for{" "}
                    <span className='ml-auto mr-6'>
                      {typeValue
                        .map((item) => t(`types.${STATTYPE_GEMTYPE[item]}`))
                        .join(" / ")}
                    </span>
                  </div>
                }>
                {FILTERED_GEM_TIERS.map((option) => (
                  <CommandItem
                    key={option}
                    value={t(`tiers.${option}`, {
                      type: typeValue[0]
                        ? t(`types.${STATTYPE_GEMTYPE[typeValue[0]]}`)
                        : "",
                    })}
                    onSelect={() => handleStep2Select(option as GemTier)}>
                    <Gem strokeWidth={1} />

                    {t(`tiers.${option}`, {
                      type: typeValue[0]
                        ? t(`types.${STATTYPE_GEMTYPE[typeValue[0]]}`)
                        : "",
                    })}
                    <CommandShortcut className='text-xxs'>
                      {typeValue
                        .map((item) => getGemValue(item, option, opal))
                        .join(" / ")}
                    </CommandShortcut>
                    <Check
                      className={cn(
                        "h-4 w-4",
                        tierValue === option ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

interface SelectedValueProps {
  typeValue: StatType[];
  tierValue: GemTier;
  opal: boolean;
  t: ReturnType<typeof useTranslations>;
  getGemValue: (
    type: StatType,
    tier: GemTier,
    isOpal?: boolean
  ) => number | undefined;
}

function SelectedValue({
  typeValue,
  tierValue,
  opal,
  t,
  getGemValue,
}: SelectedValueProps) {
  return (
    <div className='flex items-center gap-2 w-full'>
      <span className='flex gap-0.5 items-center'>
        {typeValue.map((item) => (
          <EnchantmentIndicator key={item} enchantment={item} />
        ))}
      </span>

      <div className='flex items-center gap-1.5'>
        {typeValue.map((item) => (
          <span
            key={item}
            className='ring ring-input h-6 inline-flex items-center px-2 rounded-sm text-xs truncate'>
            {t(`types.${STATTYPE_GEMTYPE[item]}`)}
            <span className='ml-1 text-muted-foreground font-mono hidden lg:inline-block'>
              {getGemValue(item, tierValue, opal)}
            </span>
          </span>
        ))}
      </div>

      <span className='text-muted-foreground' >
        {tierValue !== "default" &&
          t(`tiers.${tierValue}`, {
            type: t(`types.${STATTYPE_GEMTYPE[typeValue[0]]}`),
          })}
      </span>
    </div>
  );
}
