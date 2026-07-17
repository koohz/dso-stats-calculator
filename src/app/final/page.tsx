"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EquipmentPage from "./_components/equipment/EquipTabContent";
import { BuilderForm } from "./_components/BuilderForm";
import ResultPanel from "./_components/result-panel";
import CharacterContent from "./_components/character";
import WisdomContent from "./_components/character/WisdomContent";
import HeroSection from "../builder/_components/hero-section";
import PetTabContent from "./_components/pet/PetTabContent";

function Page() {
  return (
    <div className="container">
        <HeroSection />
        <BuilderForm>
          <Tabs
            defaultValue='character'
            className='space-y-6 flex w-full col-start-2 col-span-3 items-center'>
            <TabsList variant={"line"} className='flex '>
              <TabsTrigger value='character'>Character</TabsTrigger>
              <TabsTrigger value='equipment'>Equipment</TabsTrigger>
              <TabsTrigger value='wisdom'>Wisdom</TabsTrigger>
              <TabsTrigger value='a'>Jewels</TabsTrigger>
              <TabsTrigger value='s'>Runes</TabsTrigger>
              <TabsTrigger value='ae'>Dragon Stones</TabsTrigger>
              <TabsTrigger value='pet'>Pet</TabsTrigger>
            </TabsList>
            <div className='grid lg:grid-cols-4 ring ring-border rounded-2xl min-h-screen'>
              <div className='col-span-3'>
                <TabsContent value='character'  /* forceMount className="data-[state=inactive]:hidden" */>
                  <CharacterContent />
                </TabsContent>
                <TabsContent value='equipment'  /* forceMount className="data-[state=inactive]:hidden" */ >
                  <EquipmentPage />
                </TabsContent>
        
                <TabsContent value='wisdom'   /* forceMount className="data-[state=inactive]:hidden" */>
                  {/* <WisdomContent /> */}
                </TabsContent>
                <TabsContent value='pet' /*   forceMount className="data-[state=inactive]:hidden" */>
                  <PetTabContent />
                </TabsContent>
              </div>
              <div className="border-l p-8 flex flex-col gap-4 justify-start items-start">
                <ResultPanel />
              </div>
            </div>
          </Tabs>
        </BuilderForm>
    </div>
  );
}

export default Page;
