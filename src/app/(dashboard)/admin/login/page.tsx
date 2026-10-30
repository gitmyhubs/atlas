import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/common/admin-login-form";

export const metadata: Metadata = {
  title: "Platform Admin Login",
  description: "Sign in to the Atlas platform administration.",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas-soft px-4 py-8 sm:px-6 sm:py-10">
      <div className="w-full max-w-md">
        <AdminLoginForm />
      </div>
    </div>
  );
}
