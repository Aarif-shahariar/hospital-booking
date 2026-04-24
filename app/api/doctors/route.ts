import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const specialtyId = searchParams.get("specialtyId");

    const where: any = { status: "active" };
    if (specialtyId) {
      where.doctorSpecialties = { some: { specialtyId } };
    }

    const doctors = await prisma.doctor.findMany({
      where,
      include: {
        doctorSpecialties: {
          include: { specialty: true },
        },
        doctorSchedules: { where: { isActive: true } },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ data: doctors });
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return NextResponse.json(
      { error: "Failed to fetch doctors" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      qualifications,
      experienceYears,
      bio,
      consultationFee,
      maxPatientsPerDay,
      bufferMinutes,
      specialtyIds,
      schedules,
    } = body;

    const doctor = await prisma.doctor.create({
      data: {
        name,
        qualifications,
        experienceYears,
        bio,
        consultationFee,
        maxPatientsPerDay,
        bufferMinutes,
        doctorSpecialties: {
          create: specialtyIds?.map((id: string) => ({ specialtyId: id })) || [],
        },
        doctorSchedules: {
          create: schedules || [],
        },
      },
      include: {
        doctorSpecialties: { include: { specialty: true } },
        doctorSchedules: true,
      },
    });

    return NextResponse.json({ data: doctor }, { status: 201 });
  } catch (error) {
    console.error("Error creating doctor:", error);
    return NextResponse.json(
      { error: "Failed to create doctor" },
      { status: 500 }
    );
  }
}
