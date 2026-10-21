'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const segmentLabels: Record<string, string> = {
  candidate: 'Candidate',
  company: 'Company',
  admin: 'Admin',
  settings: 'Settings',
  notifications: 'Notifications',
  interviews: 'Interviews',
  assessments: 'Assessments',
  resume: 'Resume',
  applications: 'Applications',
  pipeline: 'Pipeline',
  candidates: 'Candidates',
  feedback: 'Feedback',
  team: 'Team',
  jobs: 'Jobs',
  analytics: 'Analytics',
  billing: 'Billing',
  users: 'Users',
  companies: 'Companies',
  subscriptions: 'Subscriptions',
  system: 'System',
  calendar: 'Calendar',
  messages: 'Messages',
  'coding-practice': 'Coding Practice',
  'mock-interviews': 'Mock Interviews',
  preparation: 'Preparation',
  profile: 'Profile',
  documents: 'Documents',
  departments: 'Departments',
  recruiters: 'Recruiters',
  results: 'Results',
};

function formatSegment(segment: string) {
  return (
    segmentLabels[segment] ??
    segment
      .split('-')
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  );
}

export function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const items = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/');
    const label = formatSegment(segment);
    const isLast = index === segments.length - 1;

    return { href, label, isLast };
  });

  return (
    <nav className='min-w-0 text-sm' aria-label='Breadcrumb'>
      <ol className='flex min-w-0 items-center gap-1'>
        {items.map((item, index) => (
          <li
            key={item.href}
            className={cn(
              'min-w-0 items-center gap-1',
              item.isLast ? 'flex' : 'hidden sm:flex'
            )}
          >
            {index > 0 && (
              <ChevronRight className='hidden h-3.5 w-3.5 shrink-0 text-muted-foreground sm:block' />
            )}
            {item.isLast ? (
              <span
                className='truncate font-medium text-foreground'
                aria-current='page'
                title={item.label}
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className='truncate text-muted-foreground transition-colors hover:text-foreground'
                title={item.label}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
