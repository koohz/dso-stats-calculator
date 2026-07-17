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
import { Switch } from "@/components/ui/switch";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { CHARACTER_CLASSES } from "@/lib/types/builder.types";
import { useTranslations } from "next-intl";
import { Controller, useFormContext } from "react-hook-form";

function WisdomContent() {
  const form = useFormContext<DSOBuilderFormSchemaType>();
  const t = useTranslations("builder.character");

  return (
    <div className='p-8'>
      <div className='max-w-5xl space-y-10 divide-y *:not-last:pb-8'>
        <div className='flex flex-1 flex-col justify-center gap-0.5 self-stretch'>
          <h2 className='text-xl font-semibold'>Character</h2>
          <p className='text-sm text-muted-foreground'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        {/* <FieldGroup>
          <Controller
            name='character.class'
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation='responsive' data-invalid={fieldState.invalid}>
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
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}>
                  <SelectTrigger
                    id='form-rhf-select-language'
                    aria-invalid={fieldState.invalid}
                    className='min-w-30'>
                    <SelectValue placeholder='Select' />
                  </SelectTrigger>
                  <SelectContent position='item-aligned'>
                    {CHARACTER_CLASSES.map((item) => (
                      <SelectItem value={item} key={item}>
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
                  <FieldLabel htmlFor='form-rhf-select-language'>
                    Use Two Hands Weapon
                  </FieldLabel>
                  <FieldDescription>
                    Select your character class.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldContent>
                <Switch
                  id='form-rhf-checkbox-responses'
                  name={field.name}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </Field>
            )}
          />
        </FieldGroup> */}
      </div>
    </div>
  );
}

export default WisdomContent;
