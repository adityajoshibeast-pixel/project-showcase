import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";

export async function GET() {
  try {
    await connectDB();
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    return NextResponse.json({ projects });
  } catch (err) {
    console.error("Fetch projects error:", err);
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, imageUrl, imagePublicId, tags, link, featured } = body;

    if (!title || !description || !imageUrl || !imagePublicId || !link) {
      return NextResponse.json(
        { error: "Title, description, image, and link are all required" },
        { status: 400 }
      );
    }

    await connectDB();
    const project = await Project.create({
      title,
      description,
      imageUrl,
      imagePublicId,
      tags: Array.isArray(tags) ? tags : [],
      link,
      featured: Boolean(featured),
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
