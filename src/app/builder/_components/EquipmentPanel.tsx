"use client";

import { EQUIPMENT_SLOTS } from "@/lib/types/builder.types";
import { EquipmentBaseSlot } from "./EquipmentBaseSlot";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EquipmentEnchantmentsSlot } from "./EquipmentEnchantmentsSlot";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { EquipmentGemsSlot } from "./EquipmentGemsSlot";
import { useTranslations } from "next-intl";
import { EquipmentUniqueValuesSlot } from "./EquipmentUniqueValuesSlot";
import ResultPanel from "./ResultPanel";
import { useEffect } from "react";

export function EquipmentPanel() {
  const t = useTranslations("builder.equipment.slots");
  useEffect(() => {
    console.log("mounted");
    return () => console.log("unmounted");
  }, []);
  return (
    <div>
      <Tabs defaultValue={EQUIPMENT_SLOTS[0]}>
        <TabsList variant='line' className='mb-2 flex-wrap h-auto!'>
          {EQUIPMENT_SLOTS.map((slot) => (
            <TabsTrigger key={slot} value={slot} type='button'>
              {t(slot)}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className='grid lg:grid-cols-4 gap-10 items-start'>
          {EQUIPMENT_SLOTS.map((slot) => (
            <TabsContent 
              key={slot}
              value={slot}
              className='col-span-2'>
                <div className='flex items-center justify-between'>
                  <h4 className='scroll-m-20 text-4xl font-semibold tracking-tight sm:text-xl xl:text-2xl'>
                    {t(slot)}
                  </h4>

                  <ResultPanel slot={slot} />
                </div>
                <div className='space-y-8'>
                  <EquipmentBaseSlot slotName={slot} />
                  <Separator />
                  <EquipmentEnchantmentsSlot slotName={slot} />
                  <Separator />
                  <EquipmentGemsSlot slotName={slot} />
                  <Separator />
                  <EquipmentUniqueValuesSlot slotName={slot} />
                </div>

            </TabsContent>
          ))}

          <Card className='sticky top-10 col-span-2'>
            <CardHeader>
              <CardTitle className='text-lg flex items-center justify-between'>
                Character Stats
              </CardTitle>
            </CardHeader>
            <CardContent className='space-y-8'>Some stats</CardContent>
          </Card>
        </div>
      </Tabs>
    </div>
  );
}
