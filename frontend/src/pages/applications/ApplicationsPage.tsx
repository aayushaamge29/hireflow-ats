import {
  FileText,
  Eye,
  UserCheck,
  Trophy,
} from "lucide-react";

import StatCard from "@/components/shared/StatCard";

import { useApplications } from "@/hooks/useApplications";

import ApplicationKanban from "@/components/applications/ApplicationKanban";

import { Card } from "@/components/ui/card";

export default function ApplicationsPage() {
  const {
    data,
    isLoading,
    error,
  } = useApplications();

  const applications =
    data?.data || [];

  const applied =
    applications.filter(
      (item) =>
        item.status === "applied"
    ).length;

  const reviewing =
    applications.filter(
      (item) =>
        item.status === "reviewing"
    ).length;

  const shortlisted =
    applications.filter(
      (item) =>
        item.status ===
        "shortlisted"
    ).length;

  const hired =
    applications.filter(
      (item) =>
        item.status === "hired"
    ).length;

  if (isLoading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        Loading applications...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        Failed to load applications
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">
          Applications
        </h1>

        <p className="mt-2 text-muted-foreground">
          Track candidate applications
          through the hiring pipeline.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Applied"
          value={applied}
          icon={FileText}
        />

        <StatCard
          title="Reviewing"
          value={reviewing}
          icon={Eye}
        />

        <StatCard
          title="Shortlisted"
          value={shortlisted}
          icon={UserCheck}
        />

        <StatCard
          title="Hired"
          value={hired}
          icon={Trophy}
        />
      </div>

      {/* Kanban Board */}
      {applications.length > 0 ? (
        <ApplicationKanban
          applications={
            applications
          }
        />
      ) : (
        <Card className="rounded-3xl p-16 text-center">
          <h3 className="text-xl font-semibold">
            No Applications Yet
          </h3>

          <p className="mt-2 text-muted-foreground">
            Applications will appear
            here when candidates apply
            for jobs.
          </p>
        </Card>
      )}
    </div>
  );
}