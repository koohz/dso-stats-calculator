import { ButtonGroup } from "@/components/ui/button-group";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import { useIsMobile } from "@/lib/hooks/use-mobile";

interface EquipSectionProps extends React.PropsWithChildren {
  title: React.ReactNode;
  description: React.ReactNode;
  actions?: React.ReactNode;
}

export function EquipSection({
  title,
  description,
  children,
  actions,
}: EquipSectionProps) {
  const isMobile = useIsMobile();

  return (
    <FieldSet className='p-8 rounded-2xl border'>
      <div className='flex justify-between'>
        <div>
          <FieldLegend>{title}</FieldLegend>
          <FieldDescription>{description}</FieldDescription>
        </div>
        {actions && (
          <ButtonGroup orientation={isMobile ? "vertical" : "horizontal"}>
            {actions}
          </ButtonGroup>
        )}
      </div>

      <div className=''>
        <div className=''>{children}</div>
      </div>
    </FieldSet>
  );
}
