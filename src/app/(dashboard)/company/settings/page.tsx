"use client";

import { useState } from "react";
import {
  Bell,
  Building2,
  CalendarClock,
  Camera,
  Lock,
  Palette,
  Trash2,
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";

type SettingsSection =
  | "profile"
  | "workspace"
  | "notifications"
  | "security"
  | "appearance"
  | "delete-company";

const sections: readonly SettingsSectionDefinition[] = [
  {
    id: "profile",
    label: "Company Profile",
    title: "Company profile",
    description: "Update your company details and how it appears to candidates.",
    icon: Building2,
  },
  {
    id: "workspace",
    label: "Workspace",
    title: "Workspace",
    description: "Manage workspace identity, regional preferences, and visibility.",
    icon: CalendarClock,
  },
  {
    id: "notifications",
    label: "Notifications",
    title: "Notifications",
    description: "Choose which recruiting activity your team should receive.",
    icon: Bell,
  },
  {
    id: "security",
    label: "Security",
    title: "Security",
    description: "Set workspace security policies and account protection preferences.",
    icon: Lock,
  },
  {
    id: "appearance",
    label: "Appearance",
    title: "Appearance",
    description: "Choose how Atlas looks and how the interface is displayed.",
    icon: Palette,
  },
  {
    id: "delete-company",
    label: "Delete Workspace",
    title: "Delete workspace",
    description: "Permanently remove your company workspace and associated data.",
    icon: Trash2,
    destructive: true,
  },
];

const initialCompanyProfile = {
  name: "Nimbus Labs",
  industry: "Software",
  website: "https://nimbuslabs.io",
  size: "250-499",
  headquarters: "Austin, TX",
  description:
    "Nimbus Labs builds developer tools that help engineering teams ship faster and hire smarter.",
};

const initialWorkspace = {
  name: "Atlas Workspace",
  timezone: "central",
  currency: "USD ($)",
  publishPage: true,
};

const initialNotifications = {
  email: true,
  applicationActivity: true,
  interviewFeedback: true,
  newCandidates: true,
  weeklyDigest: false,
  marketingEmails: false,
};

const initialSecurity = {
  twoFactor: true,
  sessionTimeout: false,
  ipAllowlist: false,
  requireStrongPassword: true,
};

const initialPassword = {
  newPassword: "",
  confirmPassword: "",
};

function CompanyProfileSection() {
  const { toast } = useToast();
  const { values: profile, setValues: setProfile, save, cancel } =
    useSettingsDraft(initialCompanyProfile);

  const updateProfile = (
    key: keyof typeof initialCompanyProfile,
    value: string
  ) => {
    setProfile((current) => ({ ...current, [key]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Company information</CardTitle>
        <CardDescription>
          Update your company details and how it appears to candidates.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <div className="flex size-16 items-center justify-center rounded-xl bg-primary/10 sm:size-20">
            <Building2 className="size-8 text-primary sm:size-10" />
          </div>
          <div className="flex flex-col items-center gap-1 sm:items-start sm:gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-11 min-w-11"
              onClick={() =>
                toast("Logo upload is not connected in this preview.")
              }
            >
              <Camera className="mr-1.5 size-3.5" />
              Upload logo
            </Button>
            <p className="text-center text-xs text-muted-foreground sm:text-left">
              PNG or SVG. Recommended 512x512px.
            </p>
          </div>
        </div>

        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Company profile changes saved locally."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company-name">Company name</Label>
              <Input
                id="company-name"
                value={profile.name}
                onChange={(event) => updateProfile("name", event.target.value)}
                autoComplete="organization"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company-industry">Industry</Label>
              <Input
                id="company-industry"
                value={profile.industry}
                onChange={(event) =>
                  updateProfile("industry", event.target.value)
                }
                autoComplete="organization-title"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company-website">Website</Label>
              <Input
                id="company-website"
                type="url"
                value={profile.website}
                onChange={(event) => updateProfile("website", event.target.value)}
                autoComplete="url"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company-size">Company size</Label>
              <Select
                id="company-size"
                value={profile.size}
                onChange={(event) => updateProfile("size", event.target.value)}
              >
                <option value="1-49">1-49 employees</option>
                <option value="50-249">50-249 employees</option>
                <option value="250-499">250-499 employees</option>
                <option value="500+">500+ employees</option>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-headquarters">Headquarters</Label>
            <Input
              id="company-headquarters"
              value={profile.headquarters}
              onChange={(event) =>
                updateProfile("headquarters", event.target.value)
              }
              autoComplete="address-level2"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-description">Company description</Label>
            <Textarea
              id="company-description"
              rows={4}
              value={profile.description}
              onChange={(event) =>
                updateProfile("description", event.target.value)
              }
            />
          </div>
        </SettingsForm>
      </CardContent>
    </Card>
  );
}

function WorkspaceSection() {
  const { toast } = useToast();
  const { values: workspace, setValues: setWorkspace, save, cancel } =
    useSettingsDraft(initialWorkspace);

  const updateWorkspace = (
    key: keyof typeof initialWorkspace,
    value: string | boolean
  ) => {
    setWorkspace((current) => ({ ...current, [key]: value }));
  };

  const items = [
    {
      key: "plan" as const,
      label: "Plan",
      description: "Enterprise Plan • $499/month • Billed monthly",
      action: "Manage plan",
    },
    {
      key: "recruiters" as const,
      label: "Recruiters",
      description: "24 active recruiters in this workspace",
      action: "Manage",
    },
    {
      key: "created" as const,
      label: "Created",
      description: "March 12, 2025",
      action: "View",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Workspace settings</CardTitle>
        <CardDescription>
          Manage workspace identity, regional preferences, and visibility.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Workspace preferences saved locally."
        >
          <div className="space-y-2">
            <Label htmlFor="workspace-name">Workspace name</Label>
            <Input
              id="workspace-name"
              value={workspace.name}
              onChange={(event) => updateWorkspace("name", event.target.value)}
              autoComplete="organization"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="workspace-timezone">Timezone</Label>
              <Select
                id="workspace-timezone"
                value={workspace.timezone}
                onChange={(event) =>
                  updateWorkspace("timezone", event.target.value)
                }
              >
                <option value="pacific">Pacific Time (US & Canada)</option>
                <option value="mountain">Mountain Time (US & Canada)</option>
                <option value="central">Central Time (US & Canada)</option>
                <option value="eastern">Eastern Time (US & Canada)</option>
                <option value="utc">UTC</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="workspace-currency">Default currency</Label>
              <Select
                id="workspace-currency"
                value={workspace.currency}
                onChange={(event) =>
                  updateWorkspace("currency", event.target.value)
                }
              >
                <option value="USD ($)">USD ($)</option>
                <option value="EUR (€)">EUR (€)</option>
                <option value="GBP (£)">GBP (£)</option>
                <option value="CAD (C$)">CAD (C$)</option>
              </Select>
            </div>
          </div>

          <div className="space-y-4 border-t border-border pt-4">
            {items.map((item) => (
              <SettingsRow
                key={item.key}
                label={item.label}
                description={item.description}
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    toast(`${item.action} is not connected in this preview.`)
                  }
                  className="min-h-11 w-full sm:w-auto"
                >
                  {item.action}
                </Button>
              </SettingsRow>
            ))}
          </div>

          <SettingsRow
            label="Public workspace page"
            description="Toggle whether your company page is visible to candidates."
          >
            <Switch
              checked={workspace.publishPage}
              onCheckedChange={(checked) =>
                updateWorkspace("publishPage", checked)
              }
              aria-label="Public workspace page"
            />
          </SettingsRow>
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
      description: "Receive email updates about workspace activity.",
    },
    {
      key: "applicationActivity" as const,
      label: "Application activity",
      description: "Get notified when candidates apply to your jobs.",
    },
    {
      key: "interviewFeedback" as const,
      label: "Interview feedback",
      description: "Receive notifications when interview feedback is submitted.",
    },
    {
      key: "newCandidates" as const,
      label: "New candidate matches",
      description: "Get notified when strong candidates match your roles.",
    },
    {
      key: "weeklyDigest" as const,
      label: "Weekly digest",
      description: "Get a weekly summary of your hiring activity.",
    },
    {
      key: "marketingEmails" as const,
      label: "Marketing emails",
      description: "Receive tips, product updates, and hiring insights.",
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
          Configure how and when your recruiting team receives notifications.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SettingsForm
          onSave={save}
          onCancel={cancel}
          feedbackMessage="Workspace notification preferences saved locally."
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

function SecuritySection() {
  const { values: security, setValues: setSecurity, save, cancel } =
    useSettingsDraft(initialSecurity);
  const {
    values: password,
    setValues: setPassword,
    save: savePassword,
    cancel: cancelPassword,
  } = useSettingsDraft(initialPassword);

  const items = [
    {
      key: "twoFactor" as const,
      label: "Require two-factor authentication",
      description: "All team members must enable 2FA to access the workspace.",
    },
    {
      key: "sessionTimeout" as const,
      label: "Auto sign-out inactive sessions",
      description: "Sign team members out after 30 minutes of inactivity.",
    },
    {
      key: "ipAllowlist" as const,
      label: "IP allowlist",
      description: "Restrict workspace access to approved IP addresses.",
    },
    {
      key: "requireStrongPassword" as const,
      label: "Require strong passwords",
      description: "Enforce a minimum of 12 characters with mixed case and symbols.",
    },
  ];

  const toggle = (key: keyof typeof initialSecurity) => {
    setSecurity((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Workspace security</CardTitle>
          <CardDescription>
            Enforce security policies across your workspace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm
            onSave={save}
            onCancel={cancel}
            feedbackMessage="Workspace security preferences saved locally."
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
          </SettingsForm>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
          <CardDescription>
            Update your account password to keep your workspace secure. This
            preview does not send a real password change.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm
            onSave={savePassword}
            onCancel={cancelPassword}
            saveLabel="Update password"
            feedbackMessage="Password change simulated locally."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="company-new-password">New password</Label>
                <Input
                  id="company-new-password"
                  type="password"
                  value={password.newPassword}
                  onChange={(event) =>
                    setPassword((current) => ({
                      ...current,
                      newPassword: event.target.value,
                    }))
                  }
                  autoComplete="new-password"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company-confirm-password">
                  Confirm password
                </Label>
                <Input
                  id="company-confirm-password"
                  type="password"
                  value={password.confirmPassword}
                  onChange={(event) =>
                    setPassword((current) => ({
                      ...current,
                      confirmPassword: event.target.value,
                    }))
                  }
                  autoComplete="new-password"
                />
              </div>
            </div>
          </SettingsForm>
        </CardContent>
      </Card>
    </div>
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

function DeleteCompanySection() {
  return (
    <SettingsDangerZone
      title="Delete workspace"
      description="Permanently delete your company workspace and all associated data. This action cannot be undone."
      warningTitle="Warning: This is irreversible"
      warningDescription="Deleting your workspace would remove jobs, candidates, assessments, and interview history. This preview does not delete data."
      actionLabel="Delete workspace"
      confirmationText="DELETE"
      toastMessage="Workspace deletion simulated locally."
      icon={Trash2}
    />
  );
}

function renderSection(section: SettingsSection) {
  switch (section) {
    case "profile":
      return <CompanyProfileSection />;
    case "workspace":
      return <WorkspaceSection />;
    case "notifications":
      return <NotificationsSection />;
    case "security":
      return <SecuritySection />;
    case "appearance":
      return <AppearanceSection />;
    case "delete-company":
      return <DeleteCompanySection />;
  }
}

export default function CompanySettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("profile");

  return (
    <SettingsLayout
      description="Manage your company workspace preferences and configuration."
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
