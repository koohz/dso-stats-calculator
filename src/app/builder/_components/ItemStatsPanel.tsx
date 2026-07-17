import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { EquipmentSlot } from "@/lib/types/builder.types";
import { useEffect, useState } from "react";
import { FieldPath, useFormContext } from "react-hook-form";

interface ItemStatsPanelProps {
  slotName : EquipmentSlot;
}


function ItemStatsPanel({ slotName } : ItemStatsPanelProps) {
  const { subscribe } = useFormContext<DSOBuilderFormSchemaType>();
  const [data, setData] = useState<DSOBuilderFormSchemaType>();

  const [hideUnused, setHideUnused] = useState(true);

  const fieldPath : FieldPath<DSOBuilderFormSchemaType> = `equip.${slotName}`
  useEffect(() => {
    // make sure to unsubscribe;
    const callback = subscribe({
      name : fieldPath,
      formState: {
        values: true,
      },
      callback: ({ values }) => {
        setData(values);
      },
    });

    return () => callback();

    // You can also just return the subscribe
    // return subscribe();
  }, [subscribe, fieldPath]);

  return (
    <div>
      <Label>
        Hide unused enchantments
        <Switch checked={hideUnused} onCheckedChange={setHideUnused} />
      </Label>
      <pre className='bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4 text-xxs'>
        <code>{JSON.stringify(data, null, 2)}</code>
      </pre>
    </div>
  );
}

export default ItemStatsPanel;
