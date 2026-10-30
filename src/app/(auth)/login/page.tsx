import type { Metadata } from "next";
import { AuthExperience } from "@/components/common/auth-experience";
import { resolveAuthRole } from "@/lib/auth-role";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your Atlas account.",
};

interface LoginPageProps {
  searchParams: Promise<{ role?: string | string[] }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { role } = await searchParams;

  return <AuthExperience mode="login" initialRole={resolveAuthRole(role)} />;
}
