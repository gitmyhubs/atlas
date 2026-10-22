export const APP_NAME = "Atlas";
export const APP_DESCRIPTION =
  "AI-powered Developer Assessment and Recruitment Platform";

export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  pricing: "/pricing",
  features: "/features",
  about: "/about",
  blog: "/blog",
  contact: "/contact",
  candidate: "/candidate",
  candidateSettings: "/candidate/settings",
  candidateAnalytics: "/candidate/analytics",
  mockInterviews: "/candidate/mock-interviews",
  company: "/company",
  companyProfile: "/company/profile",
  companyUserProfile: "/company/my-profile",
  companySettings: "/company/settings",
  admin: "/admin",
  adminProfile: "/admin/profile",
  adminSettings: "/admin/settings",
} as const;

export const ADMIN_USER_PROFILE = {
  name: "Admin User",
  email: "admin@atlas.dev",
  initials: "AU",
  role: "admin",
  avatar: "",
  phone: "",
  location: "",
  timezone: "",
  bio: "",
} as const;

export const COMPANY_USER_PROFILE = {
  name: "Jane Smith",
  email: "jane@example.com",
  initials: "JS",
  role: "company",
  avatar: "",
  phone: "+1 (415) 555-0112",
  jobTitle: "Head of Talent Acquisition",
  department: "People Operations",
  location: "San Francisco, CA",
  timezone: "pacific",
  company: "TechCorp Solutions",
  memberSince: "March 2024",
  bio: "Talent leader focused on building thoughtful, high-performing teams. I partner with hiring managers across the organization to create a consistent, inclusive candidate experience from first contact through onboarding.",
} as const;

export const NAV_ITEMS = {
  marketing: [
    { label: "Features", href: ROUTES.features },
    { label: "Pricing", href: ROUTES.pricing },
    { label: "About", href: ROUTES.about },
    { label: "Blog", href: ROUTES.blog },
  ],
  candidate: [
    { label: "Overview", href: ROUTES.candidate },
    { label: "Profile", href: `${ROUTES.candidate}/profile` },
    { label: "Calendar", href: `${ROUTES.candidate}/calendar` },
    { label: "Interviews", href: `${ROUTES.candidate}/interviews` },
    { label: "Messages", href: `${ROUTES.candidate}/messages` },
    { label: "Assessments", href: `${ROUTES.candidate}/assessments` },
    { label: "Mock Interviews", href: ROUTES.mockInterviews },
    { label: "Preparation", href: `${ROUTES.candidate}/preparation` },
    { label: "Settings", href: ROUTES.candidateSettings },
    { label: "Documents", href: `${ROUTES.candidate}/documents` },
    { label: "Resume", href: `${ROUTES.candidate}/resume` },
    { label: "Applications", href: `${ROUTES.candidate}/applications` },
    { label: "Analytics", href: `${ROUTES.candidate}/analytics` },
  ],
  company: [
    { label: "Overview", href: ROUTES.company },
    { label: "Company Profile", href: ROUTES.companyProfile },
    { label: "Team", href: `${ROUTES.company}/team` },
    { label: "Departments", href: `${ROUTES.company}/departments` },
    { label: "Jobs", href: `${ROUTES.company}/jobs` },
    { label: "Analytics", href: `${ROUTES.company}/analytics` },
    { label: "Billing", href: `${ROUTES.company}/billing` },
  ],
  admin: [
    { label: "Overview", href: ROUTES.admin },
    { label: "Users", href: `${ROUTES.admin}/users` },
    { label: "Companies", href: `${ROUTES.admin}/companies` },
    { label: "Subscriptions", href: `${ROUTES.admin}/subscriptions` },
    { label: "System", href: `${ROUTES.admin}/system` },
  ],
} as const;

export const NAV_GROUPS = {
  candidate: [
    {
      title: "Main",
      items: [
        { label: "Overview", href: ROUTES.candidate },
        { label: "Calendar", href: `${ROUTES.candidate}/calendar` },
        { label: "Interviews", href: `${ROUTES.candidate}/interviews` },
        { label: "Messages", href: `${ROUTES.candidate}/messages` },
        { label: "Company Assessments", href: `${ROUTES.candidate}/assessments` },
        { label: "Coding Practice", href: `${ROUTES.candidate}/coding-practice` },
        { label: "Mock Interviews", href: ROUTES.mockInterviews },
        { label: "Preparation", href: `${ROUTES.candidate}/preparation` },
      ],
    },
    {
      title: "Career",
      items: [
        { label: "Resume", href: `${ROUTES.candidate}/resume` },
        { label: "Applications", href: `${ROUTES.candidate}/applications` },
      ],
    },
  ],
  company: [
    {
      title: "Company",
      items: [
        { label: "Overview", href: ROUTES.company },
        { label: "Company Profile", href: ROUTES.companyProfile },
        { label: "Recruiters", href: `${ROUTES.company}/recruiters` },
        { label: "Jobs", href: `${ROUTES.company}/jobs` },
        { label: "Candidates", href: `${ROUTES.company}/candidates` },
        { label: "Assessments", href: `${ROUTES.company}/assessments` },
        { label: "Interviews", href: `${ROUTES.company}/interviews` },
      ],
    },
    {
      title: "Business",
      items: [
        { label: "Analytics", href: `${ROUTES.company}/analytics` },
        { label: "Billing", href: `${ROUTES.company}/billing` },
      ],
    },
  ],
  admin: [
    {
      title: "Management",
      items: [
        { label: "Overview", href: ROUTES.admin },
        { label: "Users", href: `${ROUTES.admin}/users` },
        { label: "Companies", href: `${ROUTES.admin}/companies` },
      ],
    },
    {
      title: "System",
      items: [
        { label: "Subscriptions", href: `${ROUTES.admin}/subscriptions` },
        { label: "System", href: `${ROUTES.admin}/system` },
      ],
    },
  ],
} as const;

export const ROLE_ROUTES = {
  candidate: {
    profile: `${ROUTES.candidate}/profile`,
    settings: ROUTES.candidateSettings,
  },
  company: {
    profile: ROUTES.companyUserProfile,
    settings: ROUTES.companySettings,
  },
  recruiter: {
    profile: ROUTES.companyUserProfile,
    settings: ROUTES.companySettings,
  },
  admin: {
    profile: ROUTES.adminProfile,
    settings: ROUTES.adminSettings,
  },
} as const;

export const SIDEBAR_WIDTH = {
  collapsed: "0px",
  expanded: "260px",
} as const;
