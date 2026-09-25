"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Video,
  FileText,
  Bell,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  MapPin,
  Users,
} from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CalendarEvent {
  id: string;
  title: string;
  type: "interview" | "test" | "event" | "reminder";
  date: string;
  time: string;
  duration?: string;
  location?: string;
  company?: string;
  role?: string;
  interviewer?: string;
  description?: string;
  status: "upcoming" | "completed" | "cancelled";
  priority?: "high" | "medium" | "low";
}

const calendarEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Technical Interview",
    type: "interview",
    date: "Jul 10, 2026",
    time: "10:00 AM",
    duration: "60 min",
    location: "Google Meet",
    company: "TechCorp Inc",
    role: "Senior Frontend Developer",
    interviewer: "John Doe",
    description: "Frontend technical assessment with coding challenge",
    status: "upcoming",
    priority: "high",
  },
  {
    id: "2",
    title: "System Design Assessment",
    type: "test",
    date: "Jul 11, 2026",
    time: "2:00 PM",
    duration: "45 min",
    company: "StartupXYZ",
    role: "Full Stack Developer",
    description: "Online system design assessment",
    status: "upcoming",
    priority: "high",
  },
  {
    id: "3",
    title: "Culture Fit Interview",
    type: "interview",
    date: "Jul 14, 2026",
    time: "11:00 AM",
    duration: "30 min",
    location: "Microsoft Teams",
    company: "CompanyInc",
    role: "Backend Developer",
    interviewer: "Emily Chen",
    description: "HR culture fit discussion",
    status: "upcoming",
    priority: "medium",
  },
  {
    id: "4",
    title: "API Design Patterns Test",
    type: "test",
    date: "Jul 12, 2026",
    time: "10:00 AM",
    duration: "45 min",
    company: "TechCorp Inc",
    role: "Backend Developer",
    description: "RESTful API design assessment",
    status: "upcoming",
    priority: "medium",
  },
  {
    id: "5",
    title: "Career Fair",
    type: "event",
    date: "Jul 16, 2026",
    time: "9:00 AM",
    duration: "4 hours",
    location: "Convention Center",
    description: "Annual tech career fair with 50+ companies",
    status: "upcoming",
    priority: "low",
  },
  {
    id: "6",
    title: "Resume Deadline",
    type: "reminder",
    date: "Jul 09, 2026",
    time: "11:59 PM",
    description: "Submit updated resume for BigEnterprise application",
    status: "upcoming",
    priority: "high",
  },
  {
    id: "7",
    title: "Interview Preparation",
    type: "reminder",
    date: "Jul 09, 2026",
    time: "6:00 PM",
    description: "Review system design concepts for tomorrow's interview",
    status: "upcoming",
    priority: "medium",
  },
  {
    id: "8",
    title: "Coding Challenge Review",
    type: "interview",
    date: "Jul 15, 2026",
    time: "3:30 PM",
    duration: "45 min",
    location: "Google Meet",
    company: "CloudBase",
    role: "Platform Engineer",
    interviewer: "Alex Kim",
    description: "Review completed coding challenge",
    status: "upcoming",
    priority: "medium",
  },
];

const todaySchedule: CalendarEvent[] = [
  {
    id: "r1",
    title: "Update Resume",
    type: "reminder",
    date: "Jul 09, 2026",
    time: "9:00 AM",
    description: "Update resume with latest project experience",
    status: "upcoming",
    priority: "high",
  },
  {
    id: "r2",
    title: "System Design Practice",
    type: "reminder",
    date: "Jul 09, 2026",
    time: "2:00 PM",
    description: "Practice system design problems for upcoming interview",
    status: "upcoming",
    priority: "medium",
  },
  {
    id: "r3",
    title: "Interview Preparation",
    type: "reminder",
    date: "Jul 09, 2026",
    time: "6:00 PM",
    description: "Review system design concepts for tomorrow's interview",
    status: "upcoming",
    priority: "medium",
  },
];

const typeConfig: Record<
  CalendarEvent["type"],
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  interview: {
    label: "Interview",
    icon: Video,
    color: "bg-primary/10 text-primary",
  },
  test: {
    label: "Test",
    icon: FileText,
    color: "bg-violet/10 text-violet",
  },
  event: {
    label: "Event",
    icon: Users,
    color: "bg-success/10 text-success",
  },
  reminder: {
    label: "Reminder",
    icon: Bell,
    color: "bg-warning/10 text-warning",
  },
};

const priorityColors: Record<string, string> = {
  high: "bg-error/10 text-error",
  medium: "bg-warning/10 text-warning",
  low: "bg-muted text-muted-foreground",
};

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function formatDateKey(year: number, month: number, day: number): string {
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${monthNames[month]} ${day}, ${year}`;
}

export default function CandidateCalendarPage() {
  const [currentMonth, setCurrentMonth] = useState<number | null>(null);
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const now = new Date();
      setToday(now);
      setCurrentMonth(now.getMonth());
      setCurrentYear(now.getFullYear());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const daysInMonth = currentMonth !== null && currentYear !== null ? getDaysInMonth(currentYear, currentMonth) : 31;
  const firstDay = currentMonth !== null && currentYear !== null ? getFirstDayOfMonth(currentYear, currentMonth) : 0;

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const upcomingInterviews = calendarEvents.filter(
    (e) => e.type === "interview" && e.status === "upcoming"
  );
  const scheduledTests = calendarEvents.filter(
    (e) => e.type === "test" && e.status === "upcoming"
  );
  const events = calendarEvents.filter((e) => e.type === "event");
  const reminders = calendarEvents.filter((e) => e.type === "reminder");

  const getEventsForDay = (day: number): CalendarEvent[] => {
    if (currentYear === null || currentMonth === null) return [];
    const dateKey = formatDateKey(currentYear, currentMonth, day);
    return calendarEvents.filter((e) => e.date === dateKey);
  };

  const selectedDayEvents = selectedDate
    ? calendarEvents.filter((e) => e.date === selectedDate)
    : [];

  const navigateMonth = (direction: "prev" | "next") => {
    if (currentMonth === null || currentYear === null) return;
    if (direction === "prev") {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
    setSelectedDate(null);
  };

  const goToToday = () => {
    if (today === null) return;
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
    setSelectedDate(formatDateKey(today.getFullYear(), today.getMonth(), today.getDate()));
  };

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Calendar"
        description="View and manage your interviews, tests, events, and reminders."
        action={
          <Button variant="outline" size="sm" onClick={goToToday} className="gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            Today
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Upcoming Interviews"
          value={upcomingInterviews.length}
          icon={Video}
        />
        <StatCard
          title="Scheduled Tests"
          value={scheduledTests.length}
          icon={FileText}
        />
        <StatCard
          title="Events"
          value={events.length}
          icon={Users}
        />
        <StatCard
          title="Reminders"
          value={reminders.length}
          icon={Bell}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar Grid */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">
                  {currentMonth !== null ? monthNames[currentMonth] : ''} {currentYear ?? ''}
                </CardTitle>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => navigateMonth("prev")}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => navigateMonth("next")}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-px">
                {DAYS_OF_WEEK.map((day) => (
                  <div
                    key={day}
                    className="py-2 text-center text-xs font-medium text-muted-foreground"
                  >
                    {day}
                  </div>
                ))}
                {calendarDays.map((day, index) => {
                  if (day === null) {
                    return <div key={`empty-${index}`} className="min-h-11 sm:h-20" />;
                  }

                  if (currentYear === null || currentMonth === null) {
                    return <div key={`loading-${index}`} className="min-h-11 sm:h-20" />;
                  }

                  const dateKey = formatDateKey(currentYear, currentMonth, day);
                  const dayEvents = getEventsForDay(day);
                  const isToday =
                    today !== null &&
                    day === today.getDate() &&
                    currentMonth === today.getMonth() &&
                    currentYear === today.getFullYear();
                  const isSelected = selectedDate === dateKey;

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDate(dateKey)}
                      className={cn(
                        "flex min-h-11 sm:h-20 flex-col items-start rounded-lg border border-transparent p-1 text-left transition-colors hover:bg-muted/50 sm:p-1.5",
                        isSelected && "border-primary bg-primary/5",
                        isToday && !isSelected && "bg-muted/30"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium sm:h-6 sm:w-6",
                          isToday && "bg-primary text-primary-foreground",
                          !isToday && "text-foreground"
                        )}
                      >
                        {day}
                      </span>
                      <div className="mt-0.5 flex w-full flex-col gap-0.5">
                        {dayEvents.slice(0, 2).map((event) => {
                          const TypeIcon = typeConfig[event.type].icon;
                          return (
                            <div
                              key={event.id}
                              className={cn(
                                "flex items-center gap-1 rounded px-1 py-0.5 text-[10px] font-medium truncate",
                                typeConfig[event.type].color
                              )}
                            >
                              <TypeIcon className="h-2.5 w-2.5 shrink-0" />
                              <span className="truncate">{event.title}</span>
                            </div>
                          );
                        })}
                        {dayEvents.length > 2 && (
                          <span className="px-1 text-[10px] text-muted-foreground">
                            +{dayEvents.length - 2} more
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Selected Day Events */}
          {selectedDate && selectedDayEvents.length > 0 && (
            <div className="mt-4">
              <SectionHeader
                title={`Events on ${selectedDate}`}
                description={`${selectedDayEvents.length} event${selectedDayEvents.length !== 1 ? "s" : ""} scheduled`}
              />
              <div className="mt-4 space-y-3">
                {selectedDayEvents.map((event) => {
                  const TypeIcon = typeConfig[event.type].icon;
                  return (
                    <Card key={event.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                              typeConfig[event.type].color
                            )}
                          >
                            <TypeIcon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-medium text-foreground">
                                  {event.title}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {event.time}
                                  {event.duration && ` · ${event.duration}`}
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Badge
                                  variant="outline"
                                  className={cn(
                                    "text-[10px]",
                                    typeConfig[event.type].color
                                  )}
                                >
                                  {typeConfig[event.type].label}
                                </Badge>
                                {event.priority && (
                                  <Badge
                                    variant="outline"
                                    className={cn(
                                      "text-[10px]",
                                      priorityColors[event.priority]
                                    )}
                                  >
                                    {event.priority}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            {event.company && (
                              <p className="mt-1 text-xs text-muted-foreground">
                                {event.company}
                                {event.role && ` · ${event.role}`}
                              </p>
                            )}
                            {event.description && (
                              <p className="mt-1 text-xs text-muted-foreground">
                                {event.description}
                              </p>
                            )}
                            {event.location && (
                              <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                {event.location}
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Today&apos;s Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              {todaySchedule.length === 0 ? (
                <div className="flex flex-col items-center py-6 text-center">
                  <CheckCircle2 className="h-8 w-8 text-success" />
                  <p className="mt-2 text-sm font-medium text-foreground">
                    All caught up!
                  </p>
                  <p className="text-xs text-muted-foreground">
                    No tasks for today.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {todaySchedule.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 rounded-lg border border-border p-3"
                    >
                      <div
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                          typeConfig[item.type].color
                        )}
                      >
                        {(() => {
                          const Icon = typeConfig[item.type].icon;
                          return <Icon className="h-4 w-4" />;
                        })()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.time}
                        </p>
                        {item.description && (
                          <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                            {item.description}
                          </p>
                        )}
                      </div>
                      {item.priority && (
                        <Badge
                          variant="outline"
                          className={cn(
                            "shrink-0 text-[10px]",
                            priorityColors[item.priority]
                          )}
                        >
                          {item.priority}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Interviews */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  Upcoming Interviews
                </CardTitle>
                <Badge variant="secondary" className="text-[10px]">
                  {upcomingInterviews.length}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingInterviews.slice(0, 3).map((interview) => (
                  <div
                    key={interview.id}
                    className="flex items-start gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Video className="h-4 w-4 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {interview.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {interview.company}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {interview.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {interview.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                {upcomingInterviews.length > 3 && (
                  <Link
                    href="/candidate/interviews"
                    className="flex w-full items-center justify-center rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    View all {upcomingInterviews.length} interviews
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Scheduled Tests */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  Scheduled Tests
                </CardTitle>
                <Badge variant="secondary" className="text-[10px]">
                  {scheduledTests.length}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {scheduledTests.slice(0, 3).map((test) => (
                  <div
                    key={test.id}
                    className="flex items-start gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet/10">
                      <FileText className="h-4 w-4 text-violet" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {test.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {test.company}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {test.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {test.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Reminders */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  Reminders
                </CardTitle>
                <Badge variant="secondary" className="text-[10px]">
                  {reminders.length}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reminders.slice(0, 4).map((reminder) => (
                  <div
                    key={reminder.id}
                    className="flex items-start gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-warning/10">
                      <Bell className="h-4 w-4 text-warning" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {reminder.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {reminder.date} · {reminder.time}
                      </p>
                      {reminder.description && (
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                          {reminder.description}
                        </p>
                      )}
                    </div>
                    {reminder.priority && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "shrink-0 text-[10px]",
                          priorityColors[reminder.priority]
                        )}
                      >
                        {reminder.priority}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Events */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Events</CardTitle>
                <Badge variant="secondary" className="text-[10px]">
                  {events.length}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-start gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-success/10">
                      <Users className="h-4 w-4 text-success" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {event.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {event.time}
                        </span>
                      </div>
                      {event.location && (
                        <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {event.location}
                        </div>
                      )}
                      {event.description && (
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                          {event.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
