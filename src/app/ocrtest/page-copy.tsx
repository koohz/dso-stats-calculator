"use client";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { createWorker, PSM } from "tesseract.js";
import { parseItem } from "./_data/parser";

const alphabetLowerCase = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(97 + i)
);
const alphabetUpperCase = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i)
);


async function enhanceImage(file: File): Promise<Blob> {
  const img = new Image();
  img.src = URL.createObjectURL(file);
  await img.decode();

  const scale = 1.5;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;

  canvas.width = img.width * scale;
  canvas.height = img.height * scale;

  // resize + smoothing
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // aumenta contrasto
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const contrast = 1.4; // 1 = normale, 1.2–1.4 buono per OCR

  for (let i = 0; i < data.length; i += 4) {
    for (let c = 0; c < 3; c++) {
      const value = data[i + c];
      const contrasted = ((value - 128) * contrast) + 128;
      data[i + c] = Math.max(0, Math.min(255, contrasted));
    }
  }
 
  ctx.putImageData(imageData, 0, 0);

  // leggera nitidezza (unsharp mask semplice)
  ctx.globalCompositeOperation = "overlay";
  ctx.filter = "blur(0.1px)";
  ctx.drawImage(canvas, 0, 0);
  ctx.filter = "none";
  ctx.globalCompositeOperation = "source-over";

  return new Promise(resolve =>
    canvas.toBlob(blob => resolve(blob!), "image/png")
  );
}


function OCRTestPage() {
  const [ocr, setOcr] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [debugimageUrl, setdebugimageUrl] = useState("");

  const parseBaseValues = () => {};

  const doOCR = async () => {
    setOcr("Recognizing...");
    if (!imageUrl) return;
    
    const worker = await createWorker("eng");
    await worker.setParameters({
      preserve_interword_spaces: "1",
      tessedit_pageseg_mode : PSM.AUTO_OSD,
      //tessedit_char_whitelist: ' 0123456789%' + alphabetLowerCase + alphabetUpperCase,
    });
    const ret = await worker.recognize(imageUrl, { } , {imageColor: true, imageGrey: true, imageBinary: true} );
    setOcr(ret.data.text);
    //console.log(ret.data.text.split("\n\n"));
    const blocks = ret.data.text.split("\n\n");
    const baseValues = blocks?.[2];
    parseItem(ret.data.text);

    await worker.terminate();
  };

  useEffect(() => {
    if (!imageUrl) return;
    doOCR();
  }, [setImageUrl, imageUrl]);

  const handleImageChange = async (e: any) => {
    if (!e.target.files[0]) return;
    const enhanced = await enhanceImage(e.target.files[0]);
    setImageUrl(URL.createObjectURL(enhanced));
  };

  return (
    <div>
      <Input type='file' onChange={handleImageChange} />
      <pre>
        <code>{ocr}</code>
      </pre>

      {imageUrl && (
        <img src={imageUrl} className="w-auto" />
      )}
    </div>
  );
}

export default OCRTestPage;
