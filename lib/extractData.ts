// ESM + Turbopack kompatibilis verzió
import fs from "fs-extra";
import Tesseract from "tesseract.js";

// --- Dinamikus import, hogy Next.js 16 ne akadjon a pdf-parse-on ---
async function loadPdfParse() {
  const mod = await import("pdf-parse");
  return (mod as any).default || (mod as any);
}

// --- Regex minták a PDF adatkinyeréshez ---
const patterns = {
  fuvarszam: /Fuvar(?:\s+sz\.)?\s*[:.]?\s*([A-Za-z0-9-]+)/i,
  megbizo: /Megbízó\s*[:.]?\s*([^\n]+)/i,
  fuvarozo: /Fuvarozó\s*[:.]?\s*([^\n]+)/i,
  suly: /Súly\s*[:.]?\s*([\d.,]+)\s*kg/i,
  tavolsag: /Távolság\s*[:.]?\s*([\d.,]+)\s*km/i,
  ar: /(?:Ár|Ajánlat)\s*[:.]?\s*([\d.,]+)\s*(?:EUR|€)?/i,
  felrako: /Berakodás.*?([A-Z]{2}-[A-Z0-9\s,]+)/i,
  lerako: /Kirakodás.*?([A-Z]{2}-[A-Z0-9\s,]+)/i,
};

export async function extractDataFromPDF(filePath: string) {
  let text = "";

  try {
    const pdf = await loadPdfParse();
    const dataBuffer = await fs.readFile(filePath);
    const pdfData = await pdf(dataBuffer);
    text = pdfData.text;
  } catch (err) {
    console.warn("⚠️ PDF-parse sikertelen, OCR-re váltok:", err);
    const ocr = await Tesseract.recognize(filePath, "eng");
    text = ocr.data.text;
  }

  const extract = (key: keyof typeof patterns) => {
    const match = text.match(patterns[key]);
    return match ? match[1].trim() : undefined;
  };

  return {
    fuvarszam: extract("fuvarszam"),
    megbizo: extract("megbizo"),
    fuvarozo: extract("fuvarozo"),
    felrako: extract("felrako"),
    lerako: extract("lerako"),
    suly_kg: extract("suly")
      ? parseFloat(extract("suly")!.replace(",", "."))
      : undefined,
    tavolsag_km: extract("tavolsag")
      ? parseFloat(extract("tavolsag")!.replace(",", "."))
      : undefined,
    ar_eur: extract("ar")
      ? parseFloat(extract("ar")!.replace(",", "."))
      : undefined,
  };
}
