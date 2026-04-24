"use client";

import { Search, Bell, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";

export function AdminHeader() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card px-6">
      {/* Search */}
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-disabled-text" />
        <Input
          placeholder="Search..."
          className="pl-9 bg-muted border-0"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-secondary-text transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-label-sm">
            A
          </div>
          <span className="text-body-md text-foreground">Admin</span>
        </div>

        {/* Logout */}
        <button className="rounded-lg p-2 text-secondary-text transition-colors hover:bg-muted hover:text-foreground">
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
