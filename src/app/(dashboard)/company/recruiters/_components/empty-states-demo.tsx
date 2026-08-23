"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RecruitersEmpty } from "./recruiters-empty";
import { RecruiterSearchEmpty } from "./recruiter-search-empty";
import { RecruiterJobsEmpty } from "./recruiter-jobs-empty";
import { RecruiterActivityEmpty } from "./recruiter-activity-empty";

export interface EmptyStatesDemoProps {
  onInvite?: () => void;
}

export function EmptyStatesDemo({ onInvite }: EmptyStatesDemoProps) {
  const [showNoRecruiters, setShowNoRecruiters] = useState(false);
  const [showNoSearchResults, setShowNoSearchResults] = useState(false);
  const [showNoJobs, setShowNoJobs] = useState(false);
  const [showNoActivity, setShowNoActivity] = useState(false);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-xs font-medium sm:text-sm">
          Empty States Demo
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-4 sm:gap-6">
          <label className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <Checkbox
              checked={showNoRecruiters}
              onChange={(e) => setShowNoRecruiters(e.target.checked)}
            />
            No Recruiters
          </label>
          <label className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <Checkbox
              checked={showNoSearchResults}
              onChange={(e) => setShowNoSearchResults(e.target.checked)}
            />
            No Search Results
          </label>
          <label className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <Checkbox
              checked={showNoJobs}
              onChange={(e) => setShowNoJobs(e.target.checked)}
            />
            No Assigned Jobs
          </label>
          <label className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <Checkbox
              checked={showNoActivity}
              onChange={(e) => setShowNoActivity(e.target.checked)}
            />
            No Activity
          </label>
        </div>

        <div className="mt-6 space-y-4">
          {showNoRecruiters && (
            <div>
              <Label className="mb-2 text-xs text-muted-foreground">No Recruiters</Label>
              <RecruitersEmpty onInvite={onInvite} />
            </div>
          )}
          {showNoSearchResults && (
            <div>
              <Label className="mb-2 text-xs text-muted-foreground">No Search Results</Label>
              <RecruiterSearchEmpty onClearFilters={() => {}} />
            </div>
          )}
          {showNoJobs && (
            <div>
              <Label className="mb-2 text-xs text-muted-foreground">No Assigned Jobs</Label>
              <RecruiterJobsEmpty onPostJob={() => {}} />
            </div>
          )}
          {showNoActivity && (
            <div>
              <Label className="mb-2 text-xs text-muted-foreground">No Activity</Label>
              <RecruiterActivityEmpty />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
