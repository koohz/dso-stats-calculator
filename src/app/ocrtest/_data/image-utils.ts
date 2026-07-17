interface ImageEnhancementOptions {
  contrast?: number;
  brightness?: number;
  sharpen?: boolean;
  denoise?: boolean;
  invert?: boolean;
  scale?: number;
  grayScale?: boolean;
  threshold?: boolean;
  blockSize?: number;
  thresholdConstant?: number;
  outputFormat?: "image/png" | "image/jpeg" | "image/webp";
  outputQuality?: number;
}

/**
 * Migliora un'immagine per OCR e restituisce un Blob
 */
export async function enhanceImage(
  file: File,
  options: ImageEnhancementOptions = {}
): Promise<Blob> {
  const {
    contrast = 1.8,
    brightness = 0.15,
    sharpen = true,
    denoise = true,
    invert = false,
    scale = 2,
    grayScale = true,
    threshold = true,
    blockSize = 15,
    thresholdConstant = 10,
    outputFormat = "image/png",
    outputQuality = 1.0,
  } = options;

  // Carica l'immagine
  const img = await loadImageFromFile(file);

  // Processa l'immagine
  const canvas = await processImage(img, {
    contrast,
    brightness,
    sharpen,
    denoise,
    invert,
    scale,
    grayScale,
    threshold,
    blockSize,
    thresholdConstant,
  });

  // Converti canvas in Blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Impossibile convertire canvas in blob"));
        }
      },
      outputFormat,
      outputQuality
    );
  });
}

/**
 * Carica un'immagine da File
 */
async function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      URL.revokeObjectURL(img.src); // Pulisci URL
      resolve(img);
    };

    img.onerror = (error) => {
      URL.revokeObjectURL(img.src);
      reject(new Error(`Errore nel caricamento dell'immagine: ${error}`));
    };

    img.src = URL.createObjectURL(file);
  });
}

/**
 * Processa l'immagine con Canvas2D
 */
async function processImage(
  img: HTMLImageElement,
  options: Omit<ImageEnhancementOptions, "outputFormat" | "outputQuality">
): Promise<HTMLCanvasElement> {
  const {
    contrast = 1.8,
    brightness = 0.15,
    sharpen = true,
    denoise = true,
    invert = false,
    scale = 2,
    grayScale = true,
    threshold = true,
    blockSize = 15,
    thresholdConstant = 10,
  } = options;

  // Crea canvas
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  if (!ctx) {
    throw new Error("Impossibile ottenere il contesto 2D del canvas");
  }

  // Imposta dimensioni canvas (scalate)
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;

  // Disegna l'immagine scalata
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // Ottieni i pixel
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  // Applica filtri
  if (grayScale) {
    convertToGrayscale(data);
  }

  if (denoise) {
    applyMedianFilter(imageData, ctx);
  }

  adjustContrastBrightness(data, contrast, brightness);

  if (sharpen) {
    applySharpen(imageData, ctx);
  }

  if (invert) {
    invertColors(data);
  }

  // Applica i cambiamenti
  ctx.putImageData(imageData, 0, 0);

  // Applica thresholding adattivo se richiesto
  if (threshold) {
    applyAdaptiveThreshold(canvas, ctx, blockSize, thresholdConstant);
  }

  return canvas;
}

// Funzioni di elaborazione immagine
function convertToGrayscale(data: Uint8ClampedArray): void {
  for (let i = 0; i < data.length; i += 4) {
    const avg = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    data[i] = avg;
    data[i + 1] = avg;
    data[i + 2] = avg;
  }
}

function adjustContrastBrightness(
  data: Uint8ClampedArray,
  contrast: number,
  brightness: number
): void {
  const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));

  for (let i = 0; i < data.length; i += 4) {
    // Applica contrasto
    data[i] = clamp(factor * (data[i] - 128) + 128);
    data[i + 1] = clamp(factor * (data[i + 1] - 128) + 128);
    data[i + 2] = clamp(factor * (data[i + 2] - 128) + 128);

    // Applica luminosità
    data[i] = clamp(data[i] + brightness * 255);
    data[i + 1] = clamp(data[i + 1] + brightness * 255);
    data[i + 2] = clamp(data[i + 2] + brightness * 255);
  }
}

function clamp(value: number): number {
  return Math.min(255, Math.max(0, value));
}

function applySharpen(
  imageData: ImageData,
  ctx: CanvasRenderingContext2D
): void {
  const kernel = [0, -1, 0, -1, 5, -1, 0, -1, 0];

  applyConvolutionFilter(imageData, ctx, kernel, 3);
}

function applyMedianFilter(
  imageData: ImageData,
  ctx: CanvasRenderingContext2D
): void {
  const width = imageData.width;
  const height = imageData.height;
  const data = imageData.data;
  const newData = new Uint8ClampedArray(data.length);

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = (y * width + x) * 4;

      const neighbors: number[] = [];
      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const kidx = ((y + ky) * width + (x + kx)) * 4;
          neighbors.push(data[kidx]);
        }
      }

      neighbors.sort((a, b) => a - b);
      const median = neighbors[4];

      newData[idx] = median;
      newData[idx + 1] = median;
      newData[idx + 2] = median;
      newData[idx + 3] = data[idx + 3];
    }
  }

  // Copia i bordi
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % width;
    const y = Math.floor(i / 4 / width);

    if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
      newData[i] = data[i];
      newData[i + 1] = data[i + 1];
      newData[i + 2] = data[i + 2];
      newData[i + 3] = data[i + 3];
    }
  }

  imageData.data.set(newData);
  ctx.putImageData(imageData, 0, 0);
}

function applyConvolutionFilter(
  imageData: ImageData,
  ctx: CanvasRenderingContext2D,
  kernel: number[],
  size: number
): void {
  const width = imageData.width;
  const height = imageData.height;
  const data = imageData.data;
  const newData = new Uint8ClampedArray(data.length);

  const half = Math.floor(size / 2);

  for (let y = half; y < height - half; y++) {
    for (let x = half; x < width - half; x++) {
      let r = 0,
        g = 0,
        b = 0;

      for (let ky = -half; ky <= half; ky++) {
        for (let kx = -half; kx <= half; kx++) {
          const kidx = ((y + ky) * width + (x + kx)) * 4;
          const k = kernel[(ky + half) * size + (kx + half)];

          r += data[kidx] * k;
          g += data[kidx + 1] * k;
          b += data[kidx + 2] * k;
        }
      }

      const idx = (y * width + x) * 4;
      newData[idx] = clamp(r);
      newData[idx + 1] = clamp(g);
      newData[idx + 2] = clamp(b);
      newData[idx + 3] = data[idx + 3];
    }
  }

  // Copia i bordi
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % width;
    const y = Math.floor(i / 4 / width);

    if (x < half || x >= width - half || y < half || y >= height - half) {
      newData[i] = data[i];
      newData[i + 1] = data[i + 1];
      newData[i + 2] = data[i + 2];
      newData[i + 3] = data[i + 3];
    }
  }

  imageData.data.set(newData);
  ctx.putImageData(imageData, 0, 0);
}

function invertColors(data: Uint8ClampedArray): void {
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255 - data[i];
    data[i + 1] = 255 - data[i + 1];
    data[i + 2] = 255 - data[i + 2];
  }
}

function applyAdaptiveThreshold(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  blockSize: number,
  constant: number
): void {
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const width = canvas.width;
  const height = canvas.height;

  const halfBlock = Math.floor(blockSize / 2);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;

      let sum = 0;
      let count = 0;

      for (let dy = -halfBlock; dy <= halfBlock; dy++) {
        for (let dx = -halfBlock; dx <= halfBlock; dx++) {
          const ny = y + dy;
          const nx = x + dx;

          if (ny >= 0 && ny < height && nx >= 0 && nx < width) {
            const nidx = (ny * width + nx) * 4;
            sum += data[nidx];
            count++;
          }
        }
      }

      const avg = sum / count;
      const pixel = data[idx];
      const threshold = avg - constant;
      const newValue = pixel > threshold ? 255 : 0;

      data[idx] = newValue;
      data[idx + 1] = newValue;
      data[idx + 2] = newValue;
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

/**
 * Versione semplificata con parametri predefiniti ottimizzati per OCR
 */
export async function enhanceImageForOCR(file: File): Promise<Blob> {
  return enhanceImage(file, {
    contrast: .9,
    brightness: .2,
    sharpen: false,
    blockSize: 16,
    denoise: false,
    scale: 1.5,
    invert: false,
    grayScale: false,
    threshold: false,
    thresholdConstant: 1,
    outputFormat: "image/png",
    outputQuality: 10.0,
  });
}

/**
 * Versione con callback per monitorare il progresso
 */
export async function enhanceImageWithProgress(
  file: File,
  options: ImageEnhancementOptions = {},
  onProgress?: (progress: number) => void
): Promise<Blob> {
  if (onProgress) onProgress(0.1);

  const img = await loadImageFromFile(file);
  if (onProgress) onProgress(0.3);

  const canvas = await processImage(img, options);
  if (onProgress) onProgress(0.8);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          if (onProgress) onProgress(1.0);
          resolve(blob);
        } else {
          reject(new Error("Impossibile convertire canvas in blob"));
        }
      },
      options.outputFormat || "image/png",
      options.outputQuality || 1.0
    );
  });

  return blob;
}

// Esempio di utilizzo
export async function exampleUsage() {
  const fileInput = document.getElementById("imageInput") as HTMLInputElement;

  fileInput.addEventListener("change", async (event: Event) => {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];

    if (file) {
      try {
        // Versione semplice
        const enhancedBlob = await enhanceImageForOCR(file);

        // O con opzioni personalizzate
        const enhancedBlob2 = await enhanceImage(file, {
          contrast: 2.0,
          scale: 3,
          outputFormat: "image/jpeg",
          outputQuality: 0.9,
        });

        // Crea un URL per visualizzare l'immagine
        const imageUrl = URL.createObjectURL(enhancedBlob);

        // Puoi usare l'immagine con Tesseract
        console.log("Immagine migliorata pronta per OCR");

        // Ricorda di revocare l'URL quando non ti serve più
        // URL.revokeObjectURL(imageUrl);
      } catch (error) {
        console.error("Errore durante il miglioramento dell'immagine:", error);
      }
    }
  });
}
