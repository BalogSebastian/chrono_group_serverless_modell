import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Fuvar from "@/models/Fuvar";
import { extractDataFromPDF } from "@/lib/extractData";
import fs from "fs-extra";
import path from "path";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    // Olvasd ki a FormData-t
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "Nincs feltöltött fájl" }, { status: 400 });
    }

    // Mentés ideiglenesen a fájlrendszerbe
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const uploadDir = process.env.UPLOAD_DIR || "./uploads";
    await fs.ensureDir(uploadDir);

    const filePath = path.join(uploadDir, file.name);
    await fs.writeFile(filePath, buffer);

    // PDF feldolgozás (OCR fallback)
    const extracted = await extractDataFromPDF(filePath);

    await connectToDatabase();
    const fuvar = await Fuvar.create({
      ...extracted,
      pdf_fajlnev: file.name,
    });

    return NextResponse.json({ message: "✅ Fuvar mentve", fuvar });
  } catch (err: any) {
    console.error("❌ Feltöltés hiba:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
