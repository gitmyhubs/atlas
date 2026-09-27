"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Globe,
  Laptop,
  Lock,
  Monitor,
  Palette,
  ShieldCheck,
  Smartphone,
  User,
} from "lucide-react";

import {
  SettingsForm,
  SettingsLayout,
  SettingsRow,
  ThemeSelector,
  useSettingsDraft,
} from "@/components/settings";
import type { SettingsSectionDefinition } from "@/components/settings";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type SettingsSection =
  | "platform"
  | "account"
  | "notifications"
  | "appearance"
  | "security";

const sections: readonly SettingsSectionDefinition[] = [
  {
    id: "platform",
    label: "Platform",
    title: "Platform",
    description:
      "Basic configuration applied across the Atlas platform.",
    icon: Globe,
  },
  {
    id: "account",
    label: "Account",
    title: "Admin account",
    description:
      "How you appear in Atlas and how the admin workspace behaves for you.",
    icon: User,
  },
  {
    id: "notifications",
    label: "Notifications",
    title: "Notifications",
    description:
      "Choose which administrative events reach you and how you are notified.",
    icon: Bell,
  },
  {
    id: "appearance",
    label: "Appearance",
    title: "Appearance",
    description:
      "Choose how Atlas looks and how the interface is displayed.",
    icon: Palette,
  },
  {
    id: "security",
    label: "Security",
    title: "Security",
    description:
      "Sign-in protection, active sessions, and login preferences for your admin account.",
    icon: Lock,
  },
];

const initialPlatform = {
  name: "Atlas",
  language: "en-US",
  timezone: "central",
};

const initialAccount = {
  displayName: "Admin User",
  email: "admin@atlas.dev",
  dateFormat: "mmm-d-yyyy",
  guidedTips: true,
  confirmSensitiveActions: true,
  rememberLastSection: false,
};

const initialNotifications = {
  email: true,
  inApp: true,
  systemNotifications: true,
  securityAlerts: true,
  platformAlerts: true,
  administrativeNotifications: true,
};

const initialLoginPreferences = {
  newSignInAlerts: true,
  keepMeSignedIn: false,
  stepUpVerification: true,
  sessionTimeout: "30",
};

const initialSessions = [
  {
    id: "session-1",
    device: "MacBook Pro",
    detail: "Chrome 141 · macOS",
    location: "Austin, TX",
    lastActive: "now",
    current: true,
    icon: Laptop,
  },
  {
    id: "session-2",
    device: "iPhone 17 Pro",
    detail: "Atlas iOS app",
    location: "Austin, TX",
    lastActive: "3 hours ago",
    current: false,
    icon: Smartphone,
  },
  {
    id: "session-3",
    device: "Windows Desktop",
    detail: "Edge 140 · Windows 11",
    location: "Remote session",
    lastActive: "2 days ago",
    current: false,
    icon: Monitor,
  },
] as const;

type PendingRevoke =
  | { kind: "session"; id: string; device: string }
  | { kind: "all" };

function PlatformSection() {
  const { values: platform, setValues: setPlatform, save, cancel } =
    useSettingsDraft(initialPlatform);

  return (
    <SettingsForm
      onSave={save}
      onCancel={cancel}
      saveLabel="Save platform settings"
      feedbackMessage="Platform settings saved locally."
    >
      <Card>
        <CardHeader>
          <CardTitle>Platform details</CardTitle>
          <CardDescription>
            Defaults used across every workspace on the platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="platform-name">Platform name</Label>
              <Input
                id="platform-name"
                value={platform.name}
                onChange={(event) =>
                  setPlatform((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                autoComplete="organization"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="platform-language">Default language</Label>
              <Select
                id="platform-language"
                value={platform.language}
                onChange={(event) =>
                  setPlatform((current) => ({
                    ...current,
                    language: event.target.value,
                  }))
                }
              >
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="es-ES">Español</option>
                <option value="fr-FR">Français</option>
                <option value="de-DE">Deutsch</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="platform-timezone">Default timezone</Label>
              <Select
                id="platform-timezone"
                value={platform.timezone}
                onChange={(event) =>
                  setPlatform((current) => ({
                    ...current,
                    timezone: event.target.value,
                  }))
                }
              >
                <option value="pacific">Pacific Time (US &amp; Canada)</option>
                <option value="mountain">Mountain Time (US &amp; Canada)</option>
                <option value="central">Central Time (US &amp; Canada)</option>
                <option value="eastern">Eastern Time (US &amp; Canada)</option>
                <option value="utc">UTC</option>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </SettingsForm>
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

function AccountSection() {
  const { values: account, setValues: setAccount, save, cancel } =
    useSettingsDraft(initialAccount);

  const preferences = [
    {
      key: "guidedTips" as const,
      label: "Show guided tips",
      description: "Surface short tips on admin pages as you use them.",
    },
    {
      key: "confirmSensitiveActions" as const,
      label: "Confirm sensitive actions",
      description:
        "Ask for confirmation before sensitive operations instead of running them immediately.",
    },
    {
      key: "rememberLastSection" as const,
      label: "Remember last section",
      description: "Open Settings on the section you used most recently.",
    },
  ];

  return (
    <SettingsForm
      className="space-y-4 sm:space-y-6"
      onSave={save}
      onCancel={cancel}
      saveLabel="Save account settings"
      feedbackMessage="Account settings saved locally."
    >
      <Card>
        <CardHeader>
          <CardTitle>Admin identity</CardTitle>
          <CardDescription>
            The name and email address used for your administrator account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="admin-display-name">Display name</Label>
              <Input
                id="admin-display-name"
                value={account.displayName}
                onChange={(event) =>
                  setAccount((current) => ({
                    ...current,
                    displayName: event.target.value,
                  }))
                }
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email address</Label>
              <Input
                id="admin-email"
                type="email"
                value={account.email}
                onChange={(event) =>
                  setAccount((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                autoComplete="email"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account preferences</CardTitle>
          <CardDescription>
            Personalise how dates, guidance, and confirmations behave for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {preferences.map((preference) => (
            <SettingsRow
              key={preference.key}
              label={preference.label}
              description={preference.description}
            >
              <Switch
                checked={account[preference.key]}
                onCheckedChange={(checked) =>
                  setAccount((current) => ({
                    ...current,
                    [preference.key]: checked,
                  }))
                }
                aria-label={preference.label}
              />
            </SettingsRow>
          ))}

          <div className="space-y-2 sm:max-w-xs">
            <Label htmlFor="admin-date-format">Date format</Label>
            <Select
              id="admin-date-format"
              value={account.dateFormat}
              onChange={(event) =>
                setAccount((current) => ({
                  ...current,
                  dateFormat: event.target.value,
                }))
              }
            >
              <option value="mmm-d-yyyy">Mar 4, 2026</option>
              <option value="d-mmm-yyyy">4 Mar 2026</option>
              <option value="yyyy-mm-dd">2026-03-04</option>
              <option value="dd-mm-yyyy">04-03-2026</option>
            </Select>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Dates shown across the admin workspace use this format.
            </p>
          </div>
        </CardContent>
      </Card>
    </SettingsForm>
  );
}

function NotificationsSection() {
  const { values: notifications, setValues: setNotifications, save, cancel } =
    useSettingsDraft(initialNotifications);

  const channels = [
    {
      key: "email" as const,
      label: "Email notifications",
      description: "Send administrative alerts to your admin email address.",
    },
    {
      key: "inApp" as const,
      label: "In-app and browser notifications",
      description:
        "Show alerts inside Atlas while you are signed in to the admin workspace.",
    },
  ];

  const events = [
    {
      key: "systemNotifications" as const,
      label: "System notifications",
      description: "Deploys, scheduled maintenance, and background job results.",
    },
    {
      key: "securityAlerts" as const,
      label: "Security alerts",
      description: "Failed sign-ins, unrecognised devices, and permission changes.",
    },
    {
      key: "platformAlerts" as const,
      label: "Platform alerts",
      description: "Degraded services, error rate spikes, and capacity warnings.",
    },
    {
      key: "administrativeNotifications" as const,
      label: "Administrative notifications",
      description:
        "New signups, company approvals, and subscription or billing changes.",
    },
  ];

  const setChannel = (key: "email" | "inApp", checked: boolean) => {
    setNotifications((current) => ({ ...current, [key]: checked }));
  };

  const setEvent = (
    key: Exclude<keyof typeof initialNotifications, "email" | "inApp">,
    checked: boolean
  ) => {
    setNotifications((current) => ({ ...current, [key]: checked }));
  };

  const channelsDisabled = !notifications.email && !notifications.inApp;

  return (
    <SettingsForm
      className="space-y-4 sm:space-y-6"
      onSave={save}
      onCancel={cancel}
      saveLabel="Save notification settings"
      feedbackMessage="Notification preferences saved locally."
    >
      <Card>
        <CardHeader>
          <CardTitle>Delivery channels</CardTitle>
          <CardDescription>
            Choose how Atlas reaches you when administrative activity happens.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {channels.map((channel) => (
            <SettingsRow
              key={channel.key}
              label={channel.label}
              description={channel.description}
            >
              <Switch
                checked={notifications[channel.key]}
                onCheckedChange={(checked) => setChannel(channel.key, checked)}
                aria-label={channel.label}
              />
            </SettingsRow>
          ))}

          {channelsDisabled ? (
            <p className="rounded-lg border border-border bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground">
              Every delivery channel is turned off, so you will not be alerted
              about platform activity.
            </p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Administrative events</CardTitle>
          <CardDescription>
            Pick the platform events you want to be notified about.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border">
            {events.map((event, index) => (
              <label
                key={event.key}
                className={cn(
                  "flex cursor-pointer items-start gap-3 p-3 sm:items-center sm:p-4",
                  index > 0 && "border-t border-border"
                )}
              >
                <Checkbox
                  checked={notifications[event.key]}
                  onChange={(changeEvent) =>
                    setEvent(event.key, changeEvent.target.checked)
                  }
                  className="mt-0.5 sm:mt-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-foreground">
                    {event.label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                    {event.description}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>
    </SettingsForm>
  );
}

function SecuritySection() {
  const { toast } = useToast();
  const [twoFactor, setTwoFactor] = useState(true);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [twoFactorOpen, setTwoFactorOpen] = useState(false);
  const [revokedSessions, setRevokedSessions] = useState<string[]>([]);
  const [pendingRevoke, setPendingRevoke] = useState<PendingRevoke | null>(null);
  const {
    values: loginPreferences,
    setValues: setLoginPreferences,
    save: saveLoginPreferences,
    cancel: cancelLoginPreferences,
  } = useSettingsDraft(initialLoginPreferences);

  const activeSessions = initialSessions.filter(
    (session) => !revokedSessions.includes(session.id)
  );
  const otherSessionCount = activeSessions.filter(
    (session) => !session.current
  ).length;

  const handleTwoFactorChange = (checked: boolean) => {
    if (checked) {
      setTwoFactorOpen(true);
      return;
    }
    setTwoFactor(false);
    toast("Two-factor authentication turned off in this preview.");
  };

  const setLoginPreference = (
    key: "newSignInAlerts" | "keepMeSignedIn" | "stepUpVerification",
    checked: boolean
  ) => {
    setLoginPreferences((current) => ({ ...current, [key]: checked }));
  };

  const handleRevokeConfirm = () => {
    if (!pendingRevoke) return;

    if (pendingRevoke.kind === "all") {
      setRevokedSessions(
        initialSessions
          .filter((session) => !session.current)
          .map((session) => session.id)
      );
      toast("Signed out of all other sessions.", { variant: "success" });
    } else {
      setRevokedSessions((current) => [...current, pendingRevoke.id]);
      toast(`Signed out of ${pendingRevoke.device}.`, { variant: "success" });
    }

    setPendingRevoke(null);
  };

  const revokeTitle =
    pendingRevoke?.kind === "all"
      ? "Sign out other sessions"
      : "Sign out this session";

  const revokeDescription =
    pendingRevoke?.kind === "all"
      ? `This signs out ${otherSessionCount} other active ${
          otherSessionCount === 1 ? "session" : "sessions"
        }. You will stay signed in on this device.`
      : `This signs out ${
          pendingRevoke?.device ?? "this device"
        } and ends its active session.`;

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Password and security</CardTitle>
          <CardDescription>
            Protect the account you use to sign in to the admin workspace.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingsRow
            label="Password"
            description="Last updated 3 months ago. Use a password you do not reuse anywhere else."
          >
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPasswordOpen(true)}
              className="min-h-11 w-full sm:w-auto"
            >
              Update password
            </Button>
          </SettingsRow>

          <SettingsRow
            label="Two-factor authentication"
            description="Ask for a verification code from your authenticator app when signing in."
          >
            <Switch
              checked={twoFactor}
              onCheckedChange={handleTwoFactorChange}
              aria-label="Two-factor authentication"
            />
          </SettingsRow>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active sessions</CardTitle>
          <CardDescription>
            Devices currently signed in to your admin account. Sign out anything
            you do not recognise.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {activeSessions.map((session) => {
              const Icon = session.icon;
              return (
                <div
                  key={session.id}
                  className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="size-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {session.device}
                      </p>
                      {session.current ? (
                        <Badge variant="secondary">Current</Badge>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {session.detail} · {session.location}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {session.current
                        ? "Active now"
                        : `Last active ${session.lastActive}`}
                    </p>
                  </div>
                  {session.current ? null : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setPendingRevoke({
                          kind: "session",
                          id: session.id,
                          device: session.device,
                        })
                      }
                      className="min-h-11 w-full sm:w-auto"
                    >
                      Sign out
                    </Button>
                  )}
                </div>
              );
            })}
          </div>

          {otherSessionCount === 0 ? (
            <p className="rounded-lg border border-border bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground">
              You are signed in on this device only. No other active sessions
              remain.
            </p>
          ) : null}

          <div className="flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="destructive"
              onClick={() => setPendingRevoke({ kind: "all" })}
              disabled={otherSessionCount === 0}
              className="min-h-11 w-full sm:w-auto"
            >
              Sign out all other sessions
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Login preferences</CardTitle>
          <CardDescription>
            Control how Atlas keeps your admin sign-in safe and predictable.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm
            onSave={saveLoginPreferences}
            onCancel={cancelLoginPreferences}
            feedbackMessage="Login preferences saved locally."
          >
            <SettingsRow
              label="Alert me about new sign-ins"
              description="Email you when a new device or location signs in to your account."
            >
              <Switch
                checked={loginPreferences.newSignInAlerts}
                onCheckedChange={(checked) =>
                  setLoginPreference("newSignInAlerts", checked)
                }
                aria-label="Alert me about new sign-ins"
              />
            </SettingsRow>

            <SettingsRow
              label="Keep me signed in"
              description="Stay signed in on this device instead of signing in on every visit."
            >
              <Switch
                checked={loginPreferences.keepMeSignedIn}
                onCheckedChange={(checked) =>
                  setLoginPreference("keepMeSignedIn", checked)
                }
                aria-label="Keep me signed in"
              />
            </SettingsRow>

            <SettingsRow
              label="Verify sensitive actions"
              description="Re-enter your password before exporting data or changing admin access."
            >
              <Switch
                checked={loginPreferences.stepUpVerification}
                onCheckedChange={(checked) =>
                  setLoginPreference("stepUpVerification", checked)
                }
                aria-label="Verify sensitive actions"
              />
            </SettingsRow>

            <div className="space-y-2 sm:max-w-xs">
              <Label htmlFor="admin-session-timeout">
                Sign out inactive sessions
              </Label>
              <Select
                id="admin-session-timeout"
                value={loginPreferences.sessionTimeout}
                onChange={(event) =>
                  setLoginPreferences((current) => ({
                    ...current,
                    sessionTimeout: event.target.value,
                  }))
                }
              >
                <option value="15">After 15 minutes</option>
                <option value="30">After 30 minutes</option>
                <option value="60">After 1 hour</option>
                <option value="120">After 2 hours</option>
              </Select>
              <p className="text-xs leading-relaxed text-muted-foreground">
                End your sessions that have been idle for longer than the
                selected time.
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
              <ShieldCheck className="size-5 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">
                  Platform-wide security
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  Sign-in policies, access rules, and service health stay in the
                  System module.
                </p>
              </div>
              <Link
                href={`${ROUTES.admin}/system`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "min-h-11 w-full shrink-0 sm:w-auto"
                )}
              >
                Open System
              </Link>
            </div>
          </SettingsForm>
        </CardContent>
      </Card>

      <ConfirmationDialog
        open={passwordOpen}
        onOpenChange={setPasswordOpen}
        title="Update password"
        description="Password changes are not connected in this preview. No password will be changed."
        confirmLabel="Update password"
        cancelLabel="Cancel"
        onConfirm={() => {
          setPasswordOpen(false);
          toast("Password change simulated locally.");
        }}
      />

      <ConfirmationDialog
        open={twoFactorOpen}
        onOpenChange={setTwoFactorOpen}
        title="Turn on two-factor authentication"
        description="You will be asked for a code from your authenticator app the next time you sign in. Make sure your app is set up before continuing."
        confirmLabel="Turn on"
        cancelLabel="Not now"
        onConfirm={() => {
          setTwoFactorOpen(false);
          setTwoFactor(true);
          toast("Two-factor authentication turned on in this preview.", {
            variant: "success",
          });
        }}
      />

      <ConfirmationDialog
        open={pendingRevoke !== null}
        onOpenChange={(open) => {
          if (!open) setPendingRevoke(null);
        }}
        title={revokeTitle}
        description={revokeDescription}
        confirmLabel="Sign out"
        cancelLabel="Cancel"
        variant="destructive"
        onConfirm={handleRevokeConfirm}
      />
    </div>
  );
}

function renderSection(section: SettingsSection) {
  switch (section) {
    case "platform":
      return <PlatformSection />;
    case "account":
      return <AccountSection />;
    case "notifications":
      return <NotificationsSection />;
    case "appearance":
      return <AppearanceSection />;
    case "security":
      return <SecuritySection />;
  }
}

export default function AdminSettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("platform");

  return (
    <SettingsLayout
      description="Manage your administrator preferences and basic platform configuration."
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
