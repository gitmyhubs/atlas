"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Clock,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { SettingsForm, useSettingsDraft } from "@/components/settings";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/ui/page-header";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { COMPANY_USER_PROFILE, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type EditableProfile = {
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  department: string;
  location: string;
  timezone: string;
  bio: string;
};

const initialProfile: EditableProfile = {
  name: COMPANY_USER_PROFILE.name,
  email: COMPANY_USER_PROFILE.email,
  phone: COMPANY_USER_PROFILE.phone,
  jobTitle: COMPANY_USER_PROFILE.jobTitle,
  department: COMPANY_USER_PROFILE.department,
  location: COMPANY_USER_PROFILE.location,
  timezone: COMPANY_USER_PROFILE.timezone,
  bio: COMPANY_USER_PROFILE.bio,
};

const timezoneOptions = [
  { value: "pacific", label: "Pacific Time (US & Canada)" },
  { value: "mountain", label: "Mountain Time (US & Canada)" },
  { value: "central", label: "Central Time (US & Canada)" },
  { value: "eastern", label: "Eastern Time (US & Canada)" },
  { value: "utc", label: "UTC" },
];

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function DetailItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="min-w-0 space-y-0.5">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="break-words text-sm font-medium text-foreground">
          {href ? (
            <a href={href} className="hover:underline">
              {value}
            </a>
          ) : (
            value
          )}
        </p>
      </div>
    </div>
  );
}

export default function CompanyUserProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const {
    values: profile,
    setValues: setProfile,
    save,
    cancel,
  } = useSettingsDraft(initialProfile);

  const initials =
    getInitials(profile.name) || COMPANY_USER_PROFILE.initials;
  const avatarSrc = COMPANY_USER_PROFILE.avatar.trim() || undefined;
  const timezoneLabel =
    timezoneOptions.find((option) => option.value === profile.timezone)
      ?.label ?? profile.timezone;

  const updateProfile = (key: keyof EditableProfile, value: string) => {
    setProfile((current) => ({ ...current, [key]: value }));
  };

  const handleCancel = () => {
    cancel();
    setIsEditing(false);
  };

  const handleSave = () => {
    save();
    setIsEditing(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="My Profile"
        description="Manage your personal information and contact details for this company workspace."
        action={
          isEditing ? undefined : (
            <Button onClick={() => setIsEditing(true)}>
              <Pencil className="mr-1.5 size-3.5" />
              Edit Profile
            </Button>
          )
        }
      />

      <Card>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar size="lg" className="size-16 sm:size-20">
              {avatarSrc ? <AvatarImage src={avatarSrc} alt="" /> : null}
              <AvatarFallback className="text-xl sm:text-2xl">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {profile.name}
                </h2>
                <Badge variant="secondary">Company</Badge>
              </div>
              <p className="text-xs text-muted-foreground sm:text-sm">
                {profile.jobTitle} · {profile.department}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground sm:gap-x-4 sm:text-sm">
                <span className="flex items-center gap-1">
                  <Building2 className="size-3 sm:size-3.5" />
                  {COMPANY_USER_PROFILE.company}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="size-3 sm:size-3.5" />
                  {profile.email}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="size-3 sm:size-3.5" />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {isEditing ? (
            <Card>
              <CardHeader>
                <CardTitle>Personal information</CardTitle>
                <CardDescription>
                  Update the details your company teammates see on your profile.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SettingsForm
                  onSave={handleSave}
                  onCancel={handleCancel}
                  feedbackMessage="Profile changes saved locally."
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="company-user-name">Full name</Label>
                      <Input
                        id="company-user-name"
                        value={profile.name}
                        onChange={(event) =>
                          updateProfile("name", event.target.value)
                        }
                        autoComplete="name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company-user-job-title">Job title</Label>
                      <Input
                        id="company-user-job-title"
                        value={profile.jobTitle}
                        onChange={(event) =>
                          updateProfile("jobTitle", event.target.value)
                        }
                        autoComplete="organization-title"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="company-user-email">Email</Label>
                      <Input
                        id="company-user-email"
                        type="email"
                        value={profile.email}
                        onChange={(event) =>
                          updateProfile("email", event.target.value)
                        }
                        autoComplete="email"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company-user-phone">Phone</Label>
                      <Input
                        id="company-user-phone"
                        type="tel"
                        value={profile.phone}
                        onChange={(event) =>
                          updateProfile("phone", event.target.value)
                        }
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="company-user-department">
                        Department
                      </Label>
                      <Input
                        id="company-user-department"
                        value={profile.department}
                        onChange={(event) =>
                          updateProfile("department", event.target.value)
                        }
                        autoComplete="organization"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company-user-location">Location</Label>
                      <Input
                        id="company-user-location"
                        value={profile.location}
                        onChange={(event) =>
                          updateProfile("location", event.target.value)
                        }
                        autoComplete="address-level2"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 sm:max-w-sm">
                    <Label htmlFor="company-user-timezone">Timezone</Label>
                    <Select
                      id="company-user-timezone"
                      value={profile.timezone}
                      onChange={(event) =>
                        updateProfile("timezone", event.target.value)
                      }
                    >
                      {timezoneOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company-user-bio">About</Label>
                    <Textarea
                      id="company-user-bio"
                      value={profile.bio}
                      onChange={(event) =>
                        updateProfile("bio", event.target.value)
                      }
                      rows={4}
                    />
                  </div>
                </SettingsForm>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Personal information</CardTitle>
                <CardDescription>
                  Your contact details and role in the company workspace.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <DetailItem
                    icon={Mail}
                    label="Email"
                    value={profile.email}
                    href={`mailto:${profile.email}`}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Phone"
                    value={profile.phone}
                    href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                  />
                  <DetailItem
                    icon={UserRound}
                    label="Job title"
                    value={profile.jobTitle}
                  />
                  <DetailItem
                    icon={Building2}
                    label="Department"
                    value={profile.department}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Location"
                    value={profile.location}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Timezone"
                    value={timezoneLabel}
                  />
                </div>

                <div className="space-y-2 border-t border-border pt-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    About
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {profile.bio}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <CardDescription>
                Your membership in this company workspace.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <DetailItem
                icon={ShieldCheck}
                label="Role"
                value="Company"
              />
              <DetailItem
                icon={Building2}
                label="Company"
                value={COMPANY_USER_PROFILE.company}
              />
              <DetailItem
                icon={UserRound}
                label="Department"
                value={profile.department}
              />
              <DetailItem
                icon={CalendarDays}
                label="Member since"
                value={COMPANY_USER_PROFILE.memberSince}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Company profile</CardTitle>
              <CardDescription>
                Organization-wide details live on a separate page.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Update your company&apos;s public information, values, offices,
                and hiring preferences from the Company Profile page.
              </p>
              <Link
                href={ROUTES.companyProfile}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "min-h-11 w-full"
                )}
              >
                Open Company Profile
                <ArrowUpRight className="ml-1.5 size-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
