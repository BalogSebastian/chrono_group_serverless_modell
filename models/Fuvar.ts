import mongoose, { Schema, Document, models } from "mongoose";

export interface IFuvar extends Document {
  fuvarszam?: string;
  megbizo?: string;
  fuvarozo?: string;
  felrako?: string;
  lerako?: string;
  suly_kg?: number;
  tavolsag_km?: number;
  ar_eur?: number;
  deviza?: string;
  felrak_datum?: Date;
  lerak_datum?: Date;
  megjegyzes?: string;
  pdf_fajlnev?: string;
  feldolgozas_datum?: Date;
}

const FuvarSchema = new Schema<IFuvar>(
  {
    fuvarszam: String,
    megbizo: String,
    fuvarozo: String,
    felrako: String,
    lerako: String,
    suly_kg: Number,
    tavolsag_km: Number,
    ar_eur: Number,
    deviza: { type: String, default: "EUR" },
    felrak_datum: Date,
    lerak_datum: Date,
    megjegyzes: String,
    pdf_fajlnev: String,
    feldolgozas_datum: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default models.Fuvar || mongoose.model<IFuvar>("Fuvar", FuvarSchema);
