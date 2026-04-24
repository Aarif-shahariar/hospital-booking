import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const specialties = await prisma.specialty.findMany({
      where: { isActive: true },
      include: {
        services: { where: { isActive: true } },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ data: specialties });
  } catch (error) {
    console.error("Error fetching specialties:", error);
    return NextResponse.json(
      { error: "Failed to fetch specialties" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, icon, description } = body;

    const specialty = await prisma.specialty.create({
      data: { name, icon, description },
    });

    return NextResponse.json({ data: specialty }, { status: 201 });
  } catch (error) {
    console.error("Error creating specialty:", error);
    return NextResponse.json(
      { error: "Failed to create specialty" },
      { status: 500 }
    );
  }
}
