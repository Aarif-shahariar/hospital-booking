import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "50");
    const status = searchParams.get("status");
    const doctorId = searchParams.get("doctorId");
    const date = searchParams.get("date");

    const where: any = {};
    if (status) where.status = status;
    if (doctorId) where.doctorId = doctorId;
    if (date) {
      const targetDate = new Date(date);
      where.date = {
        gte: new Date(targetDate.setHours(0, 0, 0, 0)),
        lt: new Date(targetDate.setHours(23, 59, 59, 999)),
      };
    }

    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
        where,
        include: {
          patient: true,
          doctor: {
            include: {
              doctorSpecialties: { include: { specialty: true } },
            },
          },
          service: true,
        },
        orderBy: [{ date: "desc" }, { timeSlot: "asc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.appointment.count({ where }),
    ]);

    return NextResponse.json({
      data: appointments,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json(
      { error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { patientId, doctorId, serviceId, date, timeSlot, reason, patientName, patientPhone } = body;

    // Check slot availability
    const existingAppointment = await prisma.appointment.findFirst({
      where: {
        doctorId,
        date: new Date(date),
        timeSlot,
        status: { notIn: ["cancelled"] },
      },
    });

    if (existingAppointment) {
      return NextResponse.json(
        { error: "This time slot is already booked" },
        { status: 409 }
      );
    }

    // Get or create patient
    let patient;
    if (patientId) {
      patient = await prisma.patient.findUnique({ where: { id: patientId } });
    } else if (patientPhone) {
      patient = await prisma.patient.upsert({
        where: { phone: patientPhone },
        update: { name: patientName || "Patient" },
        create: {
          name: patientName || "Patient",
          phone: patientPhone,
          isGuest: true,
        },
      });
    }

    if (!patient) {
      return NextResponse.json(
        { error: "Patient information required" },
        { status: 400 }
      );
    }

    // Generate serial number for this doctor+date
    const lastAppointment = await prisma.appointment.findFirst({
      where: {
        doctorId,
        date: new Date(date),
      },
      orderBy: { serialNumber: "desc" },
      select: { serialNumber: true },
    });

    const serialNumber = (lastAppointment?.serialNumber || 0) + 1;

    const appointment = await prisma.appointment.create({
      data: {
        serialNumber,
        patientId: patient.id,
        doctorId,
        serviceId,
        date: new Date(date),
        timeSlot,
        reason,
        status: "confirmed",
        confirmedAt: new Date(),
      },
      include: {
        patient: true,
        doctor: true,
        service: true,
      },
    });

    return NextResponse.json({ data: appointment }, { status: 201 });
  } catch (error) {
    console.error("Error creating appointment:", error);
    return NextResponse.json(
      { error: "Failed to create appointment" },
      { status: 500 }
    );
  }
}
