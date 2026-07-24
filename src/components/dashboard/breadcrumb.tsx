'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const segmentLabels: Record<string, string> = {
  candidate: 'Candidate',
  recruiter: 'Recruiter',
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
  'coding-assessment': 'Coding Practice',
  'mock-interviews': 'Mock Interviews',
  preparation: 'Preparation',
  profile: 'Profile',
  documents: 'Documents',
};

export function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const items = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/');
    const label = segmentLabels[segment] || segment;
    const isLast = index === segments.length - 1;

    return { href, label, isLast };
  });

  return (
    <nav className='flex items-center gap-1 text-sm' aria-label='Breadcrumb'>
      <ol className='flex items-center gap-1'>
        {items.map((item, index) => (
          <li key={item.href} className='flex items-center gap-1'>
            {index > 0 && (
              <ChevronRight className='h-3 w-3 text-muted-foreground' />
            )}
            {item.isLast ? (
              <span className='font-medium text-foreground' aria-current='page'>
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className='text-muted-foreground transition-colors hover:text-foreground'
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
