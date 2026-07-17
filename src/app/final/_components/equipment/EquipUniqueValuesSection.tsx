import { PaintbrushIcon, PaintBucketIcon, PercentIcon, PlusIcon, XIcon } from "lucide-react";
import {
  Controller,
  useController,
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
import { ButtonGroup } from "@/components/ui/button-group";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface EquipUniqueValuesSectionProps {
  slot: EquipmentSlot;
}

export const EquipUniqueValuesSection = ({
  slot,
}: EquipUniqueValuesSectionProps) => {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: `equip.${slot}.uniqueValues`,
  });

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_UNIQUEVALUES_FIELDS,
    [fields.length]
  );

  const handleAppend = useCallback(
    () => append({ type: "damage", value: 0, onItem: true, percent: true }),
    [append]
  );

  return (
    <EquipSection
      title='Unique Values'
      description='Unique item effects that grant special bonuses to the item or to the character’s overall stats. They can be flat or percentage-based.'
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
        {!fields.length && (
          <Empty className='border border-dashed py-6'>
            <EmptyHeader>
              <EmptyMedia variant='icon'>A</EmptyMedia>
              <EmptyTitle>No unique values yet..</EmptyTitle>
            </EmptyHeader>
          </Empty>
        )}
      <FieldGroup className='gap-2'>
        
        {fields.map((field, index) => {
          return (
            <EquipUniqueValuesRow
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
      {form.formState.errors.equip?.[slot]?.uniqueValues && (
        <FieldError
          errors={[
            form.formState.errors.equip?.[slot]?.uniqueValues.root,
            form.formState.errors.equip?.[slot]?.uniqueValues,
          ]}
        />
      )}
    </EquipSection>
  );
};

interface EquipUniqueValuesRowProps {
  slot: EquipmentSlot;
  index: number;
  count: number;
  remove: (index?: number | number[] | undefined) => void;
}

const EquipUniqueValuesRow = ({
  slot,
  index,
  count,
  remove,
}: EquipUniqueValuesRowProps) => {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const { fieldState: onItemState, field: onItemField } = useController({
    name: `equip.${slot}.uniqueValues.${index}.onItem`,
    control: form.control,
  });

  const { fieldState: percentState, field: percentField } = useController({
    name: `equip.${slot}.uniqueValues.${index}.percent`,
    control: form.control,
  });

  return (
    <div className='grid grid-cols-[1fr_1fr] gap-y-4 gap-x-2'>
      {index === 0 && (
        <>
          <FieldLabel>Unique Enchantment</FieldLabel>
          <FieldLabel>Value</FieldLabel>
        </>
      )}

      <Controller
        name={`equip.${slot}.uniqueValues.${index}.type`}
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <ButtonGroup className='w-full' orientation={"horizontal"}>
              <Select
                {...field}
                value={field.value}
                onValueChange={field.onChange}
                name={field.name}>
                <SelectTrigger
                  className='flex-1'
                  id={`equip-${slot}-uniqueValues-type-${index}`}
                  aria-invalid={fieldState.invalid}>
                  <SelectValue placeholder='Select base value enchantment' />
                </SelectTrigger>
                <SelectContent>
                  <SelectEnchantmentsOptions />
                </SelectContent>
              </Select>
              <InputGroup className='w-max pr-2'>
                <InputGroupAddon className="w-auto">
                  <Label className='whitespace-pre text-xs'>
                    on this item
                    <Switch
                      size='sm'
                      onCheckedChange={onItemField.onChange}
                      checked={onItemField.value}
                    />
                  </Label>
                </InputGroupAddon>
              </InputGroup>
            </ButtonGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name={`equip.${slot}.uniqueValues.${index}.value`}
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <div className='flex items-center gap-2'>
              <InputGroup>
                <InputGroupInput
                  {...field}
                  onChange={(e) => handleNumericInputChange(e, field.onChange)}
                  id={`equip-${slot}-uniqueValues-value-${index}`}
                  aria-invalid={fieldState.invalid}
                  placeholder='Enter a value'
                  autoComplete='off'
                  inputMode='decimal'
                />
              
              <InputGroupAddon align={"inline-end"}>
                <Label className='whitespace-pre'>
                  <PercentIcon size={12} />
                  <Switch
                    size='sm'
                    onCheckedChange={percentField.onChange}
                    checked={percentField.value}
                  />
                </Label>
              </InputGroupAddon>

              </InputGroup>
              <InputGroupButton
                type='button'
                variant='ghost'
                size='icon-xs'
                disabled={count <= BuilderConstants.MIN_UNIQUEVALUES_FIELDS}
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
