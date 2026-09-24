"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Globe,
  Lock,
  Bell,
  Palette,
  AlertTriangle,
  Wrench,
  Sun,
  Moon,
  Monitor,
  ShieldCheck,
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
  | "platform"
  | "security"
  | "notifications"
  | "appearance"
  | "danger";

interface NavItem {
  id: SettingsSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  variant?: "default" | "destructive";
}

const navItems: NavItem[] = [
  { id: "platform", label: "Platform", icon: Globe },
  { id: "security", label: "Security", icon: Lock },
  { id: "notifications", label: "System Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  {
    id: "danger",
    label: "Danger Zone",
    icon: AlertTriangle,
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

function PlatformSection() {
  const [platform, setPlatform] = useState({
    publicSignup: true,
    maintenanceMode: false,
  });

  const items = [
    {
      key: "publicSignup" as const,
      label: "Allow public signups",
      description: "New companies and candidates can create accounts",
    },
    {
      key: "maintenanceMode" as const,
      label: "Maintenance mode",
      description: "Temporarily restrict access to authenticated users only",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Platform Settings</CardTitle>
        <CardDescription>
          Configure global platform behavior and public configuration.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Platform Name
              </label>
              <Input defaultValue="Atlas" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Support Email
              </label>
              <Input type="email" defaultValue="support@atlas.dev" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Default Language
              </label>
              <Input defaultValue="English (US)" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Default Timezone
              </label>
              <Input defaultValue="(GMT-06:00) Central Time (US & Canada)" />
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
                <ToggleSwitch
                  enabled={platform[item.key]}
                  onToggle={() =>
                    setPlatform((prev) => ({
                      ...prev,
                      [item.key]: !prev[item.key],
                    }))
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SecuritySection() {
  const [security, setSecurity] = useState({
    enforceMfa: true,
    strongPasswords: true,
    sessionTimeout: false,
    ipAllowlist: false,
    oauthSignIn: true,
  });

  const toggle = (key: keyof typeof security) => {
    setSecurity((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items = [
    {
      key: "enforceMfa" as const,
      label: "Enforce multi-factor authentication",
      description: "Require MFA for all users across the platform",
    },
    {
      key: "strongPasswords" as const,
      label: "Enforce strong password policy",
      description: "Require 12+ characters with mixed case and symbols",
    },
    {
      key: "sessionTimeout" as const,
      label: "Global session timeout",
      description: "Sign users out after 30 minutes of inactivity",
    },
    {
      key: "ipAllowlist" as const,
      label: "Admin IP allowlist",
      description: "Restrict admin access to approved IP addresses",
    },
    {
      key: "oauthSignIn" as const,
      label: "Allow OAuth sign-in",
      description: "Let users sign in with Google and GitHub",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Security Policies</CardTitle>
        <CardDescription>
          Set platform-wide security and authentication policies.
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

        <div className="mt-6 rounded-lg border border-border p-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="size-5 shrink-0 text-muted-foreground" />
            <div className="space-y-0.5 min-w-0 flex-1 mr-2">
              <p className="text-sm font-medium text-foreground">
                Security posture
              </p>
              <p className="text-xs text-muted-foreground">
                All configured policies are currently active and enforced.
              </p>
            </div>
            <Button variant="outline" size="sm">
              View Report
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function NotificationsSection() {
  const [notifications, setNotifications] = useState({
    securityAlerts: true,
    systemAlerts: true,
    newSignups: true,
    subscriptionEvents: true,
    weeklyDigest: false,
    marketingEmails: false,
  });

  const toggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items = [
    {
      key: "securityAlerts" as const,
      label: "Security alerts",
      description: "Immediate alerts for suspicious activity and failed logins",
    },
    {
      key: "systemAlerts" as const,
      label: "System alerts",
      description: "Notify admins about outages, errors, and degraded services",
    },
    {
      key: "newSignups" as const,
      label: "New account signups",
      description: "Get notified when new companies register",
    },
    {
      key: "subscriptionEvents" as const,
      label: "Subscription events",
      description: "Receive updates on plan changes and failed payments",
    },
    {
      key: "weeklyDigest" as const,
      label: "Weekly digest",
      description: "Get a weekly summary of platform metrics and activity",
    },
    {
      key: "marketingEmails" as const,
      label: "Platform announcements",
      description: "Receive updates about new Atlas features and releases",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Notifications</CardTitle>
        <CardDescription>
          Choose which platform events require your attention.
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

function DangerSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDelete = () => {
    if (confirmText !== "RESET") return;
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
          <CardTitle className="text-destructive">Reset Platform Data</CardTitle>
          <CardDescription>
            Reset or wipe platform data. These actions cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
            <div className="flex gap-3">
              <Wrench className="size-5 shrink-0 text-destructive" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  Warning: This is irreversible
                </p>
                <p className="text-sm text-muted-foreground">
                  Resetting platform data will remove all companies, candidates,
                  jobs, and assessment records across the entire platform.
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
              <AlertTriangle className="mr-1.5 size-3.5" />
              Reset Platform Data
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Platform Data</DialogTitle>
            <DialogDescription>
              This action cannot be undone. All platform data will be
              permanently removed.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Type{" "}
              <span className="font-mono font-medium text-foreground">
                RESET
              </span>{" "}
              to confirm:
            </p>
            <Input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder='Type "RESET" to confirm'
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
              disabled={confirmText !== "RESET" || loading}
            >
              {loading ? "Processing..." : "Reset Platform Data"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

const sectionComponents: Record<SettingsSection, React.ComponentType> = {
  platform: PlatformSection,
  security: SecuritySection,
  notifications: NotificationsSection,
  appearance: AppearanceSection,
  danger: DangerSection,
};

export default function AdminSettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("platform");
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
        description="Manage platform configuration, security, and global preferences."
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