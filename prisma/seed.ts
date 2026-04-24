import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ─── Specialties ──────────────────────────────────────────────────
  const cardiology = await prisma.specialty.create({
    data: {
      name: "Cardiology",
      icon: "❤️",
      description: "Heart and cardiovascular system",
    },
  });

  const dermatology = await prisma.specialty.create({
    data: {
      name: "Dermatology",
      icon: "🧴",
      description: "Skin, hair, and nail conditions",
    },
  });

  const pediatrics = await prisma.specialty.create({
    data: {
      name: "Pediatrics",
      icon: "👶",
      description: "Medical care for infants, children, and adolescents",
    },
  });

  const generalMedicine = await prisma.specialty.create({
    data: {
      name: "General Medicine",
      icon: "🩺",
      description: "Primary care and general health concerns",
    },
  });

  const orthopedics = await prisma.specialty.create({
    data: {
      name: "Orthopedics",
      icon: "🦴",
      description: "Musculoskeletal system — bones, joints, muscles",
    },
  });

  const ophthalmology = await prisma.specialty.create({
    data: {
      name: "Ophthalmology",
      icon: "👁️",
      description: "Eye care and vision problems",
    },
  });

  console.log("✅ Specialties created");

  // ─── Services ─────────────────────────────────────────────────────
  await prisma.service.createMany({
    data: [
      { specialtyId: cardiology.id, name: "General Cardiology Consultation", durationMinutes: 30, price: 800, currency: "BDT" },
      { specialtyId: cardiology.id, name: "ECG Test", durationMinutes: 15, price: 500, currency: "BDT" },
      { specialtyId: dermatology.id, name: "Skin Consultation", durationMinutes: 20, price: 600, currency: "BDT" },
      { specialtyId: dermatology.id, name: "Acne Treatment", durationMinutes: 30, price: 700, currency: "BDT" },
      { specialtyId: pediatrics.id, name: "Child Checkup", durationMinutes: 30, price: 500, currency: "BDT" },
      { specialtyId: pediatrics.id, name: "Vaccination", durationMinutes: 15, price: 300, currency: "BDT" },
      { specialtyId: generalMedicine.id, name: "General Consultation", durationMinutes: 20, price: 400, currency: "BDT" },
      { specialtyId: generalMedicine.id, name: "Follow-up Visit", durationMinutes: 15, price: 300, currency: "BDT" },
      { specialtyId: orthopedics.id, name: "Bone & Joint Consultation", durationMinutes: 30, price: 700, currency: "BDT" },
      { specialtyId: ophthalmology.id, name: "Eye Examination", durationMinutes: 30, price: 600, currency: "BDT" },
    ],
  });

  console.log("✅ Services created");

  // ─── Doctors ──────────────────────────────────────────────────────
  const drAhmed = await prisma.doctor.create({
    data: {
      name: "Dr. Ahmed Rahman",
      qualifications: "MBBS, FCPS (Cardiology)",
      experienceYears: 12,
      bio: "Specialist in interventional cardiology with 12 years of experience.",
      consultationFee: 800,
      maxPatientsPerDay: 30,
      bufferMinutes: 10,
      doctorSpecialties: { create: [{ specialtyId: cardiology.id }] },
    },
  });

  const drFatima = await prisma.doctor.create({
    data: {
      name: "Dr. Fatima Khatun",
      qualifications: "MBBS, DDV (Dermatology)",
      experienceYears: 8,
      bio: "Expert in cosmetic and medical dermatology.",
      consultationFee: 600,
      maxPatientsPerDay: 25,
      bufferMinutes: 10,
      doctorSpecialties: { create: [{ specialtyId: dermatology.id }] },
    },
  });

  const drKarim = await prisma.doctor.create({
    data: {
      name: "Dr. Karim Uddin",
      qualifications: "MBBS, DCH (Pediatrics)",
      experienceYears: 15,
      bio: "Pediatric specialist with a focus on child development and vaccination.",
      consultationFee: 500,
      maxPatientsPerDay: 35,
      bufferMinutes: 5,
      doctorSpecialties: { create: [{ specialtyId: pediatrics.id }] },
    },
  });

  const drNasrin = await prisma.doctor.create({
    data: {
      name: "Dr. Nasrin Akter",
      qualifications: "MBBS, FCPS (Medicine)",
      experienceYears: 10,
      bio: "General physician specializing in preventive care.",
      consultationFee: 400,
      maxPatientsPerDay: 40,
      bufferMinutes: 5,
      doctorSpecialties: { create: [{ specialtyId: generalMedicine.id }] },
    },
  });

  const drHassan = await prisma.doctor.create({
    data: {
      name: "Dr. Hassan Ali",
      qualifications: "MBBS, MS (Orthopedics)",
      experienceYears: 14,
      bio: "Orthopedic surgeon specializing in joint replacement and sports injuries.",
      consultationFee: 700,
      maxPatientsPerDay: 20,
      bufferMinutes: 15,
      doctorSpecialties: { create: [{ specialtyId: orthopedics.id }] },
    },
  });

  const drSultana = await prisma.doctor.create({
    data: {
      name: "Dr. Sultana Begum",
      qualifications: "MBBS, FCPS (Ophthalmology)",
      experienceYears: 9,
      bio: "Eye care specialist with expertise in cataract and glaucoma treatment.",
      consultationFee: 600,
      maxPatientsPerDay: 25,
      bufferMinutes: 10,
      doctorSpecialties: { create: [{ specialtyId: ophthalmology.id }] },
    },
  });

  console.log("✅ Doctors created");

  // ─── Doctor Schedules (Sun–Thu, 9AM–5PM) ─────────────────────────
  const doctors = [drAhmed, drFatima, drKarim, drNasrin, drHassan, drSultana];

  for (const doctor of doctors) {
    // Sun=0, Mon=1, Tue=2, Wed=3, Thu=4
    for (const dayOfWeek of [0, 1, 2, 3, 4]) {
      await prisma.doctorSchedule.create({
        data: {
          doctorId: doctor.id,
          dayOfWeek,
          startTime: "09:00",
          endTime: "17:00",
          lunchStart: "13:00",
          lunchEnd: "14:00",
        },
      });
    }
  }

  console.log("✅ Doctor schedules created");

  // ─── Staff ────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash("admin123", 12);
  const frontDeskPassword = await bcrypt.hash("frontdesk123", 12);

  await prisma.staff.create({
    data: {
      name: "Admin User",
      phone: "+8801700000001",
      email: "admin@medbook.com",
      password: adminPassword,
      role: "admin",
      shift: "full_day",
    },
  });

  await prisma.staff.create({
    data: {
      name: "Kamal Hossain",
      phone: "+8801700000002",
      email: "kamal@medbook.com",
      password: frontDeskPassword,
      role: "front_desk",
      shift: "morning",
    },
  });

  console.log("✅ Staff created");

  // ─── Sample Patients ──────────────────────────────────────────────
  await prisma.patient.createMany({
    data: [
      { name: "Rahim Uddin", phone: "+8801712345678", email: "rahim@example.com", gender: "male" },
      { name: "Fatima Begum", phone: "+8801712345679", email: "fatima@example.com", gender: "female" },
      { name: "Nasrin Akter", phone: "+8801712345680", email: "nasrin@example.com", gender: "female" },
    ],
  });

  console.log("✅ Sample patients created");

  // ─── Notification Templates ───────────────────────────────────────
  await prisma.notificationTemplate.createMany({
    data: [
      {
        type: "confirmation",
        channel: "sms",
        subject: null,
        body: "Your appointment is confirmed! Serial #{{serial}} with Dr. {{doctor}} on {{date}} at {{time}}. Location: {{clinic_address}}, {{floor}}, Room {{room}}.",
      },
      {
        type: "confirmation",
        channel: "email",
        subject: "Appointment Confirmed — Serial #{{serial}}",
        body: "Dear {{patient_name}},\n\nYour appointment has been confirmed.\n\nSerial: #{{serial}}\nDoctor: Dr. {{doctor}} ({{specialty}})\nDate: {{date}}\nTime: {{time}}\nLocation: {{clinic_address}}, {{floor}}, Room {{room}}\n\nPlease arrive 15 minutes early.\n\nThank you,\nMedBook",
      },
      {
        type: "reminder_24h",
        channel: "sms",
        subject: null,
        body: "Reminder: You have an appointment tomorrow at {{time}} with Dr. {{doctor}} ({{specialty}}). Serial #{{serial}}. {{clinic_address}}, {{floor}}, Room {{room}}.",
      },
      {
        type: "reminder_2h",
        channel: "sms",
        subject: null,
        body: "Your appointment is in 2 hours! Serial #{{serial}} | Dr. {{doctor}} | {{time}}. {{floor}}, Room {{room}}. Please arrive 15 minutes early.",
      },
      {
        type: "cancellation",
        channel: "sms",
        subject: null,
        body: "Your appointment (Serial #{{serial}}) on {{date}} has been cancelled. {{cancellation_reason}}",
      },
      {
        type: "reschedule",
        channel: "sms",
        subject: null,
        body: "Your appointment has been rescheduled. New time: {{new_date}} at {{new_time}}. Serial #{{serial}} remains the same.",
      },
    ],
  });

  console.log("✅ Notification templates created");

  console.log("\n🎉 Seed complete!\n");
  console.log("📧 Admin login: admin@medbook.com / admin123");
  console.log("📧 Front desk login: kamal@medbook.com / frontdesk123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
