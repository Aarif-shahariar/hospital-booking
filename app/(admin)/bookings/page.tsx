export default function BookingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-heading-xl text-foreground">Bookings</h1>
        <p className="text-body-md text-secondary-text mt-1">
          View and manage all appointments
        </p>
      </div>
      <div className="rounded-lg border border-border bg-card p-8 text-center">
        <p className="text-body-md text-secondary-text">
          Booking management will be available after doctors and services are set up.
        </p>
      </div>
    </div>
  );
}
