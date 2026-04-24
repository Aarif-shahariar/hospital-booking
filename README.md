# MedBook — Hospital Booking System

Multi-Specialty Medical Center Booking System built with Next.js 15, TypeScript, Prisma, and PostgreSQL.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL + Prisma ORM
- **UI:** shadcn/ui + Tailwind CSS
- **Auth:** NextAuth.js v5
- **Data:** TanStack Query
- **Validation:** Zod

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env
# Edit .env with your database URL

# 3. Setup database
npx prisma generate
npx prisma migrate dev --name init
npx tsx prisma/seed.ts

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Default Logins

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@medbook.com | admin123 |
| Front Desk | kamal@medbook.com | frontdesk123 |

## Project Structure

```
hospital-booking/
├── app/
│   ├── (admin)/          # Admin dashboard
│   ├── (patient)/        # Patient-facing app
│   ├── (staff)/          # Staff portal
│   ├── (auth)/           # Authentication pages
│   └── api/              # API routes
├── components/
│   ├── ui/               # Shared UI components
│   ├── admin/            # Admin-specific components
│   ├── patient/          # Patient-specific components
│   └── staff/            # Staff-specific components
├── lib/
│   ├── prisma.ts         # Prisma client
│   ├── auth.ts           # NextAuth config
│   └── utils.ts          # Utility functions
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
└── types/
    └── index.ts          # TypeScript types
```

## Phases

- **Phase 1:** Core booking (specialties, doctors, schedules, booking flow)
- **Phase 2:** Operations (confirmations, reminders, reschedule, check-in)
- **Phase 3:** Intelligence (analytics, reports, calendar sync, queue)
- **Phase 4:** Growth (reviews, waitlist, multi-location, API)

## License

Private — Internal use only.
