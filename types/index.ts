// ─── Shared Types ───────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "front_desk" | "doctor";
}

export interface Specialty {
  id: string;
  name: string;
  icon: string;
  description: string;
  isActive: boolean;
  services?: Service[];
}

export interface Service {
  id: string;
  specialtyId: string;
  name: string;
  durationMinutes: number;
  price: number;
  currency: string;
  isActive: boolean;
  specialty?: Specialty;
}

export interface Doctor {
  id: string;
  name: string;
  photoUrl: string | null;
  qualifications: string;
  experienceYears: number;
  bio: string | null;
  consultationFee: number;
  maxPatientsPerDay: number;
  bufferMinutes: number;
  status: "active" | "on_leave" | "inactive";
  specialties?: Specialty[];
  schedules?: DoctorSchedule[];
}

export interface DoctorSchedule {
  id: string;
  doctorId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  lunchStart: string | null;
  lunchEnd: string | null;
  isActive: boolean;
}

export interface DoctorTimeOff {
  id: string;
  doctorId: string;
  startDate: string;
  endDate: string;
  type: "vacation" | "day_off" | "half_day" | "emergency";
  reason: string | null;
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  isGuest: boolean;
}

export interface Appointment {
  id: string;
  serialNumber: number;
  patientId: string;
  doctorId: string;
  serviceId: string | null;
  date: string;
  timeSlot: string;
  reason: string | null;
  status: AppointmentStatus;
  bookedVia: "app" | "web" | "phone" | "walk_in";
  bookedAt: string;
  confirmedAt: string | null;
  checkedInAt: string | null;
  startedAt: string | null;
  completedAt: string | null;
  cancelledAt: string | null;
  cancellationReason: string | null;
  patient?: Patient;
  doctor?: Doctor;
  service?: Service;
}

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "arrived"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "no_show";

export interface TimeSlot {
  time: string;
  available: boolean;
  reason?: string;
}

export interface Notification {
  id: string;
  appointmentId: string;
  type: "confirmation" | "reminder_24h" | "reminder_2h" | "cancellation" | "reschedule";
  channel: "sms" | "email" | "push";
  status: "pending" | "sent" | "delivered" | "failed";
  sentAt: string | null;
  content: string | null;
}

export interface NotificationTemplate {
  id: string;
  type: string;
  channel: string;
  subject: string | null;
  body: string;
  isActive: boolean;
}

export interface AuditLog {
  id: string;
  userId: string | null;
  userRole: string | null;
  action: string;
  targetType: string | null;
  targetId: string | null;
  details: Record<string, any> | null;
  createdAt: string;
}

// ─── API Response Types ─────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ErrorResponse {
  error: string;
  details?: Record<string, string[]>;
}

// ─── Dashboard Stats ────────────────────────────────────────────────

export interface DashboardStats {
  totalBookingsToday: number;
  checkedIn: number;
  noShows: number;
  upcoming: number;
  cancellationsToday: number;
  averageWaitTime: number;
}

export interface AnalyticsKPI {
  label: string;
  value: number;
  target: number;
  unit: string;
  trend: "up" | "down" | "stable";
}
