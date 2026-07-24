export type UserRole = "candidate" | "recruiter" | "company" | "admin";

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly icon?: string;
  readonly badge?: string;
  readonly children?: readonly NavItem[];
}

export interface NavGroup {
  readonly title?: string;
  readonly items: readonly NavItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface Workspace {
  name: string;
  plan?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  initials: string;
  role: UserRole;
}
