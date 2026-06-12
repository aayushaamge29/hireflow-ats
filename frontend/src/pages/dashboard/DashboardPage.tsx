import {
  Briefcase,
  FileText,
  UserCheck,
  Trophy,
} from "lucide-react";

import StatCard from "@/components/shared/StatCard.tsx";

import HiringOverviewChart from "@/components/dashboard/HiringOverviewChart";

import { useDashboardStats } from "@/hooks/useDashboardStats";

import { Card } from "@/components/ui/card";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";

export default function DashboardPage() {
  const { data } =
    useDashboardStats();

  const stats = data?.data;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">
          Dashboard
        </h1>

        <p className="mt-2 text-muted-foreground">
          Monitor hiring performance and recruitment activities
        </p>
      </div>

      {/* Top Grid */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Left */}
        <div className="xl:col-span-9">
          <Card className="rounded-3xl p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-semibold">
                Hiring Pipeline
              </h3>

              <button className="text-sm font-medium text-primary">
                View Details
              </button>
            </div>

            <HiringOverviewChart
              jobs={stats?.totalJobs || 0}
              applications={
                stats?.totalApplications ||
                0
              }
              shortlisted={
                stats?.shortlisted || 0
              }
              hired={
                stats?.hired || 0
              }
            />
          </Card>
        </div>

        {/* Right Summary */}
        <div className="xl:col-span-3">
          <Card className="rounded-3xl p-6 shadow-sm">
            <h3 className="mb-6 text-lg font-semibold">
              Summary
            </h3>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Jobs
                </span>

                <span className="font-bold">
                  {stats?.totalJobs || 0}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Applications
                </span>

                <span className="font-bold">
                  {stats?.totalApplications ||
                    0}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Shortlisted
                </span>

                <span className="font-bold">
                  {stats?.shortlisted || 0}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Hired
                </span>

                <span className="font-bold">
                  {stats?.hired || 0}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Jobs"
          value={stats?.totalJobs || 0}
          icon={Briefcase}
        />

        <StatCard
          title="Applications"
          value={
            stats?.totalApplications ||
            0
          }
          icon={FileText}
        />

        <StatCard
          title="Shortlisted"
          value={
            stats?.shortlisted || 0
          }
          icon={UserCheck}
        />

        <StatCard
          title="Hired"
          value={stats?.hired || 0}
          icon={Trophy}
        />
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 xl:grid-cols-12">
        <Card className="rounded-3xl p-6 shadow-sm">
          <h3 className="mb-6 text-lg font-semibold">
            Applications Analytics
          </h3>

          <AnalyticsChart />
        </Card>
        {/* Activity */}
        <div className="xl:col-span-8">
          <Card className="rounded-3xl p-6 shadow-sm">
            <h3 className="mb-6 text-lg font-semibold">
              Recent Activity
            </h3>

            <div className="space-y-4">
              <div className="rounded-2xl border p-4">
                Candidate applied for
                React Developer
              </div>

              <div className="rounded-2xl border p-4">
                New Java Developer
                position created
              </div>

              <div className="rounded-2xl border p-4">
                Candidate shortlisted
                for interview
              </div>
            </div>
          </Card>
        </div>

        {/* Right Panel */}
        <div className="xl:col-span-4">
          <Card className="rounded-3xl p-6 shadow-sm">
            <h3 className="mb-6 text-lg font-semibold">
              Hiring Success
            </h3>

            <div className="space-y-5">
              <div>
                <div className="mb-2 flex justify-between">
                  <span>
                    Acceptance Rate
                  </span>

                  <span>
                    76%
                  </span>
                </div>

                <div className="h-3 rounded-full bg-muted">
                  <div className="h-3 w-[76%] rounded-full bg-primary" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span>
                    Interview Rate
                  </span>

                  <span>
                    58%
                  </span>
                </div>

                <div className="h-3 rounded-full bg-muted">
                  <div className="h-3 w-[58%] rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}