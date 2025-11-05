import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Fuvar from "@/models/Fuvar";

export async function GET() {
  await connectToDatabase();
  const fuvarok = await Fuvar.find().lean();
  return NextResponse.json(fuvarok);
}

export async function POST(req: Request) {
  const data = await req.json();
  await connectToDatabase();
  const fuvar = await Fuvar.create(data);
  return NextResponse.json({ message: "✅ Fuvar mentve", fuvar });
}
