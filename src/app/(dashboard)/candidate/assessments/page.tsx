'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { StatCard } from '@/components/ui/stat-card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  FileText,
  Play,
  Timer,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { useState, useEffect } from 'react';

type AssessmentStatus = 'upcoming' | 'in_progress' | 'completed' | 'expired';

interface Assessment {
  id: string;
  title: string;
  role: string;
  company: string;
  status: AssessmentStatus;
  score: number | null;
  duration: string | null;
  timeLimit: number;
  dueDate: string;
  scheduledDate: string;
  description: string;
  totalQuestions: number;
}

const assessments: Assessment[] = [
  {
    id: '1',
    title: 'System Design Basics',
    role: 'Backend Developer',
    company: 'CompanyInc',
    status: 'upcoming',
    score: null,
    duration: null,
    timeLimit: 60,
    dueDate: '2026-07-11',
    scheduledDate: '2026-07-11T14:00:00',
    description:
      'Evaluate your understanding of distributed systems, load balancing, and database design patterns.',
    totalQuestions: 8,
  },
  {
    id: '2',
    title: 'API Design Patterns',
    role: 'Backend Developer',
    company: 'TechCorp Inc',
    status: 'upcoming',
    score: null,
    duration: null,
    timeLimit: 45,
    dueDate: '2026-07-12',
    scheduledDate: '2026-07-12T10:00:00',
    description:
      'Test your knowledge of RESTful APIs, GraphQL, and API versioning strategies.',
    totalQuestions: 12,
  },
  {
    id: '3',
    title: 'React & TypeScript',
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    status: 'upcoming',
    score: null,
    duration: null,
    timeLimit: 90,
    dueDate: '2026-07-15',
    scheduledDate: '2026-07-15T09:00:00',
    description:
      'Assess your proficiency in React hooks, state management, and TypeScript generics.',
    totalQuestions: 15,
  },
  {
    id: '4',
    title: 'Frontend Fundamentals',
    role: 'Senior Frontend',
    company: 'TechCorp Inc',
    status: 'completed',
    score: 92,
    duration: '42 min',
    timeLimit: 60,
    dueDate: '2026-07-06',
    scheduledDate: '2026-07-06T10:00:00',
    description:
      'Deep dive into CSS, JavaScript closures, event loop, and performance optimization.',
    totalQuestions: 20,
  },
  {
    id: '5',
    title: 'Database Design',
    role: 'DevOps Engineer',
    company: 'BigEnterprise',
    status: 'completed',
    score: 78,
    duration: '55 min',
    timeLimit: 60,
    dueDate: '2026-06-24',
    scheduledDate: '2026-06-24T14:00:00',
    description:
      'Cover SQL normalization, indexing strategies, and query optimization techniques.',
    totalQuestions: 18,
  },
  {
    id: '6',
    title: 'JavaScript Algorithms',
    role: 'Frontend Developer',
    company: 'WebCo',
    status: 'completed',
    score: 88,
    duration: '38 min',
    timeLimit: 45,
    dueDate: '2026-06-20',
    scheduledDate: '2026-06-20T11:00:00',
    description:
      'Solve algorithmic challenges involving arrays, trees, graphs, and dynamic programming.',
    totalQuestions: 10,
  },
  {
    id: '7',
    title: 'Python Data Structures',
    role: 'Data Engineer',
    company: 'DataFlow Inc',
    status: 'completed',
    score: 95,
    duration: '30 min',
    timeLimit: 45,
    dueDate: '2026-06-15',
    scheduledDate: '2026-06-15T09:30:00',
    description:
      'Evaluate your understanding of Python lists, dictionaries, sets, and custom data structures.',
    totalQuestions: 14,
  },
  {
    id: '8',
    title: 'Cloud Architecture',
    role: 'Cloud Engineer',
    company: 'ScaleUp',
    status: 'expired',
    score: null,
    duration: null,
    timeLimit: 60,
    dueDate: '2026-06-10',
    scheduledDate: '2026-06-10T13:00:00',
    description:
      'Assess knowledge of AWS services, serverless patterns, and infrastructure as code.',
    totalQuestions: 16,
  },
];

const statusConfig: Record<
  AssessmentStatus,
  {
    label: string;
    variant: 'default' | 'secondary' | 'destructive' | 'outline';
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  upcoming: { label: 'Upcoming', variant: 'secondary', icon: Calendar },
  in_progress: { label: 'In Progress', variant: 'default', icon: Play },
  completed: { label: 'Completed', variant: 'default', icon: CheckCircle },
  expired: { label: 'Expired', variant: 'destructive', icon: AlertCircle },
};

function getScoreColor(score: number): string {
  if (score >= 90) return 'text-success';
  if (score >= 75) return 'text-foreground';
  if (score >= 60) return 'text-warning';
  return 'text-error';
}

function formatDate(dateStr: string, now: Date): string {
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 0 && diffDays > -7) return `In ${Math.abs(diffDays)} days`;
  if (diffDays < -7)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getDueDateLabel(dateStr: string, now: Date): string {
  const date = new Date(dateStr);
  const diffMs = date.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 'Overdue';
  if (diffDays === 0) return 'Due today';
  if (diffDays === 1) return 'Due tomorrow';
  if (diffDays <= 7) return `Due in ${diffDays} days`;
  return `Due ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
}

export default function CandidateAssessmentsPage() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'history'>(
    'upcoming',
  );
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setNow(new Date());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const upcomingAssessments = assessments.filter(
    (a) => a.status === 'upcoming' || a.status === 'in_progress',
  );
  const completedAssessments = assessments.filter(
    (a) => a.status === 'completed',
  );

  const totalCompleted = completedAssessments.length;
  const averageScore =
    totalCompleted > 0
      ? Math.round(
          completedAssessments.reduce((sum, a) => sum + (a.score ?? 0), 0) /
            totalCompleted,
        )
      : 0;
  const passRate =
    totalCompleted > 0
      ? Math.round(
          (completedAssessments.filter((a) => (a.score ?? 0) >= 60).length /
            totalCompleted) *
            100,
        )
      : 0;

  return (
    <div className='min-w-0 space-y-4 sm:space-y-5 lg:space-y-6'>
      <PageHeader
        title='Assessments'
        description='View and complete your assigned technical assessments.'
        action={
          <Button size='sm' className='mt-1 gap-1.5 sm:mt-0'>
            <FileText className='h-3.5 w-3.5' />
            Browse Assessments
          </Button>
        }
      />

      {/* Stats */}
      <div className='grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4 lg:gap-4'>
        <StatCard
          title='Total Assessments'
          value={assessments.length}
          icon={FileText}
          change={12}
          changeLabel='vs last month'
        />
        <StatCard
          title='Completed'
          value={totalCompleted}
          icon={CheckCircle}
          change={8}
          changeLabel='vs last month'
        />
        <StatCard
          title='Average Score'
          value={`${averageScore}%`}
          icon={Trophy}
          change={5}
          changeLabel='vs last month'
        />
        <StatCard
          title='Pass Rate'
          value={`${passRate}%`}
          icon={TrendingUp}
          change={passRate >= 75 ? 3 : -2}
          changeLabel='vs last month'
        />
      </div>

      {/* Tab Navigation */}
      <div className='flex gap-1 rounded-lg bg-muted p-1'>
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`flex-1 min-h-10 rounded-md px-3 py-2 text-sm font-medium transition-colors sm:min-h-9 sm:px-4 ${
            activeTab === 'upcoming'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Upcoming Tests
          {upcomingAssessments.length > 0 && (
            <span className='ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-xs text-primary sm:ml-2'>
              {upcomingAssessments.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 min-h-10 rounded-md px-3 py-2 text-sm font-medium transition-colors sm:min-h-9 sm:px-4 ${
            activeTab === 'history'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Assessment History
        </button>
      </div>

      {/* Upcoming Tests */}
      {activeTab === 'upcoming' && (
        <div className='space-y-3 sm:space-y-4'>
          {upcomingAssessments.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title='No upcoming assessments'
              description="You don't have any assessments scheduled. Check back later or browse available assessments."
              action={
                <Button size='sm'>
                  <FileText className='mr-1.5 h-3.5 w-3.5' />
                  Browse Assessments
                </Button>
              }
            />
          ) : (
            <div className='grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3'>
              {upcomingAssessments.map((assessment) => {
                const StatusIcon = statusConfig[assessment.status].icon;
                return (
                  <Card
                    key={assessment.id}
                    className='group relative overflow-hidden'
                  >
                    <CardHeader className='gap-1 pb-2 sm:gap-1 sm:pb-3'>
                      <div className='flex items-start justify-between gap-2'>
                        <div className='min-w-0 space-y-0.5'>
                          <CardTitle className='text-sm sm:text-base'>
                            {assessment.title}
                          </CardTitle>
                          <CardDescription className='text-xs'>
                            {assessment.role} &middot; {assessment.company}
                          </CardDescription>
                        </div>
                        <Badge
                          variant={statusConfig[assessment.status].variant}
                          className='shrink-0'
                        >
                          <StatusIcon className='h-3 w-3' />
                          {statusConfig[assessment.status].label}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className='space-y-3 px-3 pb-3 sm:space-y-4 sm:px-(--card-spacing) sm:pb-(--card-spacing)'>
                      <p className='text-xs text-muted-foreground line-clamp-2'>
                        {assessment.description}
                      </p>

                      <div className='grid grid-cols-2 gap-2 text-xs sm:gap-3'>
                        <div className='flex items-center gap-1.5 text-muted-foreground'>
                          <Clock className='h-3.5 w-3.5 shrink-0' />
                          <span>{assessment.timeLimit} min</span>
                        </div>
                        <div className='flex items-center gap-1.5 text-muted-foreground'>
                          <FileText className='h-3.5 w-3.5 shrink-0' />
                          <span>{assessment.totalQuestions} questions</span>
                        </div>
                        <div className='col-span-2 flex items-center gap-1.5 text-muted-foreground'>
                          <Calendar className='h-3.5 w-3.5 shrink-0' />
                          <span>{now ? getDueDateLabel(assessment.dueDate, now) : assessment.dueDate}</span>
                        </div>
                      </div>

                      <Button className='w-full gap-1.5' size='sm'>
                        <Play className='h-3.5 w-3.5' />
                        Start Assessment
                        <ChevronRight className='h-3.5 w-3.5' />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Assessment History */}
      {activeTab === 'history' && (
        <div className='space-y-3 sm:space-y-4'>
          <SectionHeader
            title='Completed Assessments'
            description={`${completedAssessments.length} assessment${completedAssessments.length !== 1 ? 's' : ''} completed`}
          />

          {/* Mobile & Tablet: Card layout (below lg / 1024px) */}
          <div className='space-y-2.5 lg:hidden sm:space-y-3'>
            {completedAssessments.length === 0 ? (
              <div className='flex h-24 items-center justify-center text-center text-muted-foreground'>
                No completed assessments yet.
              </div>
            ) : (
              completedAssessments.map((assessment) => (
                <div
                  key={assessment.id}
                  className='rounded-lg border border-border bg-card p-3 sm:p-4 space-y-2.5'
                >
                  <div className='flex items-start justify-between gap-2'>
                    <div className='min-w-0 flex-1'>
                      <p className='text-sm font-medium text-foreground'>
                        {assessment.title}
                      </p>
                      <p className='text-xs text-muted-foreground'>
                        {assessment.role} &middot; {assessment.company}
                      </p>
                    </div>
                    <span
                      className={`text-sm font-semibold shrink-0 ${getScoreColor(
                        assessment.score ?? 0,
                      )}`}
                    >
                      {assessment.score}%
                    </span>
                  </div>
                  <div className='flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground'>
                    <span className='inline-flex items-center gap-1'>
                      <Timer className='h-3.5 w-3.5 shrink-0' />
                      {assessment.duration}
                    </span>
                    <span className='text-border'>|</span>
                    <span>{now ? formatDate(assessment.scheduledDate, now) : assessment.scheduledDate}</span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <Badge
                      variant={
                        (assessment.score ?? 0) >= 70
                          ? 'default'
                          : 'destructive'
                      }
                      className={
                        (assessment.score ?? 0) >= 70
                          ? 'bg-success/10 text-success'
                          : ''
                      }
                    >
                      {(assessment.score ?? 0) >= 70 ? 'Passed' : 'Failed'}
                    </Badge>
                    <Button variant='ghost' size='sm' className='min-h-9'>
                      Review
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Desktop: Table layout (lg / 1024px+) */}
          <div className='hidden overflow-x-auto rounded-lg border border-border bg-card lg:block'>
            <Table className='min-w-175'>
              <TableHeader>
                <TableRow>
                  <TableHead>Assessment</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead className='text-center'>Score</TableHead>
                  <TableHead className='text-center'>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Completed</TableHead>
                  <TableHead className='text-right'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {completedAssessments.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      className='h-24 text-center text-muted-foreground'
                    >
                      No completed assessments yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  completedAssessments.map((assessment) => (
                    <TableRow key={assessment.id}>
                      <TableCell>
                        <p className='text-sm font-medium text-foreground'>
                          {assessment.title}
                        </p>
                        <p className='text-xs text-muted-foreground line-clamp-1'>
                          {assessment.description}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className='text-sm text-muted-foreground'>
                          {assessment.role}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className='text-sm text-muted-foreground'>
                          {assessment.company}
                        </span>
                      </TableCell>
                      <TableCell className='text-center'>
                        <span
                          className={`text-sm font-semibold ${getScoreColor(
                            assessment.score ?? 0,
                          )}`}
                        >
                          {assessment.score}%
                        </span>
                      </TableCell>
                      <TableCell className='text-center'>
                        <div className='flex items-center justify-center gap-1 text-sm text-muted-foreground'>
                          <Timer className='h-3.5 w-3.5' />
                          {assessment.duration}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            (assessment.score ?? 0) >= 70
                              ? 'default'
                              : 'destructive'
                          }
                          className={
                            (assessment.score ?? 0) >= 70
                              ? 'bg-success/10 text-success'
                              : ''
                          }
                        >
                          {(assessment.score ?? 0) >= 70 ? 'Passed' : 'Failed'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className='text-xs text-muted-foreground'>
                          {now ? formatDate(assessment.scheduledDate, now) : assessment.scheduledDate}
                        </span>
                      </TableCell>
                      <TableCell className='text-right'>
                        <Button variant='ghost' size='sm' className='min-h-9'>
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  );
}
