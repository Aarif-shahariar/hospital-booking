import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    if (!q || q.length < 2) {
      return NextResponse.json({ data: [] });
    }

    // Search doctors by name
    const doctors = await prisma.doctor.findMany({
      where: {
        status: "active",
        name: { contains: q, mode: "insensitive" },
      },
      include: {
        doctorSpecialties: { include: { specialty: true } },
      },
      take: 10,
    });

    // Search specialties by name or description
    const specialties = await prisma.specialty.findMany({
      where: {
        isActive: true,
        OR: [
          { name: { contains: q, mode: "insensitive" } },
          { description: { contains: q, mode: "insensitive" } },
        ],
      },
      take: 5,
    });

    return NextResponse.json({
      data: {
        doctors,
        specialties,
      },
    });
  } catch (error) {
    console.error("Error searching:", error);
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}
