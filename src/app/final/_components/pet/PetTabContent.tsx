import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { useTranslations } from "next-intl";
import {
  useFormContext
} from "react-hook-form";
import { EquipSection } from "../equipment/EquipSection";
import { PetSection } from "./PetSection";

function PetTabContent() {
  const form = useFormContext<DSOBuilderFormSchemaType>();
  const t = useTranslations("builder.character");

  return (
    <div className='p-8'>
      <div className='max-w-5xl space-y-10 divide-y *:not-last:pb-8'>
        <div className='flex flex-1 flex-col justify-center gap-0.5 self-stretch'>
          <h2 className='text-xl font-semibold'>Pet</h2>
          <p className='text-sm text-muted-foreground'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        <PetSection />
        <EquipSection
          title="Collector's Bag Effect"
          description='asdasdsa'></EquipSection>
      </div>
    </div>
  );
}

export default PetTabContent;

