import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "MedBook — Staff Portal",
  description: "Staff portal for managing appointments",
};

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <main>{children}</main>
    </div>
  );
}
