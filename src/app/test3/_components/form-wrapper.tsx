"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    FormProvider, useFieldArray,
    useForm
} from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
    Card, CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import {
    Field
} from "@/components/ui/field";
import {
    DSOBuilderFormSchema,
    DSOBuilderFormSchemaType,
} from "@/lib/schema/builder.schema";

export function NewFormWrapper({ children } : { children : React.ReactNode}) {
  const form = useForm<DSOBuilderFormSchemaType>({
    resolver: zodResolver(DSOBuilderFormSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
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

  React.useEffect(() => {
    console.log(form.formState.errors);
  }, [form.formState.errors]);


  return (
    <FormProvider {...form}>
      <form
        id='form-rhf-array'
        className='w-full sm:max-w-4xl'
        onSubmit={form.handleSubmit(onSubmit)}>
        {children}
      </form>
    </FormProvider>
  );
}
