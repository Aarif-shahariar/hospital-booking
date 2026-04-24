import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "MedBook — Multi-Specialty Medical Center",
  description: "Hospital appointment booking system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
