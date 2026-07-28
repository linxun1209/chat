import { NextResponse } from "next/server";
import type { Post } from "../route";

declare global {
  var __lostFoundPosts: Post[] | undefined;
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const posts = global.__lostFoundPosts;
  if (!posts) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const idx = posts.findIndex((p) => p.id === params.id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  posts.splice(idx, 1);
  return NextResponse.json({ success: true });
}
