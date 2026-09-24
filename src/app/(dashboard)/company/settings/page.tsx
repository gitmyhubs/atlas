"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Building2,
  Lock,
  Bell,
  Globe,
  CalendarClock,
  Palette,
  Camera,
  Sun,
  Moon,
  Monitor,
  AlertTriangle,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type SettingsSection =
  | "profile"
  | "workspace"
  | "notifications"
  | "security"
  | "appearance"
  | "delete-company";

interface NavItem {
  id: SettingsSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  variant?: "default" | "destructive";
}

const navItems: NavItem[] = [
  { id: "profile", label: "Company Profile", icon: Building2 },
  { id: "workspace", label: "Workspace", icon: CalendarClock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "appearance", label: "Appearance", icon: Palette },
  {
    id: "delete-company",
    label: "Delete Workspace",
    icon: Trash2,
    variant: "destructive",
  },
];

function ToggleSwitch({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-h-11 min-w-11",
        enabled ? "bg-primary" : "bg-muted"
      )}
      role="switch"
      aria-checked={enabled}
    >
      <span
        className={cn(
          "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform",
          enabled ? "translate-x-4" : "translate-x-0.5"
        )}
      />
    </button>
  );
}

function CompanyProfileSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Company Information</CardTitle>
        <CardDescription>
          Update your company details and how it appears to candidates.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex size-16 items-center justify-center rounded-xl bg-primary/10 sm:size-20">
            <Building2 className="size-8 text-primary sm:size-10" />
          </div>
          <div className="flex flex-col items-center gap-1 sm:items-start sm:gap-2">
            <Button variant="outline" size="sm" className="min-h-11 min-w-11">
              <Camera className="mr-1.5 size-3.5" />
              Upload Logo
            </Button>
            <p className="text-center text-xs text-muted-foreground sm:text-left">
              PNG or SVG. Recommended 512x512px.
            </p>
          </div>
        </div>

        <form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Company Name
              </label>
              <Input defaultValue="Nimbus Labs" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Industry
              </label>
              <Input defaultValue="Software" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Website
              </label>
              <Input type="url" defaultValue="https://nimbuslabs.io" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Company Size
              </label>
              <Input type="number" defaultValue={350} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Headquarters
            </label>
            <Input defaultValue="Austin, TX" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Company Description
            </label>
            <textarea
              rows={3}
              defaultValue="Nimbus Labs builds developer tools that help engineering teams ship faster and hire smarter."
              className="flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-end">
            <Button className="w-full sm:w-auto">Save Changes</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function WorkspaceSection() {
  const [publishPage, setPublishPage] = useState(true);

  const items = [
    {
      key: "feature" as const,
      label: "Plan",
      description: "Enterprise Plan • $499/month • Billed monthly",
    },
    {
      key: "recruiters" as const,
      label: "Recruiters",
      description: "24 active recruiters in this workspace",
    },
    {
      key: "created" as const,
      label: "Created",
      description: "March 12, 2025",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Workspace</CardTitle>
        <CardDescription>
          Manage your workspace identity and regional preferences.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Workspace Name
            </label>
            <Input defaultValue="Atlas Workspace" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Timezone
              </label>
              <Input defaultValue="(GMT-06:00) Central Time (US & Canada)" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Default Currency
              </label>
              <Input defaultValue="USD ($)" />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-end">
            <Button className="w-full sm:w-auto">Save Changes</Button>
          </div>
        </form>

        <div className="mt-6 border-t border-border pt-6">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-border p-3 sm:p-4"
              >
                <div className="space-y-0.5 min-w-0 flex-1 mr-2">
                  <p className="text-sm font-medium text-foreground">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                  {item.key === "feature" ? "Manage Plan" : item.key === "recruiters" ? "Manage" : "View"}
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-border p-4">
          <div className="flex items-center gap-3">
            <Globe className="size-5 shrink-0 text-muted-foreground" />
            <div className="space-y-0.5 min-w-0 flex-1 mr-2">
              <p className="text-sm font-medium text-foreground">
                Public workspace page
              </p>
              <p className="text-xs text-muted-foreground">
                Toggle whether your company page is visible to candidates.
              </p>
            </div>
            <ToggleSwitch
              enabled={publishPage}
              onToggle={() => setPublishPage(!publishPage)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function NotificationsSection() {
  const [notifications, setNotifications] = useState({
    email: true,
    applicationActivity: true,
    interviewFeedback: true,
    newCandidates: true,
    weeklyDigest: false,
    marketingEmails: false,
  });

  const toggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items = [
    {
      key: "email" as const,
      label: "Email notifications",
      description: "Receive email updates about your workspace activity",
    },
    {
      key: "applicationActivity" as const,
      label: "Application activity",
      description: "Get notified when candidates apply to your jobs",
    },
    {
      key: "interviewFeedback" as const,
      label: "Interview feedback",
      description: "Receive notifications when interview feedback is submitted",
    },
    {
      key: "newCandidates" as const,
      label: "New candidate matches",
      description: "Get notified when strong candidates match your roles",
    },
    {
      key: "weeklyDigest" as const,
      label: "Weekly digest",
      description: "Get a weekly summary of your hiring activity",
    },
    {
      key: "marketingEmails" as const,
      label: "Marketing emails",
      description: "Receive tips, product updates, and hiring insights",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          Configure how and when your recruiting team receives notifications.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between rounded-lg border border-border p-3 sm:p-4"
            >
              <div className="space-y-0.5 min-w-0 flex-1 mr-2">
                <p className="text-sm font-medium text-foreground">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <ToggleSwitch
                enabled={notifications[item.key]}
                onToggle={() => toggle(item.key)}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function SecuritySection() {
  const [security, setSecurity] = useState({
    twoFactor: true,
    sessionTimeout: false,
    ipAllowlist: false,
    requireStrongPassword: true,
  });

  const toggle = (key: keyof typeof security) => {
    setSecurity((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items = [
    {
      key: "twoFactor" as const,
      label: "Require two-factor authentication",
      description: "All team members must enable 2FA to access the workspace",
    },
    {
      key: "sessionTimeout" as const,
      label: "Auto sign-out inactive sessions",
      description: "Sign team members out after 30 minutes of inactivity",
    },
    {
      key: "ipAllowlist" as const,
      label: "IP allowlist",
      description: "Restrict workspace access to approved IP addresses",
    },
    {
      key: "requireStrongPassword" as const,
      label: "Require strong passwords",
      description: "Enforce a minimum of 12 characters with mixed case and symbols",
    },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Workspace Security</CardTitle>
          <CardDescription>
            Enforce security policies across your workspace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-border p-3 sm:p-4"
              >
                <div className="space-y-0.5 min-w-0 flex-1 mr-2">
                  <p className="text-sm font-medium text-foreground">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <ToggleSwitch
                  enabled={security[item.key]}
                  onToggle={() => toggle(item.key)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
          <CardDescription>
            Update your account password to keep your workspace secure.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  New Password
                </label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Confirm Password
                </label>
                <Input type="password" />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-end">
              <Button className="w-full sm:w-auto">Update Password</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function AppearanceSection() {
  const { theme, setTheme } = useTheme();
  const [compactMode, setCompactMode] = useState(false);

  const themes = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ] as const;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>
            Select your preferred color theme.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {themes.map((t) => (
              <button
                key={t.value}
                onClick={() => setTheme(t.value)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-lg border-2 p-3 transition-colors min-h-11 min-w-11 sm:p-4",
                  theme === t.value
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground/30"
                )}
              >
                <t.icon
                  className={cn(
                    "size-5",
                    theme === t.value
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                />
                <span
                  className={cn(
                    "text-sm font-medium",
                    theme === t.value
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {t.label}
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Display</CardTitle>
          <CardDescription>
            Customize the display density of the interface.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border border-border p-3 sm:p-4">
            <div className="space-y-0.5 min-w-0 flex-1 mr-2">
              <p className="text-sm font-medium text-foreground">
                Compact mode
              </p>
              <p className="text-xs text-muted-foreground">
                Reduce spacing and padding for a denser layout
              </p>
            </div>
            <ToggleSwitch
              enabled={compactMode}
              onToggle={() => setCompactMode(!compactMode)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function DeleteCompanySection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDelete = () => {
    if (confirmText !== "DELETE") return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDialogOpen(false);
      setConfirmText("");
    }, 2000);
  };

  return (
    <>
      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-destructive">Delete Workspace</CardTitle>
          <CardDescription>
            Permanently delete your company workspace and all associated data.
            This action cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
            <div className="flex gap-3">
              <AlertTriangle className="size-5 shrink-0 text-destructive" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  Warning: This is irreversible
                </p>
                <p className="text-sm text-muted-foreground">
                  Deleting your workspace will remove all jobs, candidates,
                  assessments, and interview history. You will not be able to
                  recover this data.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-end">
            <Button
              variant="destructive"
              onClick={() => setDialogOpen(true)}
              className="w-full sm:w-auto"
            >
              <Trash2 className="mr-1.5 size-3.5" />
              Delete Workspace
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Workspace</DialogTitle>
            <DialogDescription>
              This action cannot be undone. All your workspace data will be
              permanently removed.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Type{" "}
              <span className="font-mono font-medium text-foreground">
                DELETE
              </span>{" "}
              to confirm:
            </p>
            <Input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder='Type "DELETE" to confirm'
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDialogOpen(false);
                setConfirmText("");
              }}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={confirmText !== "DELETE" || loading}
            >
              {loading ? "Processing..." : "Delete Workspace"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

const sectionComponents: Record<SettingsSection, React.ComponentType> = {
  profile: CompanyProfileSection,
  workspace: WorkspaceSection,
  notifications: NotificationsSection,
  security: SecuritySection,
  appearance: AppearanceSection,
  "delete-company": DeleteCompanySection,
};

export default function CompanySettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("profile");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!navRef.current) return;
    const activeButton = navRef.current.querySelector<HTMLButtonElement>(
      `[data-tab-id="${activeSection}"]`
    );
    if (activeButton) {
      activeButton.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeSection]);

  const ActiveComponent = sectionComponents[activeSection];

  return (
    <div className="space-y-4 md:space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your company workspace preferences and configuration."
      />

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar Navigation */}
        <nav
          ref={navRef}
          className="w-full shrink-0 overflow-x-auto no-scrollbar overscroll-x-contain touch-pan-x lg:w-56 lg:overflow-visible lg:touch-auto"
        >
          <ul className="flex gap-0.5 lg:flex-col lg:space-y-0.5" role="list">
            {navItems.map((item) => (
              <li key={item.id} className="shrink-0">
                <button
                  data-tab-id={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors min-h-11 min-w-11",
                    activeSection === item.id
                      ? item.variant === "destructive"
                        ? "bg-destructive/10 text-destructive"
                        : "bg-primary/5 text-foreground"
                      : item.variant === "destructive"
                        ? "text-destructive/70 hover:bg-destructive/5 hover:text-destructive"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Content Area */}
        <div className="min-w-0 flex-1">
          <ActiveComponent />
        </div>
      </div>
    </div>
  );
}