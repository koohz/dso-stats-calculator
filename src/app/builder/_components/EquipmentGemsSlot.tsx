"use client";

import React, { useCallback } from "react";
import { Field, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { CopyIcon, Settings2Icon } from "lucide-react";
import { EquipmentSlot, GemTier, StatType } from "@/lib/types/builder.types";
import {
  FieldPath,
  useController,
  useFieldArray,
  useFormContext,
} from "react-hook-form";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { BuilderConstants } from "@/lib/constants/builder.constants";
import RemoveRowButton from "./remove-row-button";
import { EquipmentGemPicker } from "@/app/builder/_components/EquipmentGemPicker";
import EquipmentSlotWrapper from "./EquipmentSlotWrapper";
import EquipSectionPreviewCard from "./EquipmentSectionPreviewCard";
import { InputGroupButton } from "@/components/ui/input-group";

interface EquipmentSlotProps {
  slotName: EquipmentSlot;
}

const sectionName = "gems";

function EquipmentGemsSlotComponent({ slotName }: EquipmentSlotProps) {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const fieldPath: FieldPath<DSOBuilderFormSchemaType> = `equip.${slotName}.${sectionName}`;

  const { fieldState } = useController({
    name: fieldPath,
    control: form.control,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: fieldPath,
  });

  const handleAppend = useCallback(
    () => append(BuilderConstants.DEFAULT_ADD_GEM),
    [append]
  );

  const handleRemove = useCallback((index: number) => remove(index), [remove]);

  const handleClone = useCallback(
    ({ type, value }: { type: StatType[]; value: GemTier }) => {
      append({ type, value });
    },
    [append]
  );

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_GEMS_FIELDS,
    [fields.length]
  );

  return (
    <EquipmentSlotWrapper
      addAction={handleAppend}
      maxFieldSlots={BuilderConstants.MAX_GEMS_FIELDS}
      fieldState={fieldState}
      fieldsSlots={fields.length}
      isAddDisabled={isAddDisabled}
      section={sectionName}
      action={
        <>
          <Button type='button' size='icon-xs' variant='outline'>
            <Settings2Icon />
          </Button>
          <EquipSectionPreviewCard slot={slotName} section={sectionName} />
        </>
      }>
      {fields.map((field, index) => (
        <Field key={field.id}>
          <EquipmentGemSlotRow
            slotName={slotName}
            fieldsLength={fields.length}
            handleClone={handleClone}
            handleRemove={handleRemove}
            index={index}
          />
        </Field>
      ))}
    </EquipmentSlotWrapper>
  );
}

export const EquipmentGemsSlot = React.memo(EquipmentGemsSlotComponent);
EquipmentGemsSlot.displayName = "Gems Equipment Slot";

interface EquipmentGemSlotRowProps {
  slotName: EquipmentSlot;
  index: number;
  fieldsLength: number;
  handleRemove: (index: number) => void;
  handleClone: (clone: { type: StatType[]; value: GemTier }) => void;
}

const EquipmentGemSlotRow = React.memo(
  ({
    index,
    slotName,
    fieldsLength,
    handleRemove,
    handleClone,
  }: EquipmentGemSlotRowProps) => {
    const form = useFormContext<DSOBuilderFormSchemaType>();
    const fieldPath: FieldPath<DSOBuilderFormSchemaType> = `equip.${slotName}.${sectionName}.${index}`;

    const { fieldState: typeState, field: typeField } = useController({
      name: `${fieldPath}.type`,
      control: form.control,
    });

    const { fieldState: valueState, field: tierField } = useController({
      name: `${fieldPath}.value`,
      control: form.control,
    });

    return (
      <>
        <Field
          data-invalid={typeState.invalid || valueState.invalid}
          orientation={"horizontal"}
          className='gap-2'>
          <EquipmentGemPicker
            invalid={typeState.invalid || valueState.invalid}
            typeValue={typeField.value}
            onTypeChange={typeField.onChange}
            tierValue={tierField.value}
            onTierChange={tierField.onChange}
          />
          <InputGroupButton
            type='button'
            variant='ghost'
            size='icon-xs'
            disabled={fieldsLength >= BuilderConstants.MAX_GEMS_FIELDS}
            onClick={() =>
              handleClone({ type: typeField.value, value: tierField.value })
            }
            aria-label={`Clone`}>
            <CopyIcon />
          </InputGroupButton>
          <RemoveRowButton
            onClick={() => handleRemove(index)}
            disabled={fieldsLength <= BuilderConstants.MIN_GEMS_FIELDS}
          />
        </Field>
        {(typeState.error || valueState.error) && (
          <FieldError
            errors={[typeState.error, valueState.error].filter(Boolean)}
          />
        )}
      </>
    );
  }
);

EquipmentGemSlotRow.displayName = "Gems Equipment Slot Row";
