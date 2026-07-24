"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  User,
  Lock,
  Bell,
  Shield,
  Palette,
  Link2,
  Trash2,
  Camera,
  Sun,
  Moon,
  Monitor,
  Github,
  CheckCircle2,
  AlertTriangle,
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
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  | "password"
  | "notifications"
  | "privacy"
  | "appearance"
  | "connected-accounts"
  | "delete-account";

interface NavItem {
  id: SettingsSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  variant?: "default" | "destructive";
}

const navItems: NavItem[] = [
  { id: "profile", label: "Profile Settings", icon: User },
  { id: "password", label: "Password", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "connected-accounts", label: "Connected Accounts", icon: Link2 },
  {
    id: "delete-account",
    label: "Delete Account",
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

function ProfileSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>
          Update your personal information and how others see you.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Avatar size="lg" className="size-16 sm:size-20">
            <AvatarFallback className="text-xl sm:text-2xl">SC</AvatarFallback>
          </Avatar>
          <div className="flex flex-col items-center gap-1 sm:items-start sm:gap-2">
            <Button variant="outline" size="sm" className="min-h-11 min-w-11">
              <Camera className="mr-1.5 size-3.5" />
              Change Photo
            </Button>
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              JPG, PNG or GIF. Max 2MB.
            </p>
          </div>
        </div>

        <form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                First Name
              </label>
              <Input defaultValue="Sarah" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Last Name
              </label>
              <Input defaultValue="Chen" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Email
            </label>
            <Input type="email" defaultValue="sarah.chen@email.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Phone
            </label>
            <Input type="tel" defaultValue="+1 (415) 555-0142" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Professional Headline
            </label>
            <Input defaultValue="Senior Full Stack Engineer" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Location
            </label>
            <Input defaultValue="San Francisco, CA" />
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-end">
            <Button className="w-full sm:w-auto">Save Changes</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function PasswordSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Password</CardTitle>
        <CardDescription>
          Update your password to keep your account secure.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Current Password
            </label>
            <Input type="password" />
          </div>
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
  );
}

function NotificationsSection() {
  const [notifications, setNotifications] = useState({
    email: true,
    interviewReminders: true,
    assessmentResults: true,
    applicationUpdates: true,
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
      description: "Receive email updates about your account activity",
    },
    {
      key: "interviewReminders" as const,
      label: "Interview reminders",
      description: "Get reminded before upcoming interviews",
    },
    {
      key: "assessmentResults" as const,
      label: "Assessment results",
      description: "Receive notifications when assessments are graded",
    },
    {
      key: "applicationUpdates" as const,
      label: "Application updates",
      description: "Get notified when your application status changes",
    },
    {
      key: "weeklyDigest" as const,
      label: "Weekly digest",
      description: "Get a weekly summary of your job search activity",
    },
    {
      key: "marketingEmails" as const,
      label: "Marketing emails",
      description: "Receive tips, product updates, and career advice",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          Configure how and when you receive notifications.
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

function PrivacySection() {
  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    showEmail: false,
    showPhone: false,
    allowMessaging: true,
    searchIndexing: false,
    dataSharing: false,
  });

  const toggle = (key: keyof typeof privacy) => {
    setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items = [
    {
      key: "profileVisible" as const,
      label: "Public profile",
      description: "Allow recruiters and companies to find your profile",
    },
    {
      key: "showEmail" as const,
      label: "Show email address",
      description: "Display your email on your public profile",
    },
    {
      key: "showPhone" as const,
      label: "Show phone number",
      description: "Display your phone number on your public profile",
    },
    {
      key: "allowMessaging" as const,
      label: "Allow messaging",
      description: "Let recruiters and companies send you messages",
    },
    {
      key: "searchIndexing" as const,
      label: "Search engine indexing",
      description: "Allow search engines to index your public profile",
    },
    {
      key: "dataSharing" as const,
      label: "Analytics data sharing",
      description: "Help improve Atlas by sharing anonymous usage data",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Privacy</CardTitle>
        <CardDescription>
          Control your visibility and data sharing preferences.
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
                enabled={privacy[item.key]}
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
                  "flex flex-col items-center gap-2 rounded-lg border-2 p-3 sm:p-4 transition-colors min-h-11 min-w-11",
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

function ConnectedAccountsSection() {
  const [accounts, setAccounts] = useState({
    github: { connected: true, username: "sarahchen" },
    linkedin: { connected: true, username: "sarahchen" },
    google: { connected: false, username: null },
  });

  const toggleConnection = (key: keyof typeof accounts) => {
    setAccounts((prev) => ({
      ...prev,
      [key]: {
        connected: !prev[key].connected,
        username: prev[key].connected ? null : "user",
      },
    }));
  };

  const providers = [
    {
      key: "github" as const,
      name: "GitHub",
      icon: Github,
      description: "Connect your GitHub to showcase your code contributions",
    },
    {
      key: "linkedin" as const,
      name: "LinkedIn",
      icon: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      description: "Link your LinkedIn profile for verification",
    },
    {
      key: "google" as const,
      name: "Google",
      icon: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      ),
      description: "Sign in with Google for easier access",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Connected Accounts</CardTitle>
        <CardDescription>
          Manage your linked third-party accounts and services.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {providers.map((provider) => {
            const account = accounts[provider.key];
            const Icon = provider.icon;
            return (
              <div
                key={provider.key}
                className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground/5">
                    <Icon className="size-4 text-foreground" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {provider.name}
                      </p>
                      {account.connected && (
                        <Badge variant="secondary">
                          <CheckCircle2 className="mr-1 size-3" />
                          Connected
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {account.connected
                        ? `Connected as ${account.username}`
                        : provider.description}
                    </p>
                  </div>
                </div>
                <Button
                  variant={account.connected ? "outline" : "default"}
                  size="sm"
                  onClick={() => toggleConnection(provider.key)}
                >
                  {account.connected ? "Disconnect" : "Connect"}
                </Button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function DeleteAccountSection() {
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
          <CardTitle className="text-destructive">Delete Account</CardTitle>
          <CardDescription>
            Permanently delete your account and all associated data. This action
            cannot be undone.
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
                  Deleting your account will remove all your data including
                  profile information, applications, interview history, and
                  assessment results. You will not be able to recover this data.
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
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Account</DialogTitle>
            <DialogDescription>
              This action cannot be undone. All your data will be permanently
              removed.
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
              {loading ? "Processing..." : "Delete Account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

const sectionComponents: Record<SettingsSection, React.ComponentType> = {
  profile: ProfileSection,
  password: PasswordSection,
  notifications: NotificationsSection,
  privacy: PrivacySection,
  appearance: AppearanceSection,
  "connected-accounts": ConnectedAccountsSection,
  "delete-account": DeleteAccountSection,
};

export default function CandidateSettingsPage() {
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
        description="Manage your account preferences and configuration."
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
