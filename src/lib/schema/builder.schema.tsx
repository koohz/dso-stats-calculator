import * as z from "zod/v4";
import {
  CHARACTER_CLASSES,
  EQUIPMENT_SLOTS,
  GEM_TIERS,
  STAT_TYPES,
} from "../types/builder.types";
import { BuilderConstants } from "../constants/builder.constants";

const defaultItemSlotSchema = z.object({
  type: z.enum(STAT_TYPES, "Please select a valid enchantment."),
  value: z.coerce.number<number>({
    error: "Please enter a valid numeric value.",
  }),
});
/* Base value enchantments must be unique. */
const baseItemSchema = defaultItemSlotSchema;

const baseSchema = z
  .array(baseItemSchema)

  .min(BuilderConstants.MIN_BASE_FIELDS, {
    error: "Please add at least one base value.",
  })
  .max(BuilderConstants.MAX_BASE_FIELDS, {
    error: "Please add max three base value.",
  }); /* .superRefine((value, ctx) => {
    const seen = new Map();
    value.forEach(({ type }, idx) => {
      if (seen.has(type)) {
        ctx.addIssue({
          code : "too_big",
          origin : "array",
          maximum : 2,
          message: `No duplicates allowed.`,
          path : []
        });
      } else {
        seen.set(type, idx);
      }
    });
  }); */

const enchantmentsItemSchema = defaultItemSlotSchema;

const enchantmentsSchema = z
  .array(enchantmentsItemSchema)
  .min(BuilderConstants.MIN_ENCHANTMENTS_FIELDS, {
    error: "Please add at least one enchantment.",
  })
  .max(BuilderConstants.MAX_ENCHANTMENTS_FIELDS, {
    error: "Please add max four enchantment.",
  });

const gemsItemSchema = z.object({
  type: z
    .array(z.enum(STAT_TYPES))
    .refine(
      (arr) =>
        arr.length === 1 || (arr.length === 3 && new Set(arr).size === 3),
      {
        message: "Opal gems must have exactly 3 different stat types",
      }
    ),
  value: z.enum(GEM_TIERS, "Please select a valid gem tier."),
});

const gemsSchema = z
  .array(gemsItemSchema)
  .max(BuilderConstants.MAX_GEMS_FIELDS, {
    error: "Please add max 10 gems",
  });

const uniqueItemSlotSchema = defaultItemSlotSchema.extend({
  onItem: z.coerce.boolean<boolean>(),
  percent: z.coerce.boolean<boolean>(),
});

const uniqueValuesSchema = z.array(uniqueItemSlotSchema);

const equipSchema = z.record(
  z.enum(EQUIPMENT_SLOTS),
  z.object({
    base: baseSchema,
    enchantments: enchantmentsSchema,
    gems: gemsSchema,
    uniqueValues: uniqueValuesSchema,
  })
);

const CharacterClassesSchema = z.enum(CHARACTER_CLASSES, {
  error: "Invalid character class",
});

const CharacterSchema = z.discriminatedUnion("characterClass", [
  z.object({
    characterClass: CharacterClassesSchema.extract(['dragonknight']),
    twoHands: z.boolean(),
    bonusSkill: defaultItemSlotSchema,
  }),
  z.object({
    characterClass: CharacterClassesSchema.extract(['mage']),
    twoHands: z.boolean(),
    bonusSkill: defaultItemSlotSchema,
  }),
  z.object({
    characterClass: CharacterClassesSchema.extract(['dwarf', 'ranger']),
    twoHands: z.boolean(),
  }),
]);

export const DSOBuilderFormSchema = z.object({
  character: CharacterSchema,
  equip: equipSchema,
  pet: z
    .array(baseItemSchema)

    .min(BuilderConstants.MIN_PET_FIELDS, {
      error: "Please add at least one base value.",
    })
    .max(BuilderConstants.MAX_PET_FIELDS, {
      error: "Please add max three base value.",
    }),
});

export type DSOBuilderFormSchemaType = z.infer<typeof DSOBuilderFormSchema>;
export type DSOBuilderEquipSchemaType = z.infer<typeof equipSchema>;

export type DefaultItemSlotSchemaType = z.infer<typeof defaultItemSlotSchema>;
export type BaseItemSchemaType = z.infer<typeof baseItemSchema>;
export type GemsItemSchemaType = z.infer<typeof gemsItemSchema>;
