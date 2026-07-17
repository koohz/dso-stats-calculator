import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { FC, Fragment } from "react";
import { FieldPath, useFormContext, useWatch } from "react-hook-form";
import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { EyeIcon } from "lucide-react";
import { EquipmentSection, EquipmentSlot } from "@/lib/types/builder.types";

const SECTION_RULES = {
  base: { percent: false, onItem: true },
  gems: { percent: false, onItem: true },
  enchantments: { percent: true, onItem: true },
  uniqueValues: null,
} as const;

interface EquipSectionPreviewCardProps {
  slot: EquipmentSlot;
  section: EquipmentSection;
}

const EquipSectionPreviewCard: FC<EquipSectionPreviewCardProps> = ({
  slot,
  section,
}) => {
  const fieldPath: FieldPath<DSOBuilderFormSchemaType> = `equip.${slot}.${section}`;

  const form = useFormContext<DSOBuilderFormSchemaType>();
  const results = useWatch({
    control: form.control,
    name: fieldPath,
  }) ?? [];

  const rules = SECTION_RULES[section];

  return (
    <HoverCard openDelay={50} closeDelay={50}>
      <HoverCardTrigger asChild>
        <Button type='button' size='icon-xs' variant='outline'>
          <EyeIcon />
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className='max-w-lg w-full' align='end' side="top">
        <div className='grid grid-cols-[auto_1fr] whitespace-nowrap gap-2'>
          {results.map((field, index) => {
            const percent = rules === null && "percent" in field ? field.percent : rules?.percent;
            const onItem = rules === null && "onItem" in field ? field.onItem : rules?.onItem;
            return (
              <Fragment key={index}>
                <span className='text-amber-400'>
                  + {field.value}
                  {percent && "%"}
                </span>
                <span>
                  {field.type} {onItem && "on this item"}
                </span>
              </Fragment>
            );
          })}
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};
EquipSectionPreviewCard.displayName = "Equipment Section Preview Card";
export default EquipSectionPreviewCard;
