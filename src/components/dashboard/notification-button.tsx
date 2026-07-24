"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotificationButton() {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative h-11 w-11"
      aria-label="Notifications"
    >
      <Bell className="h-5 w-5" />
      <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-error" />
    </Button>
  );
}
