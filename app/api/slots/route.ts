import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// Generate time slots for a doctor on a specific date
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get("doctorId");
    const date = searchParams.get("date"); // YYYY-MM-DD

    if (!doctorId || !date) {
      return NextResponse.json(
        { error: "doctorId and date are required" },
        { status: 400 }
      );
    }

    // Get doctor with schedule
    const doctor = await prisma.doctor.findUnique({
      where: { id: doctorId },
      include: {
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

    const targetDate = new Date(date);
    const dayOfWeek = targetDate.getDay(); // 0=Sun

    // Check time off
    const isTimeOff = doctor.doctorTimeOff.some((to) => {
      const start = new Date(to.startDate);
      const end = new Date(to.endDate);
      return targetDate >= start && targetDate <= end;
    });

    if (isTimeOff) {
      return NextResponse.json({ data: [], message: "Doctor is on leave" });
    }

    // Get schedule for this day
    const schedule = doctor.doctorSchedules.find(
      (s) => s.dayOfWeek === dayOfWeek
    );

    if (!schedule) {
      return NextResponse.json({
        data: [],
        message: "Doctor doesn't work on this day",
      });
    }

    // Generate slots
    const slots = generateTimeSlots(
      schedule.startTime,
      schedule.endTime,
      30, // default slot duration
      schedule.lunchStart || undefined,
      schedule.lunchEnd || undefined
    );

    // Get existing appointments for this doctor on this date
    const existingAppointments = await prisma.appointment.findMany({
      where: {
        doctorId,
        date: targetDate,
        status: { notIn: ["cancelled"] },
      },
      select: { timeSlot: true },
    });

    const bookedSlots = new Set(existingAppointments.map((a) => a.timeSlot));

    // Mark booked slots
    const result = slots.map((time) => ({
      time,
      available: !bookedSlots.has(time),
    }));

    return NextResponse.json({ data: result });
  } catch (error) {
    console.error("Error generating slots:", error);
    return NextResponse.json(
      { error: "Failed to generate slots" },
      { status: 500 }
    );
  }
}

function generateTimeSlots(
  startTime: string,
  endTime: string,
  durationMinutes: number,
  lunchStart?: string,
  lunchEnd?: string
): string[] {
  const slots: string[] = [];
  const [startH, startM] = startTime.split(":").map(Number);
  const [endH, endM] = endTime.split(":").map(Number);

  let currentMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;

  const lunchStartMin = lunchStart
    ? lunchStart.split(":").map(Number).reduce((h, m) => h * 60 + m)
    : null;
  const lunchEndMin = lunchEnd
    ? lunchEnd.split(":").map(Number).reduce((h, m) => h * 60 + m)
    : null;

  while (currentMinutes + durationMinutes <= endMinutes) {
    // Skip lunch break
    if (
      lunchStartMin !== null &&
      lunchEndMin !== null &&
      currentMinutes < lunchEndMin &&
      currentMinutes + durationMinutes > lunchStartMin
    ) {
      currentMinutes = lunchEndMin;
      continue;
    }

    const hours = Math.floor(currentMinutes / 60);
    const mins = currentMinutes % 60;
    slots.push(
      `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`
    );

    currentMinutes += durationMinutes;
  }

  return slots;
}
