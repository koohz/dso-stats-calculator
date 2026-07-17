// item-parser.ts

import { StatType } from "@/lib/types/builder.types";

/* =========================
   TYPES
========================= */

export type BaseValue = {
  value: number;
  stat: string;
};

export type GemValue = {
  stat: string;
  values: number[];
};

export type Enchantment = {
  percent?: number;
  value: number;
  stat: string;
};

export type ParsedItem = {
  baseValues: BaseValue[];
  gems: GemValue[];
  enchantments: Enchantment[];
  uniqueValues: Enchantment[];
};

/* =========================
   REGEX
========================= */

const REGEX = {
  base: /^\+\s*([\d.]+)\s+([A-Za-z ]+?)\s*\(/,
  gems: /[\d.]+\s+([A-Za-z ]+?)\s+on this item\s*\(([^)]+)\)/gm,
  enchant: /^\+\s*([\d.]+)%\s+([A-Za-z ]+?)\s+on this item.*\(\+([\d.]+)\)/,
  unique: /^\+\s*([\d.]+)\s+([A-Za-z ]+?)\s+on this item/,
};

const REGEX2 = {
  base: /\+?\s*([\d.]+)\s+([A-Za-z ]+?)\s*\(/gm,
  gems: /[\d.]+\s+([A-Za-z ]+?)\s+on this item\s*\(([^)]+)\)/gm,
  enchantments:
    /(?:[+-]\s*)?(\d+(?:\.\d+)?)%\s+([a-zA-Z]+(?:\s+[a-zA-Z]+)*)\s+on this item\s+\(([^)]+)\)\s*(?:\(([^)]+)\))?\s*\(\+([\d,.]+)\)/gm,
  uniqueValues: /\+\s*(?:\:\s*\d+\s*)?([\d.]+%?)\s+(.+?)(?=\s*\(|\r?\n|$)/gm,
};
/* =========================
   SECTION SPLITTER
========================= */

function splitSections(text: string): Record<string, string[]> {
  const lines = text.replaceAll("]", "").split(/\r?\n/);
  const sections: Record<string, string[]> = {};
  let current = "";

  for (const raw of lines) {
    const line = raw.trim();

    if (
      line.includes("Base Values") ||
      line.includes("Gems") ||
      line.includes("Enchantments") ||
      line.includes("Unique Values")
    ) {
      current = line;
      sections[current] = [];
      continue;
    }

    if (current) sections[current].push(raw);
  }

  return sections;
}

/* =========================
   PARSERS
========================= */

function parseBaseValues(lines: string[]): BaseValue[] {
  return lines
    .map((l) => l.match(REGEX.base))
    .filter(Boolean)
    .map((m) => ({
      value: Number(m![1]),
      stat: m![2].trim(),
    }));
}

function parseGems(lines: string[]): GemValue[] {
  lines = lines.filter((item) => item.trim().length > 0);

  return lines
    .join("")
    .matchAll(REGEX.gems)
    .toArray()
    .map((match) => {
      return {
        stat: match[1],
        values: match[2].split(",").map((value) => Number(value.trim())),
      };
    });

  return [{ stat: "damage", values: [1234] }];

  return lines
    .map((l) => l.match(REGEX.gems))
    .filter(Boolean)
    .map((m) => ({
      stat: m![1].trim(),
      values: m![2]
        .split(",")
        .map((v) => Number(v.trim()))
        .filter((v) => !Number.isNaN(v)),
    }));
}

function parseEnchantments(lines: string[]): Enchantment[] {
  return lines
    .map((l) => l.match(REGEX.enchant))
    .filter(Boolean)
    .map((m) => ({
      percent: Number(m![1]),
      stat: m![2].trim(),
      value: Number(m![3]),
    }));
}

function parseUniqueValues(lines: string[]): Enchantment[] {
  return lines
    .map((l) => l.match(REGEX.unique))
    .filter(Boolean)
    .map((m) => ({
      stat: m![2].trim(),
      value: Number(m![1]),
    }));
}
type ParsedResult = {
  baseValues: string;
  enchantments: string;
  uniqueValues: string;
  gems: string;
};

/* =========================
   MAIN ENTRY
========================= */
function parseText(text: string): ParsedResult {
  const result: ParsedResult = {
    baseValues: "",
    enchantments: "",
    uniqueValues: "",
    gems: "",
  };

  const lines = text.split(/\r?\n/);
  let currentSection: keyof ParsedResult | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.includes("Base")) {
      currentSection = "baseValues";
      continue;
    }

    if (line.includes("Enchantments")) {
      currentSection = "enchantments";
      continue;
    }

    if (line.includes("Unique")) {
      currentSection = "uniqueValues";
      continue;
    }

    if (line.includes("Gems")) {
      currentSection = "gems";
      continue;
    }

    if (currentSection) {
      result[currentSection] += line + "\n";
    }
  }

  // rimuove l'ultimo newline se presente
  for (const key in result) {
    result[key as keyof ParsedResult] =
      result[key as keyof ParsedResult].trimEnd();
  }

  return result;
}

const STAT_MAP: Record<string, StatType> = {
  damage: "damage",

  "critical value": "criticalValue",
  "crit value": "criticalValue",

  "attack speed": "attackSpeed",
  "weapon attack speed": "attackSpeed",
  "attacks per second": "attackSpeed",

  "health points": "healthPoints",

  "block value": "blockValue",
  "armor value": "armorValue",

  "movement speed": "movementSpeed",

  "all resistance values": "allResistance",
  "ice resistance": "iceResistance",
  "fire resistance": "fireResistance",
  "poison resistance": "poisonResistance",
  "lightning resistance": "lightningResistance",
  "andermagic resistance": "andermagicResistance",
};

function normalizeStat(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, " ")
    .replace(" on this item", "")
    .trim();
}

const detectStat = (input: string) => {
  const normalized = normalizeStat(input);
  return STAT_MAP[normalized] ?? null;
};

function parseBaseValues2(text: string): {
  type: StatType;
  value: number;
}[] {
  return text
    .matchAll(REGEX2.base)
    .toArray()
    .map((match) => ({
      type: detectStat(match[2]),
      value: Number(match[1]),
    }));
}

function parseGems2(text: string): {
  type: StatType;
  values: number[];
}[] {
  return text
    .matchAll(REGEX2.gems)
    .toArray()
    .map((match) => ({
      type: detectStat(match[1]),
      values: match[2].split(",").map((value) => Number(value.trim())),
    }));
}

function parseEnchantments2(text: string): {
  type: StatType;
  value: number;
}[] {
  return Array.from(text.matchAll(REGEX2.enchantments)).flatMap((match) => {
    const type = detectStat(match[2]);

    // check if enchantments are grouped like:
    // + 100% critical values on this item (25%, 25%, 25%, 25%) (100%, 100%, 100%, 100%)
    if (match[4]) {
      return match[3].split(",").map((v) => ({
        type,
        value: Number(v.trim()),
      }));
    }

    // check if enchantments are splitted like:
    // + 44.77% damage on this item (100%) (+14520.046)
    // + 44.768% damage on this item (100%) (+14519.158)
    // + 44.773% damage on this item (100%) (+14520.622)
    // + 44.768% damage on this item (100%) (+14519.292)
    return [
      {
        type,
        value: Number(match[1]),
      },
    ];
  });
}

function parseUniqueValues2(text: string): {
  type: StatType;
  value: number;
}[] {
  return text
    .matchAll(REGEX2.uniqueValues)
    .toArray()
    .map((match) => ({
      type: detectStat(match[2]),
      value: Number(match[1].replace("%", "")),
      percent: match[1].includes("%"),
      onItem: match[0].includes("on this item"),
    }));
}

export function parseItem(text: string) {
  const sections = splitSections(text);
  const parsedText = parseText(text);

  const sectionRegex =
    /(?:Base Values)([\s\S]*?)(?:Gems)([\s\S]*?)(?:Enchantments)([\s\S]*?)(?:Unique Values)([\s\S]*)/;
  const baseRegex = /[^\d]([\d.]+)\s+([A-Za-z ]+?)\s*\(/;

  const matches = text.match(sectionRegex)?.map((block) => block.trim());

  const base = parsedText.baseValues
    .split("\n")
    ?.filter((line) => line.trim())
    .map((line) => {
      const match = line.match(baseRegex);
      if (match) {
        return {
          type: detectStat(match[2]),
          value: Number(match[1]),
        };
      }

      return null;
    })
    .filter(Boolean);

  console.log(base);

  return {
    baseValues: parseBaseValues2(parsedText.baseValues),
    gems: parseGems2(parsedText.gems),
    enchantments: parseEnchantments2(parsedText.enchantments),
    uniqueValues: parseUniqueValues2(parsedText.uniqueValues),
  };
}
