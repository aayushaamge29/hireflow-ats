import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
} from "recharts";

type Props = {
  jobs: number;
  applications: number;
  shortlisted: number;
  hired: number;
};

export default function HiringOverviewChart({
  jobs,
  applications,
  shortlisted,
  hired,
}: Props) {
  const data = [
    {
      name: "Jobs",
      value: jobs,
    },
    {
      name: "Applications",
      value: applications,
    },
    {
      name: "Shortlisted",
      value: shortlisted,
    },
    {
      name: "Hired",
      value: hired,
    },
  ];

  return (
    <div className="rounded-xl border bg-card p-6">
      <h3 className="mb-6 text-lg font-semibold">
        Recruitment Overview
      </h3>

      <ResponsiveContainer
        width="100%"
        height={320}
      >
        <BarChart data={data}>
          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}