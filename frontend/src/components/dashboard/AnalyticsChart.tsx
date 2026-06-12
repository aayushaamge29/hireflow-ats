import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", applications: 12 },
  { month: "Feb", applications: 18 },
  { month: "Mar", applications: 24 },
  { month: "Apr", applications: 15 },
  { month: "May", applications: 30 },
  { month: "Jun", applications: 42 },
];

export default function AnalyticsChart() {
  return (
    <div className="h-[320px]">
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <AreaChart data={data}>
          <defs>
            <linearGradient
              id="colorApplications"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#2563eb"
                stopOpacity={0.4}
              />
              <stop
                offset="95%"
                stopColor="#2563eb"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <XAxis dataKey="month" />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="applications"
            stroke="#2563eb"
            fillOpacity={1}
            fill="url(#colorApplications)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}