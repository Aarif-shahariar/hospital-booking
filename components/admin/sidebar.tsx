"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  CalendarDays,
  Stethoscope,
  Settings,
  Users,
  BarChart3,
  Bell,
  ClipboardList,
  UserCheck,
  FileText,
  Activity,
  Star,
  Clock,
  MapPin,
  Gift,
  Shield,
  Building2,
} from "lucide-react";

const navItems = [
  {
    label: "Overview",
    href: "/",
    icon: LayoutDashboard,
    phase: 1,
  },
  {
    label: "Bookings",
    href: "/bookings",
    icon: CalendarDays,
    phase: 1,
  },
  {
    label: "Doctors",
    href: "/doctors",
    icon: Stethoscope,
    phase: 1,
  },
  {
    label: "Services",
    href: "/services",
    icon: ClipboardList,
    phase: 1,
  },
  {
    label: "Staff",
    href: "/staff",
    icon: Users,
    phase: 1,
  },
  {
    label: "Patients",
    href: "/patients",
    icon: UserCheck,
    phase: 2,
  },
  {
    label: "Notifications",
    href: "/notifications",
    icon: Bell,
    phase: 2,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    phase: 3,
  },
  {
    label: "Reports",
    href: "/reports",
    icon: FileText,
    phase: 3,
  },
  {
    label: "Queue",
    href: "/queue",
    icon: Activity,
    phase: 3,
  },
  {
    label: "Reviews",
    href: "/reviews",
    icon: Star,
    phase: 4,
  },
  {
    label: "Waitlist",
    href: "/waitlist",
    icon: Clock,
    phase: 4,
  },
  {
    label: "Locations",
    href: "/locations",
    icon: MapPin,
    phase: 4,
  },
  {
    label: "Loyalty",
    href: "/loyalty",
    icon: Gift,
    phase: 4,
  },
  {
    label: "Audit Logs",
    href: "/audit-logs",
    icon: Shield,
    phase: 3,
  },
  {
    label: "System",
    href: "/system",
    icon: Building2,
    phase: 4,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    phase: 1,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  // For now, show Phase 1 items. Later we can toggle based on enabled phases.
  const activeItems = navItems.filter((item) => item.phase <= 1);

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-[220px] border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 border-b border-border px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Stethoscope className="h-4 w-4" />
        </div>
        <span className="text-label-md text-foreground">MedBook</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 p-3">
        {activeItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-body-md transition-colors",
                isActive
                  ? "border-l-2 border-primary bg-primary-50 font-medium text-primary"
                : "text-secondary-text hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 shrink-0",
                  isActive ? "text-primary" : "text-secondary-text"
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
