import { StatType } from "../types/builder.types";

export const colorVariants: Record<StatType, string> = {
  damage: "bg-red-700",
  criticalValue: "bg-neutral-950",
  attackSpeed: "bg-amber-200 ",
  healthPoints: "bg-purple-700",
  blockValue: "bg-emerald-600",
  armorValue: "bg-teal-600",
  movementSpeed: "bg-pink-700",
  allResistance: "bg-slate-500",
  iceResistance: "bg-gradient-to-r from-slate-500 to-cyan-300",
  fireResistance: "bg-gradient-to-r from-slate-500 to-red-600",
  poisonResistance: "bg-gradient-to-r from-slate-500 to-lime-700",
  lightningResistance: "bg-gradient-to-r from-slate-500 to-lime-300",
  andermagicResistance: "bg-gradient-to-r from-slate-500 to-fuchsia-600",
};