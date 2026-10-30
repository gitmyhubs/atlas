import type { Metadata } from "next";
import { AuthExperience } from "@/components/common/auth-experience";
import { resolveAuthRole } from "@/lib/auth-role";

export const metadata: Metadata = {
  title: "Register",
  description: "Create your Atlas account.",
};

interface RegisterPageProps {
  searchParams: Promise<{ role?: string | string[] }>;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const { role } = await searchParams;

  return <AuthExperience mode="register" initialRole={resolveAuthRole(role)} />;
}
