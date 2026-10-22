"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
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
import { ADMIN_USER_PROFILE, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type EditableProfile = {
  name: string;
  email: string;
  phone: string;
  location: string;
  timezone: string;
  bio: string;
};

const initialProfile: EditableProfile = {
  name: ADMIN_USER_PROFILE.name,
  email: ADMIN_USER_PROFILE.email,
  phone: ADMIN_USER_PROFILE.phone,
  location: ADMIN_USER_PROFILE.location,
  timezone: ADMIN_USER_PROFILE.timezone,
  bio: ADMIN_USER_PROFILE.bio,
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
  const hasValue = value.trim().length > 0;

  return (
    <div className="flex items-start gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="min-w-0 space-y-0.5">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p
          className={cn(
            "break-words text-sm font-medium",
            hasValue ? "text-foreground" : "italic text-muted-foreground"
          )}
        >
          {hasValue && href ? (
            <a href={href} className="hover:underline">
              {value}
            </a>
          ) : (
            value.trim() || "Not provided"
          )}
        </p>
      </div>
    </div>
  );
}

export default function AdminProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const {
    values: profile,
    setValues: setProfile,
    save,
    cancel,
  } = useSettingsDraft(initialProfile);

  const initials = getInitials(profile.name) || ADMIN_USER_PROFILE.initials;
  const avatarSrc = ADMIN_USER_PROFILE.avatar.trim() || undefined;
  const timezoneLabel =
    timezoneOptions.find((option) => option.value === profile.timezone)
      ?.label ?? profile.timezone;
  const phone = profile.phone.trim();
  const location = profile.location.trim();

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
        description="Manage your personal information and contact details for your administrator account."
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
                <Badge variant="secondary">Platform Admin</Badge>
              </div>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Administrator account
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground sm:gap-x-4 sm:text-sm">
                <span className="flex items-center gap-1">
                  <Mail className="size-3 sm:size-3.5" />
                  {profile.email}
                </span>
                {phone ? (
                  <span className="flex items-center gap-1">
                    <Phone className="size-3 sm:size-3.5" />
                    {phone}
                  </span>
                ) : null}
                {location ? (
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3 sm:size-3.5" />
                    {location}
                  </span>
                ) : null}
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
                  Update the details associated with your administrator account.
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
                      <Label htmlFor="admin-profile-name">Full name</Label>
                      <Input
                        id="admin-profile-name"
                        value={profile.name}
                        onChange={(event) =>
                          updateProfile("name", event.target.value)
                        }
                        autoComplete="name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-profile-email">Email</Label>
                      <Input
                        id="admin-profile-email"
                        type="email"
                        value={profile.email}
                        onChange={(event) =>
                          updateProfile("email", event.target.value)
                        }
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="admin-profile-phone">Phone</Label>
                      <Input
                        id="admin-profile-phone"
                        type="tel"
                        value={profile.phone}
                        onChange={(event) =>
                          updateProfile("phone", event.target.value)
                        }
                        autoComplete="tel"
                        placeholder="Add a phone number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-profile-location">Location</Label>
                      <Input
                        id="admin-profile-location"
                        value={profile.location}
                        onChange={(event) =>
                          updateProfile("location", event.target.value)
                        }
                        autoComplete="address-level2"
                        placeholder="Add a location"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 sm:max-w-sm">
                    <Label htmlFor="admin-profile-timezone">Timezone</Label>
                    <Select
                      id="admin-profile-timezone"
                      value={profile.timezone}
                      onChange={(event) =>
                        updateProfile("timezone", event.target.value)
                      }
                    >
                      <option value="">Not set</option>
                      {timezoneOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="admin-profile-bio">About</Label>
                    <Textarea
                      id="admin-profile-bio"
                      value={profile.bio}
                      onChange={(event) =>
                        updateProfile("bio", event.target.value)
                      }
                      rows={4}
                      placeholder="Add a short note about your role and responsibilities"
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
                  Your contact details and personal account information.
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
                  <p
                    className={cn(
                      "text-sm leading-relaxed",
                      profile.bio.trim()
                        ? "text-muted-foreground"
                        : "italic text-muted-foreground"
                    )}
                  >
                    {profile.bio.trim() || "No bio added yet."}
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
                Your personal administrator account details.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <DetailItem
                icon={ShieldCheck}
                label="Role"
                value="Platform Admin"
              />
              <DetailItem
                icon={UserRound}
                label="Account type"
                value="Administrator"
              />
              <DetailItem
                icon={Mail}
                label="Email"
                value={profile.email}
              />
              <DetailItem
                icon={CalendarDays}
                label="Workspace"
                value="Atlas Admin"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account settings</CardTitle>
              <CardDescription>
                Notifications, appearance, and security for your account.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Update your sign-in, notification, and appearance preferences
                from the Settings page.
              </p>
              <Link
                href={ROUTES.adminSettings}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "min-h-11 w-full"
                )}
              >
                Open Settings
                <ArrowUpRight className="ml-1.5 size-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
