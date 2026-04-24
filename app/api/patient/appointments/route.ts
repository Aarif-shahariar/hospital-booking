import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const phone = searchParams.get("phone");
    const status = searchParams.get("status") || "all"; // upcoming | past | all

    if (!patientId && !phone) {
      return NextResponse.json(
        { error: "patientId or phone required" },
        { status: 400 }
      );
    }

    const where: any = {};
    if (patientId) where.patientId = patientId;
    if (phone) where.patient = { phone };

    if (status === "upcoming") {
      where.status = { in: ["pending", "confirmed"] };
      where.date = { gte: new Date() };
    } else if (status === "past") {
      where.OR = [
        { status: { in: ["completed", "cancelled", "no_show"] } },
        { date: { lt: new Date() } },
      ];
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        patient: true,
        doctor: {
          include: {
            doctorSpecialties: { include: { specialty: true } },
          },
        },
      },
      orderBy: [{ date: "desc" }, { timeSlot: "asc" }],
    });

    return NextResponse.json({ data: appointments });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json(
      { error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}
