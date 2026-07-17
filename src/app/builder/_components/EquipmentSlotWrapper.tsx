import { Button } from "@/components/ui/button";
import {
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { EquipmentSection } from "@/lib/types/builder.types";
import {
  GemIcon,
  PlusCircleIcon,
  PlusIcon,
  TableOfContents,
  Wand2Icon,
  WandIcon,
} from "lucide-react";
import { ControllerFieldState } from "react-hook-form";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useTranslations } from "next-intl";

const SECTION_ICONS: Record<EquipmentSection, React.ReactNode> = {
  base: <TableOfContents />,
  enchantments: <WandIcon />,
  gems: <GemIcon />,
  uniqueValues: <Wand2Icon />,
};

interface EquipmentSlotWrapperProps extends React.ComponentProps<"fieldset"> {
  section: EquipmentSection;
  action: React.ReactNode;
  fieldState: ControllerFieldState;
  fieldsSlots: number;
  maxFieldSlots: number;
  addAction: () => void;
  isAddDisabled: boolean;
}

function EquipmentSlotWrapper({
  children,
  fieldState,
  section,
  action,
  fieldsSlots,
  maxFieldSlots,
  addAction,
  isAddDisabled,
}: EquipmentSlotWrapperProps) {
  const t = useTranslations("builder.equipment.sections");

  return (
    <FieldSet className='gap-5' data-invalid={fieldState.invalid}>
      <div className='flex item-center justify-between'>
        <div>
          <FieldLegend variant='label'>
            {t(`${section}.title`, { count: 2 })}
          </FieldLegend>
          <FieldDescription className='text-balance'>
            {t(`${section}.description`)}
          </FieldDescription>
        </div>
        <div className='flex items-center gap-2'>{action}</div>
      </div>

      <FieldGroup className='gap-2'>
        {!fieldsSlots && (
          <Empty className='border border-dashed'>
            <EmptyHeader>
              <EmptyMedia variant='icon'>{SECTION_ICONS[section]}</EmptyMedia>
              <EmptyTitle>{t(`${section}.empty`)}</EmptyTitle>
            </EmptyHeader>
            <EmptyContent>
              <Button variant='outline' size='sm' onClick={addAction}>
                {t(`${section}.add`)}
              </Button>
            </EmptyContent>
          </Empty>
        )}

        {children}

        
      </FieldGroup>
        <div className="flex justify-end">
          <Button
              type='button'
              variant='ghost'
          
          
              onClick={addAction}
              disabled={isAddDisabled}>
              <PlusIcon /> {t(`${section}.add`)}
            </Button>
        </div>
      {fieldState.error && <FieldError errors={[fieldState.error]} />}
    </FieldSet>
  );
}

export default EquipmentSlotWrapper;
