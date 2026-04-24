import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get("doctorId");

    const where: any = {};
    if (doctorId) where.doctorId = doctorId;

    const timeOff = await prisma.doctorTimeOff.findMany({
      where,
      include: { doctor: { select: { name: true } } },
      orderBy: { startDate: "desc" },
    });

    return NextResponse.json({ data: timeOff });
  } catch (error) {
    console.error("Error fetching time off:", error);
    return NextResponse.json(
      { error: "Failed to fetch time off" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { doctorId, startDate, endDate, type, reason } = body;

    const timeOff = await prisma.doctorTimeOff.create({
      data: {
        doctorId,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        type,
        reason,
      },
    });

    // TODO: Find affected bookings and notify patients (Phase 2)

    return NextResponse.json({ data: timeOff }, { status: 201 });
  } catch (error) {
    console.error("Error creating time off:", error);
    return NextResponse.json(
      { error: "Failed to create time off" },
      { status: 500 }
    );
  }
}
