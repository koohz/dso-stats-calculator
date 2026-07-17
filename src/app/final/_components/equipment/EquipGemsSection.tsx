import { CopyIcon, Paintbrush, PlusIcon, XIcon } from "lucide-react";
import {
  Controller,
  useController,
  useFieldArray,
  useFormContext,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { InputGroupButton } from "@/components/ui/input-group";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { EquipSection } from "./EquipSection";
import { EquipmentSlot, GemTier, StatType } from "@/lib/types/builder.types";
import React, { useCallback } from "react";
import { BuilderConstants } from "@/lib/constants/builder.constants";
import { EquipmentGemPicker } from "@/app/builder/_components/EquipmentGemPicker";

interface EquipGemsSectionProps {
  slot: EquipmentSlot;
}

export const EquipGemsSection = ({ slot }: EquipGemsSectionProps) => {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: `equip.${slot}.gems`,
  });

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_GEMS_FIELDS,
    [fields.length]
  );

  const handleAppend = useCallback(
    () => append(BuilderConstants.DEFAULT_ADD_GEM),
    [append]
  );

  const handleClone = useCallback(
    ({ type, value }: { type: StatType[]; value: GemTier }) => {
      append({ type, value });
    },
    [append]
  );

  return (
    <EquipSection
      title='Gems'
      description='Fixed bonuses added based on gem type and tier.'
      actions={
        <>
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
              <EmptyTitle>No gems added yet..</EmptyTitle>
            </EmptyHeader>
          </Empty>
        )}
        {fields.map((field, index) => {
          return (
            <EquipGemsSectionRow
              slot={slot}
              key={field.id}
              index={index}
              clone={handleClone}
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
      {form.formState.errors.equip?.[slot]?.gems && (
        <FieldError
          errors={[
            form.formState.errors.equip?.[slot]?.gems.root,
            form.formState.errors.equip?.[slot]?.gems,
          ]}
        />
      )}
    </EquipSection>
  );
};

interface EquipGemsSectionRowProps {
  slot: EquipmentSlot;
  index: number;
  count: number;
  remove: (index?: number | number[] | undefined) => void;
  clone: (clone: { type: StatType[]; value: GemTier }) => void;
}

const EquipGemsSectionRow = ({
  slot,
  index,
  count,
  clone,
  remove,
}: EquipGemsSectionRowProps) => {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const { fieldState: typeState, field: typeField } = useController({
    name: `equip.${slot}.gems.${index}.type`,
    control: form.control,
  });

  const { fieldState: valueState, field: tierField } = useController({
    name: `equip.${slot}.gems.${index}.value`,
    control: form.control,
  });
  return (
    <div className='grid grid-cols-1 gap-y-4 gap-x-2'>
      {index === 0 && (
        <>
          <FieldLabel>Gem</FieldLabel>
        </>
      )}

      <Field data-invalid={typeState.invalid || valueState.invalid}>
        <div className='flex items-center gap-2'>
          <EquipmentGemPicker
            invalid={typeState.invalid || valueState.invalid}
            typeValue={typeField.value || []}
            onTypeChange={typeField.onChange}
            tierValue={tierField.value}
            onTierChange={tierField.onChange}
          />
          <InputGroupButton
            type='button'
            variant='ghost'
            size='icon-xs'
            disabled={count >= BuilderConstants.MAX_GEMS_FIELDS}
            onClick={() =>
              clone({ type: typeField.value, value: tierField.value })
            }
            aria-label={`Clone`}>
            <CopyIcon />
          </InputGroupButton>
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

        {typeState.invalid ||
          (valueState.invalid && (
            <FieldError errors={[typeState.error, valueState.error]} />
          ))}
      </Field>
    </div>
  );
};
