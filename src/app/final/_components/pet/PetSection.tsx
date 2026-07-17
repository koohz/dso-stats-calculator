"use client";

import {
    Field, FieldError,
    FieldGroup,
    FieldLabel
} from "@/components/ui/field";
import {
    Select,
    SelectContent, SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import {
    STAT_TYPES,
    StatType
} from "@/lib/types/builder.types";
import {
    Controller,
    useFieldArray,
    useFormContext,
    useWatch,
} from "react-hook-form";
import { EquipSection } from "../equipment/EquipSection";
import SelectEnchantmentsOptions from "@/app/builder/_components/SelectEchantmentsOptions";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { handleNumericInputChange } from "@/lib/builder.utils";
import { PaintbrushIcon, PlusIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Empty,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import React, { useCallback, useMemo } from "react";
import { BuilderConstants } from "@/lib/constants/builder.constants";
import { CommandDialogDemo } from "./PetPicker";
import { Kbd } from "@/components/ui/kbd";


export const PetSection = () => {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: `pet`,
  });

  const isAddDisabled = React.useMemo(
    () => fields.length >= BuilderConstants.MAX_PET_FIELDS,
    [fields.length]
  );
  const watchedValues = useWatch({
    control: form.control,
    name: `pet`,
  });

  const usedEnchantments = useMemo(
    () => watchedValues?.map((v) => v.type) || [],
    [watchedValues]
  );
  const handleAppend = useCallback(() => {
    const next =
      STAT_TYPES.find((t) => !usedEnchantments.includes(t)) || "damage";
    append({ type: next, value: 0 });
  }, [append, usedEnchantments]);

  return (
    <EquipSection
      title='Pet'
      description='Fixed stats provided by pet.'
      actions={
        <>
        <CommandDialogDemo />
          <Button
            variant='outline'
            size='sm'
            type='button'
            onClick={() => replace([])}>
            <PaintbrushIcon />
            Clear
          </Button>
          <Button
          size='sm'
          type='button'
          variant='outline'
          className=''
          onClick={() => handleAppend()}
          disabled={isAddDisabled}>
          <PlusIcon />
          Add another
        </Button>
        </>
      }>
      <FieldGroup className='gap-2'>
        {!fields.length && (
          <Empty className='border border-dashed py-6'>
            <EmptyHeader>
              <EmptyMedia variant='icon'>A</EmptyMedia>
              <EmptyTitle>No pet values yet..</EmptyTitle>
            </EmptyHeader>
          </Empty>
        )}
        {fields.map((field, index) => {
          return (
            <PetSectionRow
              usedValues={usedEnchantments}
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
      {form.formState.errors.pet && (
        <FieldError
          errors={[form.formState.errors.pet.root, form.formState.errors.pet]}
        />
      )}
    </EquipSection>
  );
};

interface PetSectionRowProps {
  index: number;
  count: number;
  usedValues: StatType[];
  remove: (index?: number | number[] | undefined) => void;
}

export const PetSectionRow = ({
  usedValues,
  count,
  index,
  remove,
}: PetSectionRowProps) => {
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
        name={`pet.${index}.type`}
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
                id={`pet-type-${index}`}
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
        name={`pet.${index}.value`}
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <div className='flex items-center gap-2'>
              <InputGroup>
                <InputGroupInput
                  {...field}
                  onChange={(e) => handleNumericInputChange(e, field.onChange)}
                  id={`pet-value-${index}`}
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
                disabled={count <= BuilderConstants.MIN_PET_FIELDS}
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
