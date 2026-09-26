"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Building2,
  Copy,
  Laptop,
  Lock,
  Monitor,
  Palette,
  ShieldCheck,
  Smartphone,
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

type SettingsSection = "workspace" | "notifications" | "appearance" | "security";

const sections: readonly SettingsSectionDefinition[] = [
  {
    id: "workspace",
    label: "Workspace",
    title: "Workspace",
    description:
      "Manage your company details, workspace identity, and regional defaults.",
    icon: Building2,
  },
  {
    id: "notifications",
    label: "Notifications",
    title: "Notifications",
    description:
      "Choose which workspace events reach you and how you are notified.",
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
      "Account protection, active sessions, and workspace security policies.",
    icon: Lock,
  },
];

const WORKSPACE_ID = "wks_8f3a2c91";

const initialCompanyDetails = {
  companyName: "TechCorp Solutions",
  companyEmail: "careers@techcorp.com",
  website: "https://www.techcorp.com",
  industry: "software",
  companySize: "501-1000",
};

const initialWorkspaceInfo = {
  workspaceName: "TechCorp Hiring",
  workspaceSlug: "techcorp",
  timezone: "central",
  language: "en-US",
};

const initialNotifications = {
  email: true,
  inApp: true,
  newApplications: true,
  newCandidates: true,
  interviewUpdates: true,
  assessmentUpdates: false,
  recruiterActivity: true,
};

const initialLoginPreferences = {
  newDeviceAlerts: true,
  keepMeSignedIn: false,
  stepUpVerification: false,
};

const initialWorkspaceSecurity = {
  requireTwoFactor: true,
  strongPasswords: true,
  ipAllowlist: false,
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
    lastActive: "2 hours ago",
    current: false,
    icon: Smartphone,
  },
  {
    id: "session-3",
    device: "Windows Desktop",
    detail: "Edge 140 · Windows 11",
    location: "Dallas, TX",
    lastActive: "3 days ago",
    current: false,
    icon: Monitor,
  },
] as const;

type PendingRevoke =
  | { kind: "session"; id: string; device: string }
  | { kind: "all" };

function WorkspaceSection() {
  const { toast } = useToast();
  const {
    values: company,
    setValues: setCompany,
    save: saveCompany,
    cancel: cancelCompany,
  } = useSettingsDraft(initialCompanyDetails);
  const {
    values: workspace,
    setValues: setWorkspace,
    save: saveWorkspace,
    cancel: cancelWorkspace,
  } = useSettingsDraft(initialWorkspaceInfo);

  const updateCompany = (
    key: keyof typeof initialCompanyDetails,
    value: string
  ) => {
    setCompany((current) => ({ ...current, [key]: value }));
  };

  const updateWorkspace = (
    key: keyof typeof initialWorkspaceInfo,
    value: string
  ) => {
    setWorkspace((current) => ({ ...current, [key]: value }));
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(WORKSPACE_ID);
      toast("Workspace ID copied to clipboard.");
    } catch {
      toast("Copying is not available in this preview.");
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Company details</CardTitle>
          <CardDescription>
            These details identify your company across Atlas workspaces. Public
            business information lives in Company Profile.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm
            onSave={saveCompany}
            onCancel={cancelCompany}
            feedbackMessage="Company details saved locally."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="workspace-company-name">Company name</Label>
                <Input
                  id="workspace-company-name"
                  value={company.companyName}
                  onChange={(event) =>
                    updateCompany("companyName", event.target.value)
                  }
                  autoComplete="organization"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="workspace-company-email">Company email</Label>
                <Input
                  id="workspace-company-email"
                  type="email"
                  value={company.companyEmail}
                  onChange={(event) =>
                    updateCompany("companyEmail", event.target.value)
                  }
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="workspace-website">Website</Label>
                <Input
                  id="workspace-website"
                  type="url"
                  value={company.website}
                  onChange={(event) =>
                    updateCompany("website", event.target.value)
                  }
                  autoComplete="url"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="workspace-industry">Industry</Label>
                <Select
                  id="workspace-industry"
                  value={company.industry}
                  onChange={(event) =>
                    updateCompany("industry", event.target.value)
                  }
                >
                  <option value="software">Software</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="finance">Finance</option>
                  <option value="retail">Retail &amp; eCommerce</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="education">Education</option>
                  <option value="media">Media &amp; Entertainment</option>
                  <option value="other">Other</option>
                </Select>
              </div>
            </div>

            <div className="space-y-2 sm:max-w-sm">
              <Label htmlFor="workspace-company-size">Company size</Label>
              <Select
                id="workspace-company-size"
                value={company.companySize}
                onChange={(event) =>
                  updateCompany("companySize", event.target.value)
                }
              >
                <option value="1-49">1-49 employees</option>
                <option value="50-249">50-249 employees</option>
                <option value="250-499">250-499 employees</option>
                <option value="501-1000">501-1000 employees</option>
                <option value="1000+">1000+ employees</option>
              </Select>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="size-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">
                  Public company information
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  Your about text, values, tech stack, perks, and offices are
                  managed on the Company Profile page.
                </p>
              </div>
              <Link
                href={`${ROUTES.company}/profile`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "min-h-11 w-full sm:w-auto"
                )}
              >
                Open profile
              </Link>
            </div>
          </SettingsForm>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workspace information</CardTitle>
          <CardDescription>
            Name your hiring workspace and choose regional defaults for your team.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm
            onSave={saveWorkspace}
            onCancel={cancelWorkspace}
            feedbackMessage="Workspace information saved locally."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="workspace-name">Workspace name</Label>
                <Input
                  id="workspace-name"
                  value={workspace.workspaceName}
                  onChange={(event) =>
                    updateWorkspace("workspaceName", event.target.value)
                  }
                  autoComplete="organization"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="workspace-slug">Workspace URL</Label>
                <Input
                  id="workspace-slug"
                  value={workspace.workspaceSlug}
                  onChange={(event) =>
                    updateWorkspace("workspaceSlug", event.target.value)
                  }
                  autoComplete="off"
                />
              </div>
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
                  <option value="pacific">Pacific Time (US &amp; Canada)</option>
                  <option value="mountain">Mountain Time (US &amp; Canada)</option>
                  <option value="central">Central Time (US &amp; Canada)</option>
                  <option value="eastern">Eastern Time (US &amp; Canada)</option>
                  <option value="utc">UTC</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="workspace-language">Language</Label>
                <Select
                  id="workspace-language"
                  value={workspace.language}
                  onChange={(event) =>
                    updateWorkspace("language", event.target.value)
                  }
                >
                  <option value="en-US">English (US)</option>
                  <option value="en-GB">English (UK)</option>
                  <option value="de-DE">German</option>
                  <option value="es-ES">Spanish</option>
                  <option value="fr-FR">French</option>
                </Select>
              </div>
            </div>

            <div className="space-y-4 border-t border-border pt-4">
              <SettingsRow
                label="Workspace ID"
                description={`${WORKSPACE_ID} · Used when contacting Atlas support.`}
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyId}
                  className="min-h-11 w-full sm:w-auto"
                >
                  <Copy className="mr-1.5 size-3.5" />
                  Copy
                </Button>
              </SettingsRow>

              <SettingsRow
                label="Plan"
                description="Pro plan · $99/month · Renews April 12"
              >
                <Link
                  href={`${ROUTES.company}/billing`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "min-h-11 w-full sm:w-auto"
                  )}
                >
                  Manage billing
                </Link>
              </SettingsRow>
            </div>
          </SettingsForm>
        </CardContent>
      </Card>
    </div>
  );
}

function NotificationsSection() {
  const { values: notifications, setValues: setNotifications, save, cancel } =
    useSettingsDraft(initialNotifications);

  const channels = [
    {
      key: "email" as const,
      label: "Email notifications",
      description: "Send activity alerts to your company email address.",
    },
    {
      key: "inApp" as const,
      label: "In-app and browser notifications",
      description: "Show real-time alerts inside Atlas while you are signed in.",
    },
  ];

  const events = [
    {
      key: "newApplications" as const,
      label: "New applications",
      description: "A candidate applies to one of your open jobs.",
    },
    {
      key: "newCandidates" as const,
      label: "New candidates",
      description: "A new candidate is added to your talent pool.",
    },
    {
      key: "interviewUpdates" as const,
      label: "Interview updates",
      description: "An interview is scheduled, rescheduled, or cancelled.",
    },
    {
      key: "assessmentUpdates" as const,
      label: "Assessment updates",
      description: "An assessment is submitted, graded, or expires.",
    },
    {
      key: "recruiterActivity" as const,
      label: "Recruiter activity",
      description: "A teammate moves a candidate or leaves feedback.",
    },
  ];

  const setChannel = (
    key: "email" | "inApp",
    checked: boolean
  ) => {
    setNotifications((current) => ({ ...current, [key]: checked }));
  };

  const setEvent = (
    key: keyof Omit<typeof initialNotifications, "email" | "inApp">,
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
      feedbackMessage="Notification preferences saved locally."
    >
      <Card>
        <CardHeader>
          <CardTitle>Delivery channels</CardTitle>
          <CardDescription>
            Choose how Atlas reaches you when workspace activity happens.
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
              about workspace activity.
            </p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recruiting activity</CardTitle>
          <CardDescription>
            Pick the workspace events you want to be notified about.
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

function SecuritySection() {
  const { toast } = useToast();
  const [twoFactor, setTwoFactor] = useState(true);
  const {
    values: loginPreferences,
    setValues: setLoginPreferences,
    save: saveLoginPreferences,
    cancel: cancelLoginPreferences,
  } = useSettingsDraft(initialLoginPreferences);
  const {
    values: workspaceSecurity,
    setValues: setWorkspaceSecurity,
    save: saveWorkspaceSecurity,
    cancel: cancelWorkspaceSecurity,
  } = useSettingsDraft(initialWorkspaceSecurity);

  const [revokedSessions, setRevokedSessions] = useState<string[]>([]);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [twoFactorOpen, setTwoFactorOpen] = useState(false);
  const [pendingRevoke, setPendingRevoke] = useState<PendingRevoke | null>(null);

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
    key: keyof typeof initialLoginPreferences,
    checked: boolean
  ) => {
    setLoginPreferences((current) => ({ ...current, [key]: checked }));
  };

  const setWorkspacePolicy = (
    key: "requireTwoFactor" | "strongPasswords" | "ipAllowlist",
    checked: boolean
  ) => {
    setWorkspaceSecurity((current) => ({ ...current, [key]: checked }));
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
            Protect the account you use to sign in to this workspace.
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
            Devices currently signed in to your account. Sign out anything you
            do not recognise.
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
                        : `Last active ${session.lastActive.toLowerCase()}`}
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
            Control how Atlas keeps your sign-in safe and predictable.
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
                checked={loginPreferences.newDeviceAlerts}
                onCheckedChange={(checked) =>
                  setLoginPreference("newDeviceAlerts", checked)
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
              description="Re-enter your password before exporting candidate data or changing workspace security."
            >
              <Switch
                checked={loginPreferences.stepUpVerification}
                onCheckedChange={(checked) =>
                  setLoginPreference("stepUpVerification", checked)
                }
                aria-label="Verify sensitive actions"
              />
            </SettingsRow>
          </SettingsForm>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workspace security</CardTitle>
          <CardDescription>
            Policies that apply to every Company Owner and Company Admin in this
            workspace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm
            onSave={saveWorkspaceSecurity}
            onCancel={cancelWorkspaceSecurity}
            feedbackMessage="Workspace security policies saved locally."
          >
            <SettingsRow
              label="Require two-factor authentication"
              description="Company Owners and Admins must enable two-factor authentication before they can sign in."
            >
              <Switch
                checked={workspaceSecurity.requireTwoFactor}
                onCheckedChange={(checked) =>
                  setWorkspacePolicy("requireTwoFactor", checked)
                }
                aria-label="Require two-factor authentication"
              />
            </SettingsRow>

            <SettingsRow
              label="Enforce strong passwords"
              description="Require at least 12 characters with mixed case, numbers, and symbols."
            >
              <Switch
                checked={workspaceSecurity.strongPasswords}
                onCheckedChange={(checked) =>
                  setWorkspacePolicy("strongPasswords", checked)
                }
                aria-label="Enforce strong passwords"
              />
            </SettingsRow>

            <SettingsRow
              label="Restrict access by IP allowlist"
              description="Only allow workspace sign-ins from approved IP addresses."
            >
              <Switch
                checked={workspaceSecurity.ipAllowlist}
                onCheckedChange={(checked) =>
                  setWorkspacePolicy("ipAllowlist", checked)
                }
                aria-label="Restrict access by IP allowlist"
              />
            </SettingsRow>

            <div className="space-y-2">
              <Label htmlFor="workspace-session-timeout">
                Sign out inactive sessions
              </Label>
              <Select
                id="workspace-session-timeout"
                value={workspaceSecurity.sessionTimeout}
                onChange={(event) =>
                  setWorkspaceSecurity((current) => ({
                    ...current,
                    sessionTimeout: event.target.value,
                  }))
                }
                className="sm:max-w-xs"
              >
                <option value="15">After 15 minutes</option>
                <option value="30">After 30 minutes</option>
                <option value="60">After 1 hour</option>
                <option value="120">After 2 hours</option>
              </Select>
              <p className="text-xs leading-relaxed text-muted-foreground">
                End sessions that have been idle for longer than the selected
                time.
              </p>
            </div>

            <div className="flex gap-3 rounded-lg border border-border p-3 sm:p-4">
              <ShieldCheck className="size-5 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">
                  Security review
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  These policies are stored in local state only. A backend
                  service will enforce them for real.
                </p>
              </div>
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
    case "workspace":
      return <WorkspaceSection />;
    case "notifications":
      return <NotificationsSection />;
    case "appearance":
      return <AppearanceSection />;
    case "security":
      return <SecuritySection />;
  }
}

export default function CompanySettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("workspace");

  return (
    <SettingsLayout
      description="Manage your company workspace preferences and account behavior."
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
