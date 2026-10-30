"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AUTH_ROLE_CONFIG, type AuthRole } from "@/lib/auth-role";

interface RegisterFormProps {
  role: AuthRole;
}

function NameFields({ prefix }: { prefix: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor={`${prefix}-firstName`}>First Name</Label>
        <Input
          id={`${prefix}-firstName`}
          placeholder="John"
          autoComplete="given-name"
          className="h-10"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${prefix}-lastName`}>Last Name</Label>
        <Input
          id={`${prefix}-lastName`}
          placeholder="Doe"
          autoComplete="family-name"
          className="h-10"
          required
        />
      </div>
    </div>
  );
}

function EmailField({
  id,
  label,
  placeholder,
}: {
  id: string;
  label: string;
  placeholder: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type="email"
        placeholder={placeholder}
        autoComplete="email"
        className="h-10"
        required
      />
    </div>
  );
}

function PasswordFields({ prefix }: { prefix: string }) {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor={`${prefix}-password`}>Password</Label>
        <Input
          id={`${prefix}-password`}
          type="password"
          placeholder="Create a password"
          autoComplete="new-password"
          className="h-10"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${prefix}-confirmPassword`}>Confirm Password</Label>
        <Input
          id={`${prefix}-confirmPassword`}
          type="password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          className="h-10"
          required
        />
      </div>
    </>
  );
}

function SectionHeading({
  step,
  title,
  description,
  headingId,
}: {
  step: string;
  title: string;
  description: string;
  headingId: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[0.65rem] font-semibold text-primary-foreground">
          {step}
        </span>
        <h2 id={headingId} className="text-sm font-semibold text-foreground">
          {title}
        </h2>
      </div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

export function RegisterForm({ role }: RegisterFormProps) {
  const config = AUTH_ROLE_CONFIG[role];
  const isCompany = role === "company";

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => event.preventDefault()}
    >
      {isCompany ? (
        <>
          <section
            aria-labelledby="company-personal-heading"
            className="space-y-4 rounded-lg border border-border bg-muted/30 p-4"
          >
            <SectionHeading
              step="1"
              headingId="company-personal-heading"
              title="Company Personal Account Details"
              description="Your individual sign-in and contact information."
            />
            <NameFields prefix="company" />
            <EmailField
              id="company-email"
              label={config.emailLabel}
              placeholder={config.emailPlaceholder}
            />
            <PasswordFields prefix="company" />
          </section>

          <section
            aria-labelledby="company-details-heading"
            className="space-y-4 rounded-lg border border-border bg-muted/30 p-4"
          >
            <SectionHeading
              step="2"
              headingId="company-details-heading"
              title="Company Details"
              description="Tell us about the company you are hiring for."
            />
            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                placeholder="Acme Inc."
                autoComplete="organization"
                className="h-10"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="companyWebsite">Company Website</Label>
              <Input
                id="companyWebsite"
                type="url"
                placeholder="https://acme.com"
                autoComplete="url"
                className="h-10"
              />
            </div>
          </section>
        </>
      ) : (
        <>
          <NameFields prefix="candidate" />
          <EmailField
            id="candidate-email"
            label={config.emailLabel}
            placeholder={config.emailPlaceholder}
          />
          <PasswordFields prefix="candidate" />
        </>
      )}

      <Button type="submit" className="h-10 w-full">
        {config.register.cta}
      </Button>
    </form>
  );
}
