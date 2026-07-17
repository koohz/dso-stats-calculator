"use client";

import { Input } from "@/components/ui/input";
import { useState } from "react";
import axios from "axios";
import { Separator } from "@/components/ui/separator";

export interface OcrWord {
  WordText: string;
  Left: number;
  Top: number;
  Height: number;
  Width: number;
}

export interface OcrLine {
  Words: OcrWord[];
  MaxHeight: number;
  MinTop: number;
}

export interface OcrTextOverlay {
  Lines: OcrLine[];
  HasOverlay: boolean;
  Message: string | null;
}

export interface OcrParsedResult {
  TextOverlay: OcrTextOverlay | null;
  FileParseExitCode: number | string;
  ParsedText: string | null;
  ErrorMessage: string | null;
  ErrorDetails: string | null;
}

export interface OcrResponse {
  ParsedResults: OcrParsedResult[];
  OCRExitCode: number | string;
  IsErroredOnProcessing: boolean;
  ErrorMessage: string | null;
  ErrorDetails: string | null;
  SearchablePDFURL?: string | null;
  ProcessingTimeInMilliseconds: string;
}


function applyContrastToImage(file: File, contrast = .1): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      if (!ctx) return reject("Canvas not supported");

      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // contrast algorithm
      const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));

      for (let i = 0; i < data.length; i += 4) {
        data[i] = truncate(factor * (data[i] - 128) + 128);     // R
        data[i + 1] = truncate(factor * (data[i + 1] - 128) + 128); // G
        data[i + 2] = truncate(factor * (data[i + 2] - 128) + 128); // B
      }

      ctx.putImageData(imageData, 0, 0);

      canvas.toBlob((blob) => {
        if (!blob) return reject("Blob error");
        resolve(blob);
      }, file.type);
    };

    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

function truncate(value: number) {
  return Math.max(0, Math.min(255, value));
}


function extractValidSections(text: string) {
  const validSections = [
    "Base Values",
    "Gems",
    "Enchantments",
    "Unique Values",
  ];

  const stopMarkers = [
    "Melting value",
    "Selling price",
    "Customization",
  ];

  const lines = text.split(/\r?\n/);

  let currentSection: string | null = null;
  let currentValueLine: string | null = null;
  const resultLines: string[] = [];

  const flushValue = () => {
    if (currentValueLine) {
      resultLines.push(currentValueLine.trim());
      currentValueLine = null;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    // stop quando incontri "Melting value" (o altre sezioni non utili)
    if (stopMarkers.some(marker => trimmed.startsWith(marker))) {
      break;
    }

    if (validSections.includes(trimmed)) {
      flushValue();
      currentSection = trimmed;
      resultLines.push(trimmed);
      continue;
    }

    if (!currentSection) continue;

    // se inizia con + -> nuovo valore
    if (/^\+/.test(trimmed)) {
      flushValue();
      currentValueLine = trimmed;
      continue;
    }

    // righe di continuazione
    if (currentValueLine) {
      currentValueLine += " " + trimmed;
    }
  }

  flushValue();
  return resultLines.join("\n");
}
type ParsedResult = {
  baseValues: string;
  gems: string;
  enchantments: string;
  uniqueValues: string;
};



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
    const line = rawLine.replace(/[^a-zA-Z0-9()+%\r\n., ]/g, "").trim();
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
      
      if(currentSection === "enchantments") {

      }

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

function fixTextLineByLine(text: string): string {
    return text
  return text.replace(/[\t]/g, " ").replace(/  +/g, " ").replace(/[^a-zA-Z0-9()+%\r\n. ]/g, "").replace(/,\s*\r?\n/g, ", ");
}


const ocrRequest = async (file: File) => {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("language", "eng");
  formData.append("OCREngine", "2");
  formData.append("isTable", "true");
  formData.append("isOverlayRequired", "false");


  const response = await axios.post<OcrResponse>(
    "https://api.ocr.space/parse/image",
    formData,
    {
      headers: {
        apikey: "K81409644388957",
      },
    }
  );

  return response.data;
};

function Page() {
  const [imageUrl, setImageUrl] = useState("");
  const [parsedText, setParsedText] = useState<string>("");

const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  

  try {
    const contrastedBlob = await applyContrastToImage(file, 15); // aumenta contrasto
    const contrastedFile = new File([contrastedBlob], file.name, {
      type: file.type,
    });
    setImageUrl(URL.createObjectURL(contrastedFile));
    const data = await ocrRequest(contrastedFile);
    setParsedText(data.ParsedResults[0]?.ParsedText || "");
    console.log(data);
  } catch (err) {
    console.error(err);
  }
};

  return (
    <div>
      <Input type='file' onChange={handleImageChange} />
      <div className='grid grid-cols-3'>
        <pre className='text-xs'>
          <code>{parsedText}</code>
        </pre>
        <div className='text-xs'>
          <pre className="whitespace-break-spaces">
            {parseText(fixTextLineByLine(parsedText)).baseValues}
          </pre>
          <Separator className="my-2" />
          <pre className="whitespace-break-spaces">
             {parseText(fixTextLineByLine(parsedText)).gems}
          </pre>

          <Separator className="my-2" />
          <pre className="whitespace-break-spaces">
             {parseText(fixTextLineByLine(parsedText)).enchantments}
          </pre>
        </div>
        <div>{imageUrl && <img src={imageUrl} className='w-auto' />}</div>
      </div>
    </div>
  );
}

export default Page;
