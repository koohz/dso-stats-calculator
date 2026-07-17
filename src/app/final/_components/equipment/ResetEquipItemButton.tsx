import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";
import { EquipmentSlot } from "@/lib/types/builder.types";
import { PaintbrushIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";

export function ResetEquipItemButton({ slot }: { slot: EquipmentSlot }) {
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const onConfirm = () => {
    form.resetField(`equip.${slot}.base`, {
      defaultValue: [],
    });
    form.resetField(`equip.${slot}.gems`, {
      defaultValue: [],
    });
    form.resetField(`equip.${slot}.enchantments`, {
      defaultValue: [],
    });
    form.resetField(`equip.${slot}.uniqueValues`, {
      defaultValue: [],
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant={"outline"}>
          <PaintbrushIcon />
          Reset Item
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently reset your{" "}
            <strong className='text-primary'>{slot}</strong>, including base
            values, enchantments, gems and unique values.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => onConfirm()}>
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
