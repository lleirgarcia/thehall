import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/halls - List all halls
export async function GET() {
  try {
    const halls = await prisma.hall.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { entries: true },
        },
      },
    });

    return NextResponse.json(halls);
  } catch (error) {
    console.error("Error fetching halls:", error);
    return NextResponse.json(
      { error: "Error fetching halls" },
      { status: 500 }
    );
  }
}

// POST /api/halls - Create a new hall
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, slug } = body;

    // Validate required fields
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { error: "El nombre es obligatorio" },
        { status: 400 }
      );
    }

    if (!slug || typeof slug !== "string" || slug.trim().length === 0) {
      return NextResponse.json(
        { error: "El slug es obligatorio" },
        { status: 400 }
      );
    }

    // Validate slug format (lowercase, alphanumeric, hyphens only)
    const slugRegex = /^[a-z0-9-]+$/;
    if (!slugRegex.test(slug)) {
      return NextResponse.json(
        {
          error:
            "El slug solo puede contener letras minúsculas, números y guiones",
        },
        { status: 400 }
      );
    }

    // Check if slug already exists
    const existingHall = await prisma.hall.findUnique({
      where: { slug },
    });

    if (existingHall) {
      return NextResponse.json(
        { error: "Este slug ya está en uso" },
        { status: 409 }
      );
    }

    // Create the hall
    const hall = await prisma.hall.create({
      data: {
        name: name.trim(),
        slug: slug.toLowerCase(),
        type: "CREATOR",
      },
    });

    return NextResponse.json(hall, { status: 201 });
  } catch (error) {
    console.error("Error creating hall:", error);
    return NextResponse.json(
      { error: "Error al crear el Hall" },
      { status: 500 }
    );
  }
}

