import { PaintbrushIcon, PaintBucketIcon, PlusIcon, XIcon } from "lucide-react";
import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SelectEnchantmentsOptions from "@/app/builder/_components/SelectEchantmentsOptions";
import { handleNumericInputChange } from "@/lib/builder.utils";
import {
  InputGroup,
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
import { CHARACTER_CLASSES, EquipmentSlot, STAT_TYPES, StatType } from "@/lib/types/builder.types";
import React, { useCallback, useEffect, useMemo } from "react";
import { BuilderConstants } from "@/lib/constants/builder.constants";

interface EquipBaseValuesSectionProps {
  slot: EquipmentSlot;
}

export const EquipBaseValuesSection = ({
  slot,
}: EquipBaseValuesSectionProps) => {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: `equip.${slot}.base`,
  });

  const watchedValues = useWatch({
    control: form.control,
    name: `equip.${slot}.base`,
  });  

  const usedEnchantments = useMemo(
    () => watchedValues?.map((v) => v.type) || [],
    [watchedValues]
  );

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_BASE_FIELDS,
    [fields.length]
  );

  const handleAppend = useCallback(() => {
    const next =
      STAT_TYPES.find((t) => !usedEnchantments.includes(t)) || "damage";
    append({ type: next, value: 0 });
  }, [append, usedEnchantments]);

  
  return (
    <EquipSection
      title='Base Values'
      description='Fixed stats provided by the item. They directly affect the final attributes.'
      actions={
        <>
          <Button
            variant='destructive'
            size='xs'
            type='button'
            onClick={() => replace([])}>
              <PaintbrushIcon />
            Clear
          </Button>
        </>
      }>
        
      <FieldGroup className='gap-2'>
        {!fields.length && (
          <Empty className='border border-dashed py-6'>
            <EmptyHeader>
              <EmptyMedia variant='icon'>A</EmptyMedia>
              <EmptyTitle>No base values yet..</EmptyTitle>
            </EmptyHeader>
          </Empty>
        )}
        {fields.map((field, index) => {
          return (
            <EquipBaseValuesRow
              slot={slot}
              key={field.id}
              index={index}
              remove={remove}
              usedValues={usedEnchantments}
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
      {form.formState.errors.equip?.[slot]?.base && (
        <FieldError
          errors={[
            form.formState.errors.equip?.[slot]?.base.root,
            form.formState.errors.equip?.[slot]?.base,
          ]}
        />
      )}
    </EquipSection>
  );
};

interface EquipBaseValuesRowProps {
  usedValues: StatType[];
  slot: EquipmentSlot;
  index: number;
  count: number;
  remove: (index?: number | number[] | undefined) => void;
}

const EquipBaseValuesRow = ({
  slot,
  usedValues,
  index,
  count,
  remove,
}: EquipBaseValuesRowProps) => {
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
        name={`equip.${slot}.base.${index}.type`}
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
                id={`equip-${slot}-base-type-${index}`}
                aria-invalid={fieldState.invalid}>
                <SelectValue placeholder='Select base value enchantment' />
              </SelectTrigger>
              <SelectContent>
                <SelectEnchantmentsOptions disabledValues={usedValues} />
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name={`equip.${slot}.base.${index}.value`}
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <div className='flex items-center gap-2'>
              <InputGroup>
                <InputGroupInput
                  {...field}
                  onChange={(e) => handleNumericInputChange(e, field.onChange)}
                  id={`equip-${slot}-base-value-${index}`}
                  aria-invalid={fieldState.invalid}
                  placeholder='Enter a value'
                  autoComplete='off'
                  inputMode='decimal'
                />
              </InputGroup>

              <InputGroupButton
                type='button'
                variant='ghost'
                size='icon-xs'
                disabled={count <= 1}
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
