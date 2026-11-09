'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AUTH_ROLE_CONFIG, getAuthHref, type AuthRole } from '@/lib/auth-role';
import { ROUTES } from '@/lib/constants';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type SyntheticEvent } from 'react';

interface LoginFormProps {
  role: AuthRole;
}

const DEMO_CANDIDATE_EMAIL = 'candidatedemo@atlas.com';
const DEMO_CANDIDATE_PASSWORD = 'CandidateDemo@123';

const DEMO_COMPANY_EMAIL = 'company@atlas.com';
const DEMO_COMPANY_PASSWORD = 'Company@123';

export function LoginForm({ role }: LoginFormProps) {
  const config = AUTH_ROLE_CONFIG[role];
  const router = useRouter();
  const isCandidate = role === 'candidate';
  const isCompany = role === 'company';
  const [email, setEmail] = useState(
    isCandidate ? DEMO_CANDIDATE_EMAIL : DEMO_COMPANY_EMAIL,
  );
  const [password, setPassword] = useState(
    isCandidate ? DEMO_CANDIDATE_PASSWORD : DEMO_COMPANY_PASSWORD,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (isCandidate) {
      if (
        normalizedEmail !== DEMO_CANDIDATE_EMAIL ||
        password !== DEMO_CANDIDATE_PASSWORD
      ) {
        setError(
          'Incorrect email or password. Please use the candidate demo credentials and try again.',
        );
        return;
      }

      setError(null);
      router.push(ROUTES.candidate);
      return;
    }

    if (isCompany) {
      if (
        normalizedEmail !== DEMO_COMPANY_EMAIL ||
        password !== DEMO_COMPANY_PASSWORD
      ) {
        setError(
          'Incorrect email or password. Please use the company demo credentials and try again.',
        );
        return;
      }

      setError(null);
      router.push(ROUTES.company);
    }
  }

  return (
    <form className='space-y-5' onSubmit={handleSubmit}>
      <div className='space-y-2'>
        <Label htmlFor='email'>{config.emailLabel}</Label>
        <Input
          id='email'
          type='email'
          placeholder={config.emailPlaceholder}
          autoComplete='email'
          className='h-10'
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError(null);
          }}
          aria-invalid={error ? true : undefined}
          required
        />
      </div>

      <div className='space-y-2'>
        <div className='flex items-center justify-between gap-3'>
          <Label htmlFor='password'>Password</Label>
          <Link
            href={getAuthHref(ROUTES.forgotPassword, role)}
            className='rounded-sm text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card'
          >
            Forgot password?
          </Link>
        </div>
        <div className='relative'>
          <Input
            id='password'
            type={showPassword ? 'text' : 'password'}
            placeholder='Enter your password'
            autoComplete='current-password'
            className='h-10 pr-11'
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'login-error' : undefined}
            required
          />
          <button
            type='button'
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className='absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card'
          >
            {showPassword ? (
              <EyeOff aria-hidden='true' className='size-4' />
            ) : (
              <Eye aria-hidden='true' className='size-4' />
            )}
          </button>
        </div>
      </div>

      {error ? (
        <p
          id='login-error'
          role='alert'
          className='rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive'
        >
          {error}
        </p>
      ) : null}

      <Button type='submit' className='h-10 w-full'>
        {config.login.cta}
      </Button>
    </form>
  );
}
