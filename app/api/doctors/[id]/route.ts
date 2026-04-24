import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const doctor = await prisma.doctor.findUnique({
      where: { id },
      include: {
        doctorSpecialties: {
          include: { specialty: true },
        },
        doctorSchedules: { where: { isActive: true } },
        doctorTimeOff: true,
      },
    });

    if (!doctor) {
      return NextResponse.json(
        { error: "Doctor not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: doctor });
  } catch (error) {
    console.error("Error fetching doctor:", error);
    return NextResponse.json(
      { error: "Failed to fetch doctor" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, qualifications, experienceYears, bio, consultationFee,
            maxPatientsPerDay, bufferMinutes, status, specialtyIds } = body;

    const doctor = await prisma.doctor.update({
      where: { id },
      data: {
        name,
        qualifications,
        experienceYears,
        bio,
        consultationFee,
        maxPatientsPerDay,
        bufferMinutes,
        status,
        ...(specialtyIds && {
          doctorSpecialties: {
            deleteMany: {},
            create: specialtyIds.map((sid: string) => ({ specialtyId: sid })),
          },
        }),
      },
      include: {
        doctorSpecialties: { include: { specialty: true } },
        doctorSchedules: true,
      },
    });

    return NextResponse.json({ data: doctor });
  } catch (error) {
    console.error("Error updating doctor:", error);
    return NextResponse.json(
      { error: "Failed to update doctor" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.doctor.update({
      where: { id },
      data: { status: "inactive" },
    });

    return NextResponse.json({ message: "Doctor deactivated" });
  } catch (error) {
    console.error("Error deactivating doctor:", error);
    return NextResponse.json(
      { error: "Failed to deactivate doctor" },
      { status: 500 }
    );
  }
}
