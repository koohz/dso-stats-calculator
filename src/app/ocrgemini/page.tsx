"use client";
import { useState, ChangeEvent } from "react";

export interface GameItemData {
  base_values: string[];
  gems: string[];
  enchantments: string[];
  unique_values: string[];
}

export default function ItemAnalyzer() {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<GameItemData | null>(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Image = reader.result as string;

      try {
        const response = await fetch("/api/ocr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ base64Image }),
        });

        const result: GameItemData = await response.json();
        console.log(result);

        setData(result);
      } catch (err) {
        console.error("Errore nella chiamata API", err);
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
    setImageUrl(URL.createObjectURL(file));
  };

  return (
    <div className='p-8 container'>
      <div className='mb-6'>
        <label className='block text-sm font-medium mb-2'>
          Carica Screenshot Oggetto
        </label>
        <input
          type='file'
          onChange={handleFileUpload}
          accept='image/*'
          className='block w-full text-sm border border-gray-300 rounded-lg cursor-pointer p-2'
        />
      </div>

      {loading && (
        <p className='animate-pulse'>Analisi dell'oggetto in corso...</p>
      )}
      <div className='grid grid-cols-2'>
        <div>{imageUrl && <img src={imageUrl} className='w-auto' />}</div>
        <div className="text-xs">
          {data && (
            <div className='space-y-4'>
              <pre>{JSON.stringify(data, null, 2)}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
