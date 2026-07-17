"use client";

import React, { useCallback } from "react";
import { Field, FieldError } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import { PercentIcon, Settings2Icon } from "lucide-react";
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
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BuilderConstants } from "@/lib/constants/builder.constants";
import RemoveRowButton from "./remove-row-button";
import SelectEnchantmentsOptions from "./SelectEchantmentsOptions";
import EquipmentSlotWrapper from "./EquipmentSlotWrapper";
import { ButtonGroup } from "@/components/ui/button-group";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import EquipSectionPreviewCard from "./EquipmentSectionPreviewCard";
import { handleNumericInputChange } from "@/lib/builder.utils";

interface EquipmentSlotProps {
  slotName: EquipmentSlot;
}

const sectionName = "uniqueValues";

function EquipmentUniqueValuesSlotComponent({ slotName }: EquipmentSlotProps) {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const fieldPath: FieldPath<DSOBuilderFormSchemaType> = `equip.${slotName}.${sectionName}`;

  const { fieldState } = useController({
    name: fieldPath,
    control: form.control,
    exact: true,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: fieldPath,
  });

  const handleAppend = useCallback(
    () => append({ type: "damage", value: 0, onItem: true, percent: true }),
    [append]
  );

  const handleRemove = useCallback((index: number) => remove(index), [remove]);

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_UNIQUEVALUES_FIELDS,
    [fields.length]
  );

  return (
    <EquipmentSlotWrapper
      addAction={handleAppend}
      maxFieldSlots={BuilderConstants.MAX_UNIQUEVALUES_FIELDS}
      fieldState={fieldState}
      fieldsSlots={fields.length}
      isAddDisabled={isAddDisabled}
      section={sectionName}
      action={
        <div className='flex items-center gap-1'>
          <Button type='button' size='icon-xs' variant='outline'>
            <Settings2Icon />
          </Button>
          <EquipSectionPreviewCard slot={slotName} section={sectionName} />
        </div>
      }>
      {fields.map((field, index) => (
        <Field
          key={field.id}
          data-invalid={fieldState.invalid}
          orientation={"horizontal"}>
          <EquipmentUniqueValuesSlotRow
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

export const EquipmentUniqueValuesSlot = React.memo(
  EquipmentUniqueValuesSlotComponent
);
EquipmentUniqueValuesSlot.displayName = "Unique Values Equipment Slot";

interface EquipmentUniqueValuesSlotRowProps {
  slotName: EquipmentSlot;
  index: number;
  fieldsLength: number;
  handleRemove: (index: number) => void;
}

const EquipmentUniqueValuesSlotRow = React.memo(
  ({
    index,
    slotName,
    fieldsLength,
    handleRemove,
  }: EquipmentUniqueValuesSlotRowProps) => {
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

    const { fieldState: onItemState, field: onItemField } = useController({
      name: `${fieldPath}.onItem`,
      control: form.control,
    });

    const { fieldState: percentState, field: percentField } = useController({
      name: `${fieldPath}.percent`,
      control: form.control,
    });

    return (
      <Field
        data-invalid={typeState.invalid || valueState.invalid}
        
        className='gap-2'>
          <div className="flex items-center gap-2">
        <ButtonGroup className='w-full' orientation={"horizontal"}>
          <Select
            {...typeField}
            value={typeField.value}
            onValueChange={typeField.onChange}
            name={typeField.name}>
            <SelectTrigger
              className='flex-1'
              id={`equip-${slotName}-${sectionName}-type-${index}`}
              aria-invalid={typeState.invalid}>
              <SelectValue placeholder='Select' />
            </SelectTrigger>
            <SelectContent position='item-aligned'>
              <SelectSeparator />
              <SelectEnchantmentsOptions />
            </SelectContent>
          </Select>
          <InputGroup className='w-max pr-2'>
            <InputGroupAddon>
              <Label className='whitespace-pre'>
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
        <InputGroup>
          <InputGroupInput
            {...valueField}
            onChange={(e) => handleNumericInputChange(e, valueField.onChange)}
            autoComplete='off'
            aria-invalid={valueState.invalid}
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

        <RemoveRowButton
          onClick={() => handleRemove(index)}
          disabled={fieldsLength <= BuilderConstants.MIN_UNIQUEVALUES_FIELDS}
        />
      </div>
        {(typeState.error ||
          valueState.error ||
          percentState.error ||
          onItemState.error) && (
          <FieldError
            errors={[
              typeState.error,
              valueState.error,
              percentState.error,
              onItemState.error,
            ].filter(Boolean)}
          />
        )}
      </Field>
    );
  }
);

EquipmentUniqueValuesSlotRow.displayName = "Unique Values Equipment Slot Row";
