import { calcEquipStats } from "@/lib/builder.utils";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { EQUIPMENT_SLOTS, StatType } from "@/lib/types/builder.types";
import React, { Suspense } from "react";
import { useFormContext, useWatch } from "react-hook-form";

type CalculatedItem = Record<StatType, number>;

function ResultPanel() {
  const {
    control,
    formState: { isReady },
  } = useFormContext<DSOBuilderFormSchemaType>();

  const equip = useWatch({
    control,
    name: `equip`,
  });

  const res = React.useMemo(
    () => EQUIPMENT_SLOTS.map((slot) => calcEquipStats(slot, equip[slot])),
    [equip, isReady]
  );

  function sumAllTotals(
    data: Array<Record<StatType, { total: number }>>
  ): CalculatedItem {
    const result = {} as CalculatedItem;

    for (const stat of Object.values<StatType>(
      Object.keys(data[0]) as StatType[]
    )) {
      result[stat] = 0;
    }

    for (const item of data) {
      for (const stat in result) {
        result[stat as StatType] += item[stat as StatType]?.total ?? 0;
      }
    }

    return result;
  }

  if (!isReady) return <div>LOADING</div>;

  return (
    <div>
      <div className='flex flex-1 flex-col gap-0.5 '>
        <h2 className='text-xl font-semibold'>Stats</h2>
        <p className='text-sm text-muted-foreground'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
      <div className=''>
        <Suspense fallback={<div>LOADING</div>}>
          <pre>{JSON.stringify(sumAllTotals(res), null, 2)}</pre>
        </Suspense>
      </div>
    </div>
  );
}

export default ResultPanel;
