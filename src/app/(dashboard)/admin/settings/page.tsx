"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  Globe,
  Lock,
  Palette,
  ShieldCheck,
  Wrench,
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
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";

type SettingsSection =
  | "platform"
  | "security"
  | "notifications"
  | "appearance"
  | "danger";

const sections: readonly SettingsSectionDefinition[] = [
  {
    id: "platform",
    label: "Platform",
    title: "Platform settings",
    description: "Configure global platform behavior and public configuration.",
    icon: Globe,
  },
  {
    id: "security",
    label: "Security",
    title: "Security policies",
    description: "Set platform-wide security and authentication policies.",
    icon: Lock,
  },
  {
    id: "notifications",
    label: "System Notifications",
    title: "System notifications",
    description: "Choose which platform events require your attention.",
    icon: Bell,
  },
  {
    id: "appearance",
    label: "Appearance",
    title: "Appearance",
    description: "Choose how Atlas looks and how the interface is displayed.",
    icon: Palette,
  },
  {
    id: "danger",
    label: "Danger Zone",
    title: "Danger zone",
    description: "Review irreversible platform actions and data resets.",
    icon: AlertTriangle,
    destructive: true,
  },
];

const initialPlatform = {
  name: "Atlas",
  supportEmail: "support@atlas.dev",
  language: "en-US",
  timezone: "central",
  publicSignup: true,
  maintenanceMode: false,
};

const initialSecurity = {
  enforceMfa: true,
  strongPasswords: true,
  sessionTimeout: false,
  ipAllowlist: false,
  oauthSignIn: true,
};

const initialNotifications = {
  securityAlerts: true,
  systemAlerts: true,
  newSignups: true,
  subscriptionEvents: true,
  weeklyDigest: false,
  marketingEmails: false,
};

function PlatformSection() {
  const { values: platform, setValues: setPlatform, save, cancel } =
    useSettingsDraft(initialPlatform);

  const updatePlatform = (
    key: keyof typeof initialPlatform,
    value: string | boolean
  ) => {
    setPlatform((current) => ({ ...current, [key]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Platform configuration</CardTitle>
        <CardDescription>
          Configure global platform behavior and public configuration.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Platform settings saved locally."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="platform-name">Platform name</Label>
              <Input
                id="platform-name"
                value={platform.name}
                onChange={(event) => updatePlatform("name", event.target.value)}
                autoComplete="organization"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="platform-support-email">Support email</Label>
              <Input
                id="platform-support-email"
                type="email"
                value={platform.supportEmail}
                onChange={(event) =>
                  updatePlatform("supportEmail", event.target.value)
                }
                autoComplete="email"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="platform-language">Default language</Label>
              <Select
                id="platform-language"
                value={platform.language}
                onChange={(event) =>
                  updatePlatform("language", event.target.value)
                }
              >
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="es-ES">Español</option>
                <option value="fr-FR">Français</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="platform-timezone">Default timezone</Label>
              <Select
                id="platform-timezone"
                value={platform.timezone}
                onChange={(event) =>
                  updatePlatform("timezone", event.target.value)
                }
              >
                <option value="pacific">Pacific Time (US & Canada)</option>
                <option value="mountain">Mountain Time (US & Canada)</option>
                <option value="central">Central Time (US & Canada)</option>
                <option value="eastern">Eastern Time (US & Canada)</option>
                <option value="utc">UTC</option>
              </Select>
            </div>
          </div>

          <div className="space-y-4 border-t border-border pt-4">
            <SettingsRow
              label="Allow public signups"
              description="New companies and candidates can create accounts."
            >
              <Switch
                checked={platform.publicSignup}
                onCheckedChange={(checked) =>
                  updatePlatform("publicSignup", checked)
                }
                aria-label="Allow public signups"
              />
            </SettingsRow>
            <SettingsRow
              label="Maintenance mode"
              description="Temporarily restrict access to authenticated users only."
            >
              <Switch
                checked={platform.maintenanceMode}
                onCheckedChange={(checked) =>
                  updatePlatform("maintenanceMode", checked)
                }
                aria-label="Maintenance mode"
              />
            </SettingsRow>
          </div>
        </SettingsForm>
      </CardContent>
    </Card>
  );
}

function SecuritySection() {
  const { toast } = useToast();
  const { values: security, setValues: setSecurity, save, cancel } =
    useSettingsDraft(initialSecurity);

  const items = [
    {
      key: "enforceMfa" as const,
      label: "Enforce multi-factor authentication",
      description: "Require MFA for all users across the platform.",
    },
    {
      key: "strongPasswords" as const,
      label: "Enforce strong password policy",
      description: "Require 12+ characters with mixed case and symbols.",
    },
    {
      key: "sessionTimeout" as const,
      label: "Global session timeout",
      description: "Sign users out after 30 minutes of inactivity.",
    },
    {
      key: "ipAllowlist" as const,
      label: "Admin IP allowlist",
      description: "Restrict admin access to approved IP addresses.",
    },
    {
      key: "oauthSignIn" as const,
      label: "Allow OAuth sign-in",
      description: "Let users sign in with Google and GitHub.",
    },
  ];

  const toggle = (key: keyof typeof initialSecurity) => {
    setSecurity((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Security policies</CardTitle>
        <CardDescription>
          Set platform-wide security and authentication policies.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Security policies saved locally."
        >
          {items.map((item) => (
            <SettingsRow
              key={item.key}
              label={item.label}
              description={item.description}
            >
              <Switch
                checked={security[item.key]}
                onCheckedChange={() => toggle(item.key)}
                aria-label={item.label}
              />
            </SettingsRow>
          ))}

          <div className="rounded-lg border border-border p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <ShieldCheck className="size-5 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">
                  Security posture
                </p>
                <p className="text-xs text-muted-foreground">
                  All configured policies are currently active and enforced in
                  this preview.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => toast("Security report is not connected in this preview.")}
                className="min-h-11 w-full sm:w-auto"
              >
                View report
              </Button>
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
      key: "securityAlerts" as const,
      label: "Security alerts",
      description: "Immediate alerts for suspicious activity and failed logins.",
    },
    {
      key: "systemAlerts" as const,
      label: "System alerts",
      description: "Notify admins about outages, errors, and degraded services.",
    },
    {
      key: "newSignups" as const,
      label: "New account signups",
      description: "Get notified when new companies register.",
    },
    {
      key: "subscriptionEvents" as const,
      label: "Subscription events",
      description: "Receive updates on plan changes and failed payments.",
    },
    {
      key: "weeklyDigest" as const,
      label: "Weekly digest",
      description: "Get a weekly summary of platform metrics and activity.",
    },
    {
      key: "marketingEmails" as const,
      label: "Platform announcements",
      description: "Receive updates about new Atlas features and releases.",
    },
  ];

  const toggle = (key: keyof typeof initialNotifications) => {
    setNotifications((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>System notification preferences</CardTitle>
        <CardDescription>
          Choose which platform events require your attention.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="System notification preferences saved locally."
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

function DangerSection() {
  return (
    <SettingsDangerZone
      title="Reset platform data"
      description="Reset or wipe platform data. These actions cannot be undone."
      warningTitle="Warning: This is irreversible"
      warningDescription="Resetting platform data would remove companies, candidates, jobs, and assessment records across the platform. This preview does not reset data."
      actionLabel="Reset platform data"
      confirmationText="RESET"
      toastMessage="Platform reset simulated locally."
      icon={Wrench}
    />
  );
}

function renderSection(section: SettingsSection) {
  switch (section) {
    case "platform":
      return <PlatformSection />;
    case "security":
      return <SecuritySection />;
    case "notifications":
      return <NotificationsSection />;
    case "appearance":
      return <AppearanceSection />;
    case "danger":
      return <DangerSection />;
  }
}

export default function AdminSettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("platform");

  return (
    <SettingsLayout
      description="Manage platform configuration, security, and global preferences."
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
