"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import {
  Bell,
  Camera,
  CheckCircle2,
  Github,
  Link2,
  Lock,
  Palette,
  Shield,
  Trash2,
  User,
} from "lucide-react";

import {
  SettingsDangerZone,
  SettingsForm,
  SettingsLayout,
  SettingsRow,
  ThemeSelector,
  useSettingsDraft,
} from "@/components/settings";
import type { SettingsSectionDefinition } from "@/components/settings";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";

type SettingsSection =
  | "profile"
  | "password"
  | "notifications"
  | "privacy"
  | "appearance"
  | "connected-accounts"
  | "delete-account";

const sections: readonly SettingsSectionDefinition[] = [
  {
    id: "profile",
    label: "Profile Settings",
    title: "Profile information",
    description: "Update your personal information and how others see you.",
    icon: User,
  },
  {
    id: "password",
    label: "Password",
    title: "Password",
    description: "Update your password to keep your account secure.",
    icon: Lock,
  },
  {
    id: "notifications",
    label: "Notifications",
    title: "Notifications",
    description: "Choose which account updates you want to receive.",
    icon: Bell,
  },
  {
    id: "privacy",
    label: "Privacy",
    title: "Privacy",
    description: "Control your visibility and data sharing preferences.",
    icon: Shield,
  },
  {
    id: "appearance",
    label: "Appearance",
    title: "Appearance",
    description: "Choose how Atlas looks and how the interface is displayed.",
    icon: Palette,
  },
  {
    id: "connected-accounts",
    label: "Connected Accounts",
    title: "Connected accounts",
    description: "Manage linked third-party accounts and services.",
    icon: Link2,
  },
  {
    id: "delete-account",
    label: "Delete Account",
    title: "Delete account",
    description: "Permanently remove your account and its associated data.",
    icon: Trash2,
    destructive: true,
  },
];

const initialProfile = {
  firstName: "Sarah",
  lastName: "Chen",
  email: "sarah.chen@email.com",
  phone: "+1 (415) 555-0142",
  headline: "Senior Full Stack Engineer",
  location: "San Francisco, CA",
};

const initialPassword = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const initialNotifications = {
  email: true,
  interviewReminders: true,
  assessmentResults: true,
  applicationUpdates: true,
  weeklyDigest: false,
  marketingEmails: false,
};

const initialPrivacy = {
  profileVisible: true,
  showEmail: false,
  showPhone: false,
  allowMessaging: true,
  searchIndexing: false,
  dataSharing: false,
};

type ConnectedAccount = {
  connected: boolean;
  username: string | null;
};

const initialAccounts: Record<"github" | "linkedin" | "google", ConnectedAccount> =
  {
    github: { connected: true, username: "sarahchen" },
    linkedin: { connected: true, username: "sarahchen" },
    google: { connected: false, username: null },
  };

function ProfileSection() {
  const { toast } = useToast();
  const { values: profile, setValues: setProfile, save, cancel } =
    useSettingsDraft(initialProfile);

  const updateProfile = (
    key: keyof typeof initialProfile,
    value: string
  ) => {
    setProfile((current) => ({ ...current, [key]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile information</CardTitle>
        <CardDescription>
          Update your personal information and how others see you.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Avatar size="lg" className="size-16 sm:size-20">
            <AvatarFallback className="text-xl sm:text-2xl">SC</AvatarFallback>
          </Avatar>
          <div className="flex flex-col items-center gap-1 sm:items-start sm:gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-11 min-w-11"
              onClick={() =>
                toast("Photo upload is not connected in this preview.")
              }
            >
              <Camera className="mr-1.5 size-3.5" />
              Change photo
            </Button>
            <p className="text-center text-xs text-muted-foreground sm:text-left">
              JPG, PNG or GIF. Max 2MB.
            </p>
          </div>
        </div>

        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Profile changes saved locally."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="candidate-first-name">First name</Label>
              <Input
                id="candidate-first-name"
                value={profile.firstName}
                onChange={(event) => updateProfile("firstName", event.target.value)}
                autoComplete="given-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="candidate-last-name">Last name</Label>
              <Input
                id="candidate-last-name"
                value={profile.lastName}
                onChange={(event) => updateProfile("lastName", event.target.value)}
                autoComplete="family-name"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="candidate-email">Email</Label>
            <Input
              id="candidate-email"
              type="email"
              value={profile.email}
              onChange={(event) => updateProfile("email", event.target.value)}
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="candidate-phone">Phone</Label>
            <Input
              id="candidate-phone"
              type="tel"
              value={profile.phone}
              onChange={(event) => updateProfile("phone", event.target.value)}
              autoComplete="tel"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="candidate-headline">Professional headline</Label>
            <Input
              id="candidate-headline"
              value={profile.headline}
              onChange={(event) => updateProfile("headline", event.target.value)}
              autoComplete="organization-title"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="candidate-location">Location</Label>
            <Input
              id="candidate-location"
              value={profile.location}
              onChange={(event) => updateProfile("location", event.target.value)}
              autoComplete="address-level2"
            />
          </div>
        </SettingsForm>
      </CardContent>
    </Card>
  );
}

function PasswordSection() {
  const { values: password, setValues: setPassword, save, cancel } =
    useSettingsDraft(initialPassword);

  const updatePassword = (
    key: keyof typeof initialPassword,
    value: string
  ) => {
    setPassword((current) => ({ ...current, [key]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Change password</CardTitle>
        <CardDescription>
          Update your password to keep your account secure. This preview does
          not send a real password change.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          saveLabel="Update password"
          feedbackMessage="Password change simulated locally."
        >
          <div className="space-y-2">
            <Label htmlFor="candidate-current-password">Current password</Label>
            <Input
              id="candidate-current-password"
              type="password"
              value={password.currentPassword}
              onChange={(event) =>
                updatePassword("currentPassword", event.target.value)
              }
              autoComplete="current-password"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="candidate-new-password">New password</Label>
              <Input
                id="candidate-new-password"
                type="password"
                value={password.newPassword}
                onChange={(event) =>
                  updatePassword("newPassword", event.target.value)
                }
                autoComplete="new-password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="candidate-confirm-password">Confirm password</Label>
              <Input
                id="candidate-confirm-password"
                type="password"
                value={password.confirmPassword}
                onChange={(event) =>
                  updatePassword("confirmPassword", event.target.value)
                }
                autoComplete="new-password"
              />
            </div>
          </div>
        </SettingsForm>
      </CardContent>
    </Card>
  );
}

function NotificationsSection() {
  const { values: notifications, setValues: setNotifications, save, cancel } =
    useSettingsDraft(initialNotifications);

  const items = [
    {
      key: "email" as const,
      label: "Email notifications",
      description: "Receive email updates about your account activity.",
    },
    {
      key: "interviewReminders" as const,
      label: "Interview reminders",
      description: "Get reminded before upcoming interviews.",
    },
    {
      key: "assessmentResults" as const,
      label: "Assessment results",
      description: "Receive notifications when assessments are graded.",
    },
    {
      key: "applicationUpdates" as const,
      label: "Application updates",
      description: "Get notified when your application status changes.",
    },
    {
      key: "weeklyDigest" as const,
      label: "Weekly digest",
      description: "Get a weekly summary of your job search activity.",
    },
    {
      key: "marketingEmails" as const,
      label: "Marketing emails",
      description: "Receive tips, product updates, and career advice.",
    },
  ];

  const toggle = (key: keyof typeof initialNotifications) => {
    setNotifications((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification preferences</CardTitle>
        <CardDescription>
          Configure how and when you receive notifications.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Notification preferences saved locally."
        >
          {items.map((item) => (
            <SettingsRow
              key={item.key}
              label={item.label}
              description={item.description}
            >
              <Switch
                checked={notifications[item.key]}
                onCheckedChange={() => toggle(item.key)}
                aria-label={item.label}
              />
            </SettingsRow>
          ))}
        </SettingsForm>
      </CardContent>
    </Card>
  );
}

function PrivacySection() {
  const { values: privacy, setValues: setPrivacy, save, cancel } =
    useSettingsDraft(initialPrivacy);

  const items = [
    {
      key: "profileVisible" as const,
      label: "Public profile",
      description: "Allow recruiters and companies to find your profile.",
    },
    {
      key: "showEmail" as const,
      label: "Show email address",
      description: "Display your email on your public profile.",
    },
    {
      key: "showPhone" as const,
      label: "Show phone number",
      description: "Display your phone number on your public profile.",
    },
    {
      key: "allowMessaging" as const,
      label: "Allow messaging",
      description: "Let recruiters and companies send you messages.",
    },
    {
      key: "searchIndexing" as const,
      label: "Search engine indexing",
      description: "Allow search engines to index your public profile.",
    },
    {
      key: "dataSharing" as const,
      label: "Analytics data sharing",
      description: "Help improve Atlas by sharing anonymous usage data.",
    },
  ];

  const toggle = (key: keyof typeof initialPrivacy) => {
    setPrivacy((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Privacy controls</CardTitle>
        <CardDescription>
          Control your visibility and data sharing preferences.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Privacy preferences saved locally."
        >
          {items.map((item) => (
            <SettingsRow
              key={item.key}
              label={item.label}
              description={item.description}
            >
              <Switch
                checked={privacy[item.key]}
                onCheckedChange={() => toggle(item.key)}
                aria-label={item.label}
              />
            </SettingsRow>
          ))}
        </SettingsForm>
      </CardContent>
    </Card>
  );
}

function AppearanceSection() {
  const { values: display, setValues: setDisplay, save, cancel } =
    useSettingsDraft({ compactMode: false });

  return (
    <SettingsForm
      onSave={save}
      onCancel={cancel}
      feedbackMessage="Appearance preferences saved locally."
    >
      <ThemeSelector
        compactMode={display.compactMode}
        onCompactModeChange={(compactMode) =>
          setDisplay((current) => ({ ...current, compactMode }))
        }
      />
    </SettingsForm>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function ConnectedAccountsSection() {
  const { values: accounts, setValues: setAccounts, save, cancel } =
    useSettingsDraft(initialAccounts);

  const providers: {
    key: keyof typeof initialAccounts;
    name: string;
    icon: ComponentType<{ className?: string }>;
    description: string;
  }[] = [
    {
      key: "github",
      name: "GitHub",
      icon: Github,
      description: "Connect your GitHub to showcase your code contributions.",
    },
    {
      key: "linkedin",
      name: "LinkedIn",
      icon: LinkedinIcon,
      description: "Link your LinkedIn profile for verification.",
    },
    {
      key: "google",
      name: "Google",
      icon: GoogleIcon,
      description: "Sign in with Google for easier access.",
    },
  ];

  const toggleConnection = (key: keyof typeof initialAccounts) => {
    setAccounts((current) => ({
      ...current,
      [key]: {
        connected: !current[key].connected,
        username: current[key].connected ? null : "user",
      },
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Connected accounts</CardTitle>
        <CardDescription>
          Manage your linked third-party accounts and services.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Connected account preferences saved locally."
        >
          {providers.map((provider) => {
            const account = accounts[provider.key]
            const Icon = provider.icon

            return (
              <div
                key={provider.key}
                className="flex min-w-0 flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground/5">
                    <Icon className="size-4 text-foreground" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {provider.name}
                      </p>
                      {account.connected ? (
                        <Badge variant="secondary">
                          <CheckCircle2 className="size-3" />
                          Connected
                        </Badge>
                      ) : null}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {account.connected
                        ? `Connected as ${account.username}`
                        : provider.description}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant={account.connected ? "outline" : "default"}
                  size="sm"
                  onClick={() => toggleConnection(provider.key)}
                  className="min-h-11 w-full sm:w-auto"
                >
                  {account.connected ? "Disconnect" : "Connect"}
                </Button>
              </div>
            )
          })}
        </SettingsForm>
      </CardContent>
    </Card>
  );
}

function DeleteAccountSection() {
  return (
    <SettingsDangerZone
      title="Delete account"
      description="Permanently delete your account and all associated data. This action cannot be undone."
      warningTitle="Warning: This is irreversible"
      warningDescription="Deleting your account would remove your profile information, applications, interview history, and assessment results. This preview does not delete data."
      actionLabel="Delete account"
      confirmationText="DELETE"
      toastMessage="Account deletion simulated locally."
      icon={Trash2}
    />
  );
}

function renderSection(section: SettingsSection) {
  switch (section) {
    case "profile":
      return <ProfileSection />;
    case "password":
      return <PasswordSection />;
    case "notifications":
      return <NotificationsSection />;
    case "privacy":
      return <PrivacySection />;
    case "appearance":
      return <AppearanceSection />;
    case "connected-accounts":
      return <ConnectedAccountsSection />;
    case "delete-account":
      return <DeleteAccountSection />;
  }
}

export default function CandidateSettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("profile");

  return (
    <SettingsLayout
      description="Manage your account preferences and configuration."
      sections={sections}
      activeSection={activeSection}
      onSectionChange={(section) =>
        setActiveSection(section as SettingsSection)
      }
    >
      {renderSection(activeSection)}
    </SettingsLayout>
  );
}
