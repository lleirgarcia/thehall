import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { eurosToCents, generateAvatarUrl } from "@/lib/utils";

// POST /api/halls/[slug]/entries - Create a new entry in a hall
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    // Find the hall
    const hall = await prisma.hall.findUnique({
      where: { slug },
    });

    if (!hall) {
      return NextResponse.json(
        { error: "Hall no encontrado" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { nickname, phrase, amount, imageUrl } = body;

    // Validate nickname
    if (
      !nickname ||
      typeof nickname !== "string" ||
      nickname.trim().length === 0
    ) {
      return NextResponse.json(
        { error: "El nickname es obligatorio" },
        { status: 400 }
      );
    }

    if (nickname.length > 50) {
      return NextResponse.json(
        { error: "El nickname no puede tener más de 50 caracteres" },
        { status: 400 }
      );
    }

    // Validate phrase
    if (!phrase || typeof phrase !== "string" || phrase.trim().length === 0) {
      return NextResponse.json(
        { error: "La frase es obligatoria" },
        { status: 400 }
      );
    }

    if (phrase.length > 200) {
      return NextResponse.json(
        { error: "La frase no puede tener más de 200 caracteres" },
        { status: 400 }
      );
    }

    // Validate amount
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum < 0) {
      return NextResponse.json(
        { error: "La cantidad debe ser un número válido mayor o igual a 0" },
        { status: 400 }
      );
    }

    if (amountNum > 100000) {
      return NextResponse.json(
        { error: "La cantidad máxima es 100.000€" },
        { status: 400 }
      );
    }

    // Validate imageUrl if provided, otherwise generate one
    let validImageUrl: string | null = null;
    if (imageUrl && typeof imageUrl === "string" && imageUrl.trim().length > 0) {
      try {
        new URL(imageUrl);
        validImageUrl = imageUrl.trim();
      } catch {
        return NextResponse.json(
          { error: "La URL de imagen no es válida" },
          { status: 400 }
        );
      }
    } else {
      // Generate unique avatar if no URL provided
      validImageUrl = generateAvatarUrl(nickname.trim());
    }

    // Create the entry
    const entry = await prisma.entry.create({
      data: {
        hallId: hall.id,
        nickname: nickname.trim(),
        phrase: phrase.trim(),
        amountCents: eurosToCents(amountNum),
        imageUrl: validImageUrl,
      },
    });

    return NextResponse.json(entry, { status: 201 });
  } catch (error) {
    console.error("Error creating entry:", error);
    return NextResponse.json(
      { error: "Error al crear la ofrenda" },
      { status: 500 }
    );
  }
}

// GET /api/halls/[slug]/entries - Get all entries for a hall
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const hall = await prisma.hall.findUnique({
      where: { slug },
    });

    if (!hall) {
      return NextResponse.json(
        { error: "Hall no encontrado" },
        { status: 404 }
      );
    }

    const entries = await prisma.entry.findMany({
      where: { hallId: hall.id },
      orderBy: [{ amountCents: "desc" }, { createdAt: "asc" }],
    });

    return NextResponse.json(entries);
  } catch (error) {
    console.error("Error fetching entries:", error);
    return NextResponse.json(
      { error: "Error al obtener las ofrendas" },
      { status: 500 }
    );
  }
}

