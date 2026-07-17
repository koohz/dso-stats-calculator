"use client";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { createWorker, PSM } from "tesseract.js";
import { parseItem } from "./_data/parser";
import { StatType } from "@/lib/types/builder.types";
import { enhanceImageForOCR } from "./_data/image-utils";

type Value = { type: StatType; value: number };
type GemValue = { type: StatType; values: number[] };

type parse = {
  baseValues: Value[];
  enchantments: Value[];
  gems: GemValue[];
  uniqueValues: Value[];
};

function OCRTestPage() {
  const [ocr, setOcr] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [parsed, setParsed] = useState<parse>();

  const doOCR = async () => {
    setOcr("Recognizing...");
    if (!imageUrl) return;

    const worker = await createWorker("eng");
    await worker.setParameters({
      tessedit_char_whitelist:
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,+()%", // Limita caratteri se necessario
      preserve_interword_spaces: "1",
      user_defined_dpi: "300", // Alta risoluzione

      tessedit_pageseg_mode: PSM.SINGLE_BLOCK,
      //tessedit_char_whitelist: ' 0123456789%' + alphabetLowerCase + alphabetUpperCase,
    });
    const ret = await worker.recognize(
      imageUrl,
      {},
      { imageColor: true, imageGrey: true, imageBinary: true }
    );
    setOcr(ret.data.text);
    //console.log(ret.data.text.split("\n\n"));
    const blocks = ret.data.text.split("\n\n");
    const baseValues = blocks?.[2];
    setParsed(parseItem(ret.data.text));

    await worker.terminate();
  };

  useEffect(() => {
    if (!imageUrl) return;
    doOCR();
  }, [setImageUrl, imageUrl]);

  const handleImageChange = async (e: any) => {
    if (!e.target.files[0]) return;
    const enhanced = await enhanceImageForOCR(e.target.files[0]);
    setImageUrl(URL.createObjectURL(enhanced));
  };

  return (
    <div>
      <Input type='file' onChange={handleImageChange} />
      <div className='grid grid-cols-3'>
        <pre>
          <code>{ocr}</code>
        </pre>
        <div className='text-xs'>
          <pre>
            <code>{parsed && JSON.stringify(parsed, null, 2)}</code>
          </pre>
        </div>
        <div>{imageUrl && <img src={imageUrl} className='w-auto' />}</div>
      </div>
    </div>
  );
}

export default OCRTestPage;
