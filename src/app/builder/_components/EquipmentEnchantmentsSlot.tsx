"use client";

import React, { useCallback } from "react";
import { Field, FieldError } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { EquipmentSlot } from "@/lib/types/builder.types";
import {
  FieldPath,
  useController,
  useFieldArray,
  useFormContext,
} from "react-hook-form";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BuilderConstants } from "@/lib/constants/builder.constants";
import RemoveRowButton from "./remove-row-button";
import { Kbd } from "@/components/ui/kbd";
import SelectEnchantmentsOptions from "./SelectEchantmentsOptions";
import EnchantmentFillSelector from "./EnchantmentFillSelector";
import EquipmentSlotWrapper from "./EquipmentSlotWrapper";
import EquipSectionPreviewCard from "./EquipmentSectionPreviewCard";
import { ButtonGroup } from "@/components/ui/button-group";
import { handleNumericInputChange } from "@/lib/builder.utils";

interface EquipmentSlotProps {
  slotName: EquipmentSlot;
}

const sectionName = "enchantments";

function EquipmentEnchantmentsSlotComponent({ slotName }: EquipmentSlotProps) {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const fieldPath: FieldPath<DSOBuilderFormSchemaType> = `equip.${slotName}.${sectionName}`;

  const { fieldState } = useController({
    name: fieldPath,
    control: form.control,
  });

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: fieldPath,
  });

  const handleAppend = useCallback(
    () => append({ type: "damage", value: 0 }),
    [append]
  );

  const handleRemove = useCallback((index: number) => remove(index), [remove]);

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_ENCHANTMENTS_FIELDS,
    [fields.length]
  );

  return (
    <EquipmentSlotWrapper
      addAction={handleAppend}
      maxFieldSlots={BuilderConstants.MAX_ENCHANTMENTS_FIELDS}
      fieldState={fieldState}
      fieldsSlots={fields.length}
      isAddDisabled={isAddDisabled}
      section={sectionName}
      action={
        <>
          <EnchantmentFillSelector onSelect={replace} />
          <EquipSectionPreviewCard slot={slotName} section={sectionName} />
        </>
      }>
      {fields.map((field, index) => (
        <Field key={field.id} data-invalid={fieldState.invalid}>
          <EquipmentEnchantmentSlotRow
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

export const EquipmentEnchantmentsSlot = React.memo(
  EquipmentEnchantmentsSlotComponent
);
EquipmentEnchantmentsSlot.displayName = "Enchantments Equipment Slot";

interface EquipmentEnchantmentSlotRowProps {
  slotName: EquipmentSlot;
  index: number;
  fieldsLength: number;
  handleRemove: (index: number) => void;
}

const EquipmentEnchantmentSlotRow = React.memo(
  ({
    index,
    slotName,
    fieldsLength,
    handleRemove,
  }: EquipmentEnchantmentSlotRowProps) => {
    const form = useFormContext<DSOBuilderFormSchemaType>();
    const fieldPath: FieldPath<DSOBuilderFormSchemaType> = `equip.${slotName}.${sectionName}.${index}`;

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
        orientation={"horizontal"}
        className='gap-2'>
        <ButtonGroup className='w-full'>
          <Select
            {...typeField}
            value={typeField.value}
            onValueChange={typeField.onChange}
            name={typeField.name}>
            <SelectTrigger
              className='w-full flex-1'
              id={`equip-${slotName}-${sectionName}-type-${index}`}
              aria-invalid={typeState.invalid}>
              <SelectValue placeholder='Select' />
            </SelectTrigger>
            <SelectContent position='item-aligned'>
              <SelectEnchantmentsOptions />
            </SelectContent>
          </Select>
          <InputGroup className='w-max pr-2'>
            <InputGroupAddon>
              <InputGroupText className="whitespace-nowrap">on this item</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </ButtonGroup>
        <InputGroup>
          <InputGroupInput
            {...valueField}
            onChange={(e) => handleNumericInputChange(e, valueField.onChange)}
            autoComplete='off'
            aria-invalid={valueState.invalid}
          />
          <InputGroupAddon align='inline-end'>
            <Kbd>%</Kbd>
          </InputGroupAddon>
        </InputGroup>

        <RemoveRowButton
          onClick={() => handleRemove(index)}
          disabled={fieldsLength <= BuilderConstants.MIN_ENCHANTMENTS_FIELDS}
        />

        {(typeState.error || valueState.error) && (
          <FieldError
            errors={[typeState.error, valueState.error].filter(Boolean)}
          />
        )}
      </Field>
    );
  }
);

EquipmentEnchantmentSlotRow.displayName = "Base Equipment Slot Row";
