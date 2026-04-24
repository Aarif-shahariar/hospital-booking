import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "MedBook — Book Your Appointment",
  description: "Find doctors and book appointments online",
};

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Patient header will go here */}
      <main>{children}</main>
      {/* Patient bottom nav will go here */}
    </div>
  );
}
