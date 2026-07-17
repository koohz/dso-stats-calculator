import { calcEquipStats } from "@/lib/builder.utils";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { EquipmentSlot, STAT_TYPES } from "@/lib/types/builder.types";
import { EyeIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import EnchantmentIndicator from "./EnchantmentIndicator";
import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useIsMobile } from "@/lib/hooks/use-mobile";

const NumberFormat = new Intl.NumberFormat("en-EN", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 3,
  useGrouping: false,
  style: "decimal",
});
interface ResultPanelProps {
  slot: EquipmentSlot;
}

const ResultPanel: React.FC<ResultPanelProps> = ({ slot }) => {
  const isMobile = useIsMobile();
  const t = useTranslations("builder");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { control } = useFormContext<DSOBuilderFormSchemaType>();

  const equip = useWatch({
    control,
    name: `equip.${slot}`,
  });

  const res = React.useMemo(() => calcEquipStats(slot, equip), [slot, equip]);

  return (
        <ScrollArea className='flex-1 px-4  overflow-y-auto'>
          <div className='border space-y-2 rounded-md'>
            <Table>
              <TableBody>
                {STAT_TYPES.map((type) => (
                  <TableRow key={type}>
                    <TableCell className='font-medium'>
                      <div className='flex items-center gap-1'>
                        <EnchantmentIndicator enchantment={type} />{" "}
                        {t(`enchantments.${type}`)}
                      </div>
                      {showAdvanced && (
                        <div className='ml-3 text-xs text-muted-foreground border-l pl-2'>
                          <div>{t(`enchantments.absolute`)}</div>
                          <div>{t(`enchantments.relative`)}</div>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className='text-right font-mono text-xs'>
                      <div>{NumberFormat.format(res[type].total)}</div>
                      {showAdvanced && (
                        <div className='text-xs text-muted-foreground'>
                          <div>{NumberFormat.format(res[type].absolute)}</div>
                          <div>{NumberFormat.format(res[type].relative)}%</div>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </ScrollArea>
/*         <DrawerFooter>
          <DrawerClose asChild>
            <Button variant='outline' type='button'>
              Close
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer> */
  );

  return (
    <Sheet modal={false}>
      <SheetTrigger asChild>
        <Button variant={"secondary"} size={"sm"}>
          <EyeIcon aria-label='Show Item Stats' /> Item Stats
        </Button>
      </SheetTrigger>
      <SheetContent
        className='rounded-2xl border lg:top-2! lg:bottom-2! lg:right-2! h-auto! max-h-screen '
        onInteractOutside={(e) => {
          e.preventDefault();
        }}>
        <SheetHeader>
          <SheetTitle>{t(`equipment.slots.${slot}`)} stats</SheetTitle>
          <SheetDescription className='text-balance'>
            {t("equipment.itemStatPreviewDescription")}{" "}
          </SheetDescription>

          <div className='mt-4'>
            <Label className='flex justify-between'>
              {t("equipment.showAbsoluteAndRelativeStats")}
              <Switch
                size='sm'
                checked={showAdvanced}
                onCheckedChange={setShowAdvanced}
              />
            </Label>
          </div>
        </SheetHeader>

        <ScrollArea className='flex-1 px-4  overflow-y-auto'>
          <div className='border space-y-2 rounded-md'>
            <Table>
              <TableBody>
                {STAT_TYPES.map((type) => (
                  <TableRow key={type}>
                    <TableCell className='font-medium'>
                      <div className='flex items-center gap-1'>
                        <EnchantmentIndicator enchantment={type} />{" "}
                        {t(`enchantments.${type}`)}
                      </div>
                      {showAdvanced && (
                        <div className='ml-3 text-xs text-muted-foreground border-l pl-2'>
                          <div>{t(`enchantments.absolute`)}</div>
                          <div>{t(`enchantments.relative`)}</div>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className='text-right font-mono text-xs'>
                      <div>{NumberFormat.format(res[type].total)}</div>
                      {showAdvanced && (
                        <div className='text-xs text-muted-foreground'>
                          <div>{NumberFormat.format(res[type].absolute)}</div>
                          <div>{NumberFormat.format(res[type].relative)}%</div>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </ScrollArea>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant='outline'>Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default ResultPanel;
