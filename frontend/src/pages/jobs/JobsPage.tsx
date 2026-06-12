import { useState } from "react";

import {
  Briefcase,
  CircleCheckBig,
  FileText,
} from "lucide-react";

import CreateJobDialog from "@/components/jobs/CreateJobDialog";

import JobsTable from "@/components/jobs/JobsTable";

import JobSearch from "@/components/jobs/JobSearch";

import Pagination from "@/components/shared/Pagination";

import StatCard from "@/components/shared/StatCard.tsx";

import { useJobs } from "@/hooks/useJobs";

import { useDebounce } from "@/hooks/useDebounce";

export default function JobsPage() {
  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const debouncedSearch =
    useDebounce(search);

  const {
    data,
    isLoading,
  } = useJobs(
    debouncedSearch,
    page
  );

  const jobs =
    data?.jobs || [];

  if (isLoading) {
    return (
      <div className="space-y-4">
        Loading jobs...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Jobs Management
          </h1>

          <p className="mt-2 text-muted-foreground">
            Create, manage and
            monitor all active
            job openings.
          </p>
        </div>

        <CreateJobDialog />
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <StatCard
          title="Total Jobs"
          value={jobs.length}
          icon={Briefcase}
        />

        <StatCard
          title="Open Jobs"
          value={
            jobs.filter(
              (job) =>
                job.status ===
                "OPEN"
            ).length
          }
          icon={
            CircleCheckBig
          }
        />

        <StatCard
          title="Draft Jobs"
          value={
            jobs.filter(
              (job) =>
                job.status ===
                "DRAFT"
            ).length
          }
          icon={FileText}
        />
      </div>

      {/* Search */}
      <div className="rounded-xl border bg-card p-4">
        <JobSearch
          value={search}
          onChange={setSearch}
        />
      </div>

      {/* Jobs Table */}
      <div className="rounded-xl border bg-card p-4">
        <JobsTable jobs={jobs} />
      </div>

      {/* Pagination */}
      <Pagination
        page={data?.page || 1}
        pages={data?.pages || 1}
        onPageChange={setPage}
      />
    </div>
  );
}