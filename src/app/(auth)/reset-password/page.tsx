import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set your new Atlas password.",
};

export default function ResetPasswordPage() {
  return (
    <div className="rounded-lg border border-hairline bg-canvas p-8">
      <h1 className="mb-2 text-xl font-semibold text-ink">Set new password</h1>
      <p className="mb-6 text-sm text-body">
        Enter your new password below.
      </p>
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">
            New Password
          </label>
          <div className="h-10 rounded-md border border-hairline bg-canvas px-3" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">
            Confirm Password
          </label>
          <div className="h-10 rounded-md border border-hairline bg-canvas px-3" />
        </div>
        <div className="h-10 w-full rounded-full bg-ink" />
      </div>
    </div>
  );
}
