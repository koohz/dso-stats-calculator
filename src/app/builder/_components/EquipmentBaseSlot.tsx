"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BuilderConstants } from "@/lib/constants/builder.constants";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { EquipmentSlot, STAT_TYPES, StatType } from "@/lib/types/builder.types";
import { handleNumericInputChange } from "@/lib/builder.utils";
import { Settings2Icon } from "lucide-react";
import React, { useCallback, useMemo } from "react";
import {
  FieldPath,
  useController,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";
import EquipmentSlotWrapper from "./EquipmentSlotWrapper";
import RemoveRowButton from "./remove-row-button";
import SelectEnchantmentsOptions from "./SelectEchantmentsOptions";

interface EquipmentSlotProps {
  slotName: EquipmentSlot;
}

const SECTION_NAME = "base";

function EquipmentBaseSlotComponent({ slotName }: EquipmentSlotProps) {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const fieldPath: FieldPath<DSOBuilderFormSchemaType> = `equip.${slotName}.${SECTION_NAME}`;

  const { fieldState } = useController({
    name: fieldPath,
    control: form.control,
    exact: true,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: fieldPath,
  });

  const watchedValues = useWatch({
    control: form.control,
    name: fieldPath,
  });
  
  const usedEnchantments = useMemo(
    () => watchedValues?.map((v) => v.type) || [],
    [watchedValues]
  );

  const handleAppend = useCallback(() => {
    const next = STAT_TYPES.find((t) => !usedEnchantments.includes(t)) || "damage";
    append({ type: next, value: 0 });
  }, [append, usedEnchantments]);

  const handleRemove = useCallback((index: number) => remove(index), [remove]);

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_BASE_FIELDS,
    [fields.length]
  );

  return (
    <EquipmentSlotWrapper
      addAction={handleAppend}
      maxFieldSlots={BuilderConstants.MAX_BASE_FIELDS}
      fieldState={fieldState}
      fieldsSlots={fields.length}
      isAddDisabled={isAddDisabled}
      section={SECTION_NAME}
      action={
        <Button type='button' size='icon-xs' variant='outline'>
          <Settings2Icon />
        </Button>
      }>
      {fields.map((field, index) => (
        <Field
          key={field.id}
          data-invalid={fieldState.invalid}
          orientation={"horizontal"}>
          <EquipmentBaseSlotRow
            usedValues={usedEnchantments}
            slotName={slotName}
            fieldsLength={fields.length}
            handleRemove={handleRemove}
            index={index}
          />
        </Field>
      ))}
    </EquipmentSlotWrapper>
  );
}

export const EquipmentBaseSlot = React.memo(EquipmentBaseSlotComponent);
EquipmentBaseSlot.displayName = "Base Equipment Slot";

interface EquipmentBaseSlotRowProps {
  usedValues : StatType[],
  slotName: EquipmentSlot;
  index: number;
  fieldsLength: number;
  handleRemove: (index: number) => void;
}

const EquipmentBaseSlotRow = React.memo(
  ({
    index,
    slotName,
    usedValues,
    fieldsLength,
    handleRemove,
  }: EquipmentBaseSlotRowProps) => {
    const form = useFormContext<DSOBuilderFormSchemaType>();
    const fieldPath: FieldPath<DSOBuilderFormSchemaType> = `equip.${slotName}.${SECTION_NAME}.${index}`;

    const { fieldState: typeState, field: typeField } = useController({
      name: `${fieldPath}.type`,
      control: form.control,
    });

    const { fieldState: valueState, field: valueField } = useController({
      name: `${fieldPath}.value`,
      control: form.control,
    });

    return (
      <Field
        data-invalid={typeState.invalid || valueState.invalid}
        className='gap-2'>
        <div className='flex items-center gap-2'>
          <Select
            {...typeField}
            value={typeField.value}
            onValueChange={typeField.onChange}
            name={typeField.name}>
            <SelectTrigger
              className='w-full'
              id={`equip-${slotName}-${SECTION_NAME}-type-${index}`}
              aria-invalid={typeState.invalid}>
              <SelectValue placeholder='Select' />
            </SelectTrigger>
            <SelectContent position='item-aligned'>
              <SelectEnchantmentsOptions disabledValues={usedValues} />
            </SelectContent>
          </Select>

          <InputGroup>
            <InputGroupInput
              {...valueField}
              onChange={(e) => handleNumericInputChange(e, valueField.onChange)}
              autoComplete='off'
              inputMode="decimal"
              aria-invalid={valueState.invalid}
            />
          </InputGroup>

          <RemoveRowButton
            onClick={() => handleRemove(index)}
            disabled={fieldsLength <= BuilderConstants.MIN_BASE_FIELDS}
          />
        </div>
        {(typeState.error || valueState.error) && (
          <FieldError
            errors={[typeState.error, valueState.error].filter(Boolean)}
          />
        )}
      </Field>
    );
  }
);

EquipmentBaseSlotRow.displayName = "Base Equipment Slot Row";
