import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// Get patient's upcoming appointment
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const phone = searchParams.get("phone");

    if (!patientId && !phone) {
      return NextResponse.json(
        { error: "patientId or phone required" },
        { status: 400 }
      );
    }

    const where: any = {
      status: { in: ["pending", "confirmed"] },
      date: { gte: new Date() },
    };

    if (patientId) {
      where.patientId = patientId;
    } else if (phone) {
      where.patient = { phone };
    }

    const appointment = await prisma.appointment.findFirst({
      where,
      include: {
        patient: true,
        doctor: {
          include: {
            doctorSpecialties: { include: { specialty: true } },
          },
        },
      },
      orderBy: [{ date: "asc" }, { timeSlot: "asc" }],
    });

    return NextResponse.json({ data: appointment });
  } catch (error) {
    console.error("Error fetching upcoming:", error);
    return NextResponse.json(
      { error: "Failed to fetch upcoming appointment" },
      { status: 500 }
    );
  }
}
