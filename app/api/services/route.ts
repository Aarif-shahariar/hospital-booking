import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const specialtyId = searchParams.get("specialtyId");

    const where: any = { isActive: true };
    if (specialtyId) where.specialtyId = specialtyId;

    const services = await prisma.service.findMany({
      where,
      include: { specialty: true },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ data: services });
  } catch (error) {
    console.error("Error fetching services:", error);
    return NextResponse.json(
      { error: "Failed to fetch services" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { specialtyId, name, durationMinutes, price, currency } = body;

    const service = await prisma.service.create({
      data: { specialtyId, name, durationMinutes, price, currency },
    });

    return NextResponse.json({ data: service }, { status: 201 });
  } catch (error) {
    console.error("Error creating service:", error);
    return NextResponse.json(
      { error: "Failed to create service" },
      { status: 500 }
    );
  }
}
