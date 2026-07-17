"use client";

import * as React from "react";

import Image from "next/image";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

import { Button } from "@/components/ui/button";
import { Pet, PET_DATA } from "@/lib/data/pet-data";
import { useFormContext } from "react-hook-form";
import { DSOBuilderFormSchemaType } from "@/lib/schema/builder.schema";

export function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false);
  const form = useFormContext<DSOBuilderFormSchemaType>();

  const onSelect = (pet: Pet) => {
    form.setValue("pet", pet.rarities[0].effects);
    setOpen(false)
  };

  return (
    <>
      <Button
        type='button'
        size={"sm"}
        variant='outline'
        onClick={() => setOpen(true)}>
        Quick Select
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder='Type a command or search...' />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading='Suggestions'>
              {PET_DATA.map((pet) => (
                <CommandItem
                  key={pet.id}
                  value={pet.name}
                  onSelect={() => onSelect(pet)}>
                  <Image
                    src={pet.imagePath}
                    alt={pet.name}
                    width={32}
                    height={32}
                    className='object-cover rounded-md'
                  />
                  <span>{pet.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
