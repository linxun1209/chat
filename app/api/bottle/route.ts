import { NextResponse } from "next/server";

interface Bottle {
  id: string;
  text: string;
  senderName: string;
  timestamp: number;
}

const bottles: Bottle[] = [];
const MAX_BOTTLES = 200;

export async function GET() {
  if (bottles.length === 0) {
    return NextResponse.json({ bottle: null });
  }
  const bottle = bottles[Math.floor(Math.random() * bottles.length)];
  return NextResponse.json({ bottle });
}

export async function POST(req: Request) {
  const { text, senderName } = await req.json();
  if (!text || !senderName) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const bottle: Bottle = {
    id: Math.random().toString(36).substring(2),
    text: text.slice(0, 200),
    senderName,
    timestamp: Date.now(),
  };
  bottles.unshift(bottle);
  if (bottles.length > MAX_BOTTLES) {
    bottles.splice(MAX_BOTTLES);
  }
  return NextResponse.json({ bottle });
}
