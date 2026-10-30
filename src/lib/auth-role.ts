import { Building2, UserRound, type LucideIcon } from "lucide-react";

export const AUTH_ROLE_VALUES = ["candidate", "company"] as const;

export type AuthRole = (typeof AUTH_ROLE_VALUES)[number];

export interface AuthRoleContent {
  title: string;
  description: string;
  cta: string;
}

export interface AuthRoleConfig {
  value: AuthRole;
  label: string;
  audience: string;
  icon: LucideIcon;
  emailLabel: string;
  emailPlaceholder: string;
  login: AuthRoleContent;
  register: AuthRoleContent;
}

export const AUTH_ROLE_CONFIG: Record<AuthRole, AuthRoleConfig> = {
  candidate: {
    value: "candidate",
    label: "Candidate",
    audience: "For job seekers",
    icon: UserRound,
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    login: {
      title: "Candidate Login",
      description:
        "Access your applications, assessments, and interview schedule.",
      cta: "Log in as Candidate",
    },
    register: {
      title: "Create a Candidate Account",
      description:
        "Build your profile, practice interviews, and connect with hiring teams.",
      cta: "Create Candidate Account",
    },
  },
  company: {
    value: "company",
    label: "Company",
    audience: "For hiring teams",
    icon: Building2,
    emailLabel: "Work email",
    emailPlaceholder: "you@company.com",
    login: {
      title: "Company Login",
      description: "Access your hiring workspace, candidates, and assessments.",
      cta: "Log in as Company",
    },
    register: {
      title: "Create a Company Account",
      description:
        "Set up your hiring workspace and start building your team.",
      cta: "Create Company Account",
    },
  },
};

export const AUTH_ROLE_OPTIONS: AuthRoleConfig[] = [
  AUTH_ROLE_CONFIG.candidate,
  AUTH_ROLE_CONFIG.company,
];

export function isAuthRole(value: unknown): value is AuthRole {
  return value === "candidate" || value === "company";
}

export function resolveAuthRole(
  value: string | string[] | null | undefined
): AuthRole {
  const role = Array.isArray(value) ? value[0] : value;

  return isAuthRole(role) ? role : "candidate";
}

export function getAuthHref(path: string, role: AuthRole): string {
  return `${path}?role=${role}`;
}
