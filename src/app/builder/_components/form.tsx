import { toast } from "sonner";
import {
  DSOBuilderFormSchema,
  DSOBuilderFormSchemaType,
} from "@/lib/schema/builder.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { EquipmentPanel } from "./EquipmentPanel";
import { Button } from "@/components/ui/button";
import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { EQUIPMENT_SLOTS } from "@/lib/types/builder.types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const BuilderForm = () => {
  const defaultEquip = Object.fromEntries(
    EQUIPMENT_SLOTS.map((slot) => [
      slot,
      {
        base: [
          {
            type: "damage",
            value: 0,
          },
        ],
        gems: [],
        enchantments: [
          {
            type: "damage",
            value: 0,
          },
        ],
        uniqueValues: [],
      },
    ])
  );

  const form = useForm<DSOBuilderFormSchemaType>({
    reValidateMode: "onChange",
    resolver: zodResolver(DSOBuilderFormSchema),
    defaultValues: {
      equip: defaultEquip,
    },
  });

  function onSubmit(data: DSOBuilderFormSchemaType) {
    toast("You submitted the following values:", {
      description: (
        <ScrollArea className='h-[80vh]'>
          <pre className='bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4 text-xxs'>
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        </ScrollArea>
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

  return (
    <FormProvider {...form}>
      <form
        id='form-rhf-demo'
        onSubmit={form.handleSubmit(onSubmit)}
        autoComplete=''>
        <input
          autoComplete='false'
          name='hidden'
          type='text'
          className='hidden'></input>

        <div className="container">
          <Tabs defaultValue='equip'>
            <TabsList variant={"line"} className="mx-auto">
              <TabsTrigger value='equip'>Equipment</TabsTrigger>
              <TabsTrigger value='asd'>Wisdom</TabsTrigger>
              <TabsTrigger value='password'>Jewels</TabsTrigger>
              <TabsTrigger value='password'>Runes</TabsTrigger>
            </TabsList>
            <TabsContent value='equip' className="mx-auto">
              <EquipmentPanel />
            </TabsContent>
            <TabsContent value='password'>Change your password here.</TabsContent>
          </Tabs>
        </div>

        

        <Button type='submit'>Submit</Button>
      </form>
    </FormProvider>
  );
};

export default BuilderForm;
