import { Paintbrush, PaintBucketIcon, PlusIcon, XIcon } from "lucide-react";
import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SelectEnchantmentsOptions from "@/app/builder/_components/SelectEchantmentsOptions";
import { handleNumericInputChange } from "@/lib/builder.utils";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { EquipSection } from "./EquipSection";
import { EquipmentSlot, STAT_TYPES, StatType } from "@/lib/types/builder.types";
import React, { useCallback, useMemo } from "react";
import { BuilderConstants } from "@/lib/constants/builder.constants";
import { Kbd } from "@/components/ui/kbd";
import EnchantmentFillSelector from "@/app/builder/_components/EnchantmentFillSelector";

interface EquipEnchantmentsSectionProps {
  slot: EquipmentSlot;
}

export const EquipEnchantmentsSection = ({
  slot,
}: EquipEnchantmentsSectionProps) => {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: `equip.${slot}.enchantments`,
  });

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_ENCHANTMENTS_FIELDS,
    [fields.length]
  );

  const handleAppend = useCallback(() => {
    append({ type: "damage", value: 0 });
  }, [append]);

  return (
    <EquipSection
      title='Enchantments'
      description='Percentage-based bonuses that increase the item’s absolute stats.'
      actions={
        <>
          <EnchantmentFillSelector onSelect={replace} />
          <Button
            variant='destructive'
            size='xs'
            type='button'
            onClick={() => replace([])}>
              <Paintbrush />
            Clear
          </Button>
        </>
      }>
      <FieldGroup className='gap-2'>
        {!fields.length && (
          <Empty className='border border-dashed py-6'>
            <EmptyHeader>
              <EmptyMedia variant='icon'>A</EmptyMedia>
              <EmptyTitle>No enchantments values yet..</EmptyTitle>
            </EmptyHeader>
          </Empty>
        )}
        {fields.map((field, index) => {
          return (
            <EquipEnchantmentsSectionRow
              slot={slot}
              key={field.id}
              index={index}
              remove={remove}
              count={fields.length}
            />
          );
        })}

        <Button
          size='sm'
          type='button'
          variant='ghost'
          className='mt-4 place-self-end'
          onClick={() => handleAppend()}
          disabled={isAddDisabled}>
            <PlusIcon />
           Add another
        </Button>
      </FieldGroup>
      {form.formState.errors.equip?.[slot]?.enchantments && (
        <FieldError
          errors={[
            form.formState.errors.equip?.[slot]?.enchantments.root,
            form.formState.errors.equip?.[slot]?.enchantments,
          ]}
        />
      )}
    </EquipSection>
  );
};

interface EquipEnchantmentsSectionRowProps {
  slot: EquipmentSlot;
  index: number;
  count: number;
  remove: (index?: number | number[] | undefined) => void;
}

const EquipEnchantmentsSectionRow = ({
  slot,
  index,
  count,
  remove,
}: EquipEnchantmentsSectionRowProps) => {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  return (
    <div className='grid grid-cols-[1fr_1fr] gap-y-4 gap-x-2'>
      {index === 0 && (
        <>
          <FieldLabel>Enchantment</FieldLabel>
          <FieldLabel>Value</FieldLabel>
        </>
      )}

      <Controller
        name={`equip.${slot}.enchantments.${index}.type`}
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <Select
              {...field}
              value={field.value}
              onValueChange={field.onChange}
              name={field.name}>
              <SelectTrigger
                className='w-full'
                id={`equip-${slot}-enchantments-type-${index}`}
                aria-invalid={fieldState.invalid}>
                <SelectValue placeholder='Select enchantments' />
              </SelectTrigger>
              <SelectContent>
                <SelectEnchantmentsOptions />
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name={`equip.${slot}.enchantments.${index}.value`}
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <div className='flex items-center gap-2'>
              <InputGroup>
                <InputGroupInput
                  {...field}
                  onChange={(e) => handleNumericInputChange(e, field.onChange)}
                  id={`equip-${slot}-enchantments-value-${index}`}
                  aria-invalid={fieldState.invalid}
                  placeholder='Enter a value'
                  autoComplete='off'
                  inputMode='decimal'
                />

                <InputGroupAddon align='inline-end'>
                  <Kbd>%</Kbd>
                </InputGroupAddon>
              </InputGroup>

              <InputGroupButton
                type='button'
                variant='ghost'
                size='icon-xs'
                disabled={count <= BuilderConstants.MIN_ENCHANTMENTS_FIELDS}
                onClick={() => remove(index)}
                aria-label={`Remove email ${index + 1}`}>
                <XIcon />
              </InputGroupButton>
            </div>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
    </div>
  );
};
