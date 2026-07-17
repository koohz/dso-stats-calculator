"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EQUIPMENT_SLOTS } from "@/lib/types/builder.types";
import { useTranslations } from "next-intl";
import { EquipBaseValuesSection } from "./EquipBaseValuesSection";
import { EquipEnchantmentsSection } from "./EquipEnchantmentsSection";
import { EquipGemsSection } from "./EquipGemsSection";
import { EquipUniqueValuesSection } from "./EquipUniqueValuesSection";
import { Button } from "@/components/ui/button";
import { BrushIcon, PaintbrushIcon } from "lucide-react";
import { ResetEquipItemButton } from "./ResetEquipItemButton";

function EquipmentPage() {
  const t = useTranslations("builder.equipment.slots");
  return (
    <Tabs className='flex flex-col' defaultValue='amulet'>
      <div className='p-8 py-4 border-b'>
        <TabsList className='bg-transparent gap-2 h-auto!  rounded-none w-full flex-wrap'>
          {EQUIPMENT_SLOTS.map((item) => (
            <TabsTrigger key={item} value={item} className=''>
              {t(item)}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {EQUIPMENT_SLOTS.map((item) => (
        <TabsContent
          key={item}
          value={item}
          className=' p-8'>
          <div className='max-w-5xl space-y-10 divide-y *:not-last:pb-8'>

            <div className="flex justiify-between items-start">
              <div className='flex flex-1 flex-col justify-center gap-0.5 self-stretch'>
                <h2 className='text-xl font-semibold'>
                  <span className='text-muted-foreground'>Equip:</span> {t(item)}
                </h2>
                <p className='text-sm text-muted-foreground'>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </div>
              <div className="">
                <ResetEquipItemButton slot={item} />
              </div>
            </div>
            <EquipBaseValuesSection slot={item} />
            <EquipEnchantmentsSection slot={item} />
            <EquipGemsSection slot={item} />
            <EquipUniqueValuesSection slot={item} />
          </div>
        </TabsContent>
        
      ))}
      
    </Tabs>
  );
}

export default EquipmentPage;
