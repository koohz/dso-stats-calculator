import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { handleNumericInputChange } from "@/lib/builder.utils";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { CHARACTER_CLASSES, CharacterClass } from "@/lib/types/builder.types";
import {
  BombIcon,
  BowArrowIcon,
  LucideIcon,
  SwordIcon,
  WandIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { ReactNode } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

const CHARACTER_CLASSES_ICONS: Record<CharacterClass, ReactNode> = {
  dragonknight: <SwordIcon />,
  dwarf: <BombIcon />,
  mage: <WandIcon />,
  ranger: <BowArrowIcon />,
};

function CharacterContent() {
  const form = useFormContext<DSOBuilderFormSchemaType>();
  const t = useTranslations("builder.character");

  const isDragonKnight =
    useWatch({
      control: form.control,
      name: `character.characterClass`,
    }) === "dragonknight";

  const isMage =
    useWatch({
      control: form.control,
      name: `character.characterClass`,
    }) === "mage";

  return (
    <div className='p-8'>
      <div className='max-w-5xl space-y-10 divide-y *:not-last:pb-8'>
        <div className='flex flex-1 flex-col justify-center gap-0.5 self-stretch'>
          <h2 className='text-xl font-semibold'>Character</h2>
          <p className='text-sm text-muted-foreground'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        <FieldGroup>
          <Controller
            name='character.characterClass'
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                orientation='responsive'
                data-invalid={fieldState.invalid}
                key={field.value}>
                <FieldContent>
                  <FieldLabel htmlFor='form-rhf-select-language'>
                    Character Class
                  </FieldLabel>
                  <FieldDescription>
                    Select your character class.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldContent>
                <Select
                  {...field}
                  onValueChange={(val) => field.onChange(val)}
                  value={field.value}
                  name={field.name}>
                  <SelectTrigger
                    id='form-rhf-select-language'
                    aria-invalid={fieldState.invalid}
                    className='min-w-30'>
                    <SelectValue placeholder='Select' />
                  </SelectTrigger>
                  <SelectContent position='item-aligned'>
                    {CHARACTER_CLASSES.map((item) => (
                      <SelectItem value={item} key={item}>
                        {CHARACTER_CLASSES_ICONS[item]}
                        {t(`classes.${item}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            )}
          />

          <Controller
            name='character.twoHands'
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation='responsive' data-invalid={fieldState.invalid}>
                <FieldContent>
                  <FieldLabel>Use Two-Handed Weapon</FieldLabel>
                  <FieldDescription>
                    Enable if your build use a two-handed weapon. This will
                    disable the second hand item.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldContent>
                <Switch
                  name={field.name}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </Field>
            )}
          />

          {isDragonKnight && (
            <div className='flex flex-col'>
              <Controller
                name={`character.bonusSkill.type`}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}  orientation='responsive'>
                    <FieldContent>
                      <FieldLabel>Use Two-Handed Weapon</FieldLabel>
                      <FieldDescription>
                        Enable if your build use a two-handed weapon. This will
                        disable the second hand item.
                      </FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </FieldContent>
                    <Select
                      {...field}
                      value={field.value}
                      onValueChange={field.onChange}
                      name={field.name}>
                      <SelectTrigger
                        className='w-full'
                        id={`character-bonus-skill-type`}
                        aria-invalid={fieldState.invalid}>
                        <SelectValue placeholder='Select base value enchantment' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='attackSpeed'>
                          Quick Strike
                        </SelectItem>
                        <SelectItem value='armorValue'>
                          Immovable Wall
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name={`character.bonusSkill.value`}
                control={form.control}
                defaultValue={0}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className='flex items-center gap-2'>
                      <InputGroup>
                        <InputGroupInput
                          {...field}
                          onChange={(e) =>
                            handleNumericInputChange(e, field.onChange)
                          }
                          id={`character-bonus-skill-type`}
                          aria-invalid={fieldState.invalid}
                          placeholder='Enter a value'
                          autoComplete='off'
                          inputMode='decimal'
                        />
                      </InputGroup>
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
          )}
        </FieldGroup>
      </div>
    </div>
  );
}

export default CharacterContent;
