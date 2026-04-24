import {
  CalendarDays,
  UserCheck,
  AlertTriangle,
  Clock,
  XCircle,
  Timer,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Placeholder data — will be replaced with real API calls
const stats = [
  {
    label: "Total Bookings Today",
    value: 24,
    icon: CalendarDays,
    color: "text-primary",
    bgColor: "bg-primary-50",
  },
  {
    label: "Checked In",
    value: 12,
    icon: UserCheck,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "No-Shows",
    value: 2,
    icon: AlertTriangle,
    color: "text-danger",
    bgColor: "bg-danger/10",
  },
  {
    label: "Upcoming",
    value: 10,
    icon: Clock,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    label: "Cancellations",
    value: 3,
    icon: XCircle,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    label: "Avg Wait Time",
    value: "22 min",
    icon: Timer,
    color: "text-secondary-text",
    bgColor: "bg-muted",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-heading-xl text-foreground">Dashboard</h1>
        <p className="text-body-md text-secondary-text mt-1">
          Today&apos;s operational snapshot
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-label-sm text-secondary-text">
                    {stat.label}
                  </p>
                  <p className="text-heading-lg text-foreground mt-1">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bgColor}`}
                >
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-heading-md text-foreground mb-4">
              Today&apos;s Schedule
            </h3>
            <p className="text-body-md text-secondary-text">
              No appointments scheduled yet. Add doctors and services to get
              started.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-heading-md text-foreground mb-4">
              Recent Activity
            </h3>
            <p className="text-body-md text-secondary-text">
              No recent activity. The system will show booking events here.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
