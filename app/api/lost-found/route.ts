import { NextResponse } from "next/server";

export interface Post {
  id: string;
  title: string;
  content: string;
  authorName: string;
  contactInfo: string;
  timestamp: number;
}

declare global {
  var __lostFoundPosts: Post[] | undefined;
}

if (!global.__lostFoundPosts) {
  global.__lostFoundPosts = [];
}

function getPosts(): Post[] {
  return global.__lostFoundPosts || [];
}

export async function GET() {
  const active = getPosts().filter(
    (p) => Date.now() - p.timestamp < 72 * 60 * 60 * 1000
  );
  return NextResponse.json({ posts: active });
}

export async function POST(req: Request) {
  const { title, content, authorName, contactInfo } = await req.json();
  if (!title || !content || !authorName) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const post: Post = {
    id: Math.random().toString(36).substring(2, 10),
    title: title.slice(0, 50),
    content: content.slice(0, 500),
    authorName,
    contactInfo: contactInfo || "无",
    timestamp: Date.now(),
  };
  const posts = getPosts();
  posts.unshift(post);
  if (posts.length > 100) posts.splice(100);
  return NextResponse.json({ post });
}
