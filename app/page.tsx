"use client";

import { useState } from "react";

export default function Home() {
  const [fuvarok, setFuvarok] = useState<any[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const uploadPDF = async () => {
    if (!file) return alert("Válassz ki egy PDF-et!");
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setUploading(false);
    alert("✅ Fuvar mentve!");
    setFuvarok([...fuvarok, data.fuvar]);
  };

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Fuvarlevél kezelő 🚛</h1>

      <div className="mb-6">
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="border p-2 rounded w-full"
        />
        <button
          onClick={uploadPDF}
          disabled={uploading}
          className="mt-3 px-4 py-2 bg-blue-600 text-white rounded"
        >
          {uploading ? "Feldolgozás..." : "Feltöltés és mentés"}
        </button>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Mentett fuvarok</h2>
      <ul className="space-y-2">
        {fuvarok.map((f, i) => (
          <li key={i} className="border p-3 rounded">
            <strong>{f.fuvarszam || "N/A"}</strong> – {f.megbizo || "?"}
            <br />
            {f.felrako} → {f.lerako}
            <br />
            {f.suly_kg} kg | {f.ar_eur} EUR
          </li>
        ))}
      </ul>
    </main>
  );
}
