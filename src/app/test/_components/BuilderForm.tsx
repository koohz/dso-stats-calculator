"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import {
  DSOBuilderFormSchema,
  DSOBuilderFormSchemaType,
} from "@/lib/schema/builder.schema";
import { EquipBaseValuesSection } from "./equipment/EquipBaseValuesSection";
import { EquipEnchantmentsSection } from "./equipment/EquipEnchantmentsSection";
import { EquipGemsSection } from "./equipment/EquipGemsSection";
import { EquipUniqueValuesSection } from "./equipment/EquipUniqueValuesSection";
import { EQUIPMENT_SLOTS } from "@/lib/types/builder.types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslations } from "next-intl";
import ResultPanel from "@/app/builder/_components/ResultPanel";

export function BuilderForm() {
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

  const t = useTranslations("builder.equipment.slots");

  return (
    <FormProvider {...form}>
      <form
        id='form-rhf-array'
        className='w-full'
        onSubmit={form.handleSubmit(onSubmit)}>
        <Tabs
          orientation='vertical'
          className=' items-start justify-start flex-col lg:flex-row'>
          <div className='sticky top-0 bg-black/60 lg:min-h-screen p-6 basis-1/7 border-r'>
            <TabsList
              className='bg-transparent col-span-1 flex-row! lg:flex-col! overflow-x-auto! whitespace-nowrap!'
              variant={"line"}>
              <div className='w-full text-sm text-foreground'>Character</div>
              <TabsTrigger value='general'>General</TabsTrigger>
              <TabsTrigger value='general'>Widsom</TabsTrigger>
              <TabsTrigger value='general'>Pet</TabsTrigger>

              <div className='w-full text-sm text-foreground'>Equipment</div>
              {EQUIPMENT_SLOTS.map((slot) => (
                <TabsTrigger value={slot} key={slot} className='after:hidden'>
                  {t(slot)}
                </TabsTrigger>
              ))}
              <div className='w-full text-sm text-foreground'>Stones</div>
              <TabsTrigger value='runes'>Runes</TabsTrigger>
              <TabsTrigger value='jewels'>Jewels</TabsTrigger>
              <TabsTrigger value='runes'>Dragon Stones</TabsTrigger>
            </TabsList>
          </div>
          <div className='col-span-8'>
            {EQUIPMENT_SLOTS.map((slot) => (
              <TabsContent value={slot} key={slot} className='col-span-5'>
                <div className='grid'>
                  <header className='p-8 flex flex-col gap-2'>
                    <h3 className='scroll-m-20 text-4xl font-semibold tracking-tight sm:text-3xl xl:text-4xl'>
                      {t(slot)}
                    </h3>
                    <p className='text-muted-foreground text-[1.05rem] text-balance sm:text-base'>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                  </header>
                  <div className='grid *:not-last:rounded-b-none *:not-first:rounded-t-none bg-card'>
                    <EquipBaseValuesSection slot={slot} />
                    <EquipEnchantmentsSection slot={slot} />
                    <EquipGemsSection slot={slot} />
                    <EquipUniqueValuesSection slot={slot} />
                  </div>
                </div>
              </TabsContent>
            ))}
          </div>

          <div className='w-[var(--results-width)] hidden fixed inset-y-2 right-2 rounded-xl bg-background border p-6'>
            <ResultPanel slot={"amulet"} />
          </div>
        </Tabs>
      </form>
    </FormProvider>
  );
}
