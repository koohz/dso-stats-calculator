"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  DSOBuilderFormSchema,
  DSOBuilderFormSchemaType,
} from "@/lib/schema/builder.schema";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useFormPersist } from "@liorpo/react-hook-form-persist";

export function BuilderForm({ children }: { children: React.ReactNode }) {
  const form = useForm<DSOBuilderFormSchemaType>({
    resolver: zodResolver(DSOBuilderFormSchema),
    mode: "all",
    reValidateMode: "onChange",
    shouldUnregister: false,
    
    defaultValues: {
      character: {
        characterClass: "mage",
        twoHands: true,
      },
      equip: {
        amulet: {
          gems: [],
        },
      },
    },
  });

  
  function onSubmit(data: DSOBuilderFormSchemaType) {

    toast("You submitted the following values:", {
      description: (
        <pre className='bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4'>
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius)  + 4px)",
      } as React.CSSProperties,
    });
  }

  const t = useTranslations("builder.equipment.slots");

  const { clear } = useFormPersist("DSOBuild", {
    control: form.control,
    setValue: form.setValue,
    dirty : true,
  });

  return (
    <FormProvider {...form}>
      <form
        id='form-rhf-array'
        className='w-full'
        onSubmit={form.handleSubmit(onSubmit)}>
        {children}

        {/* <div className='w-[var(--results-width)] fixed inset-y-2 right-2 rounded-xl bg-background border p-6'>
          <ResultPanel slot={"amulet"} />
        </div> */}

        

        <Button type='submit'>Submit</Button>
      </form>
    </FormProvider>
  );
}
